"""
gh-pages에 무한 누적되는 실행별 리포트 폴더(YYYY-MM-DD_HH-MM)를
보존 기간(RETENTION_DAYS)이 지나면 삭제해 GitHub Pages 1GB 한도를 방어한다.

- 삭제 대상: 최상위 런 폴더 중 날짜가 cutoff 이전인 것만
- 절대 건드리지 않음: statuses.json / perf-history.json / monthly-stats.json /
  daily-stats.json / failures-history.json / index.html 등 집계·페이지 파일
- 집계 도넛/히트맵은 별도 누적 파일이라 폴더 삭제와 무관하게 보존됨
  (단, backfill_stats.py를 폴더 삭제 후 재실행하면 안 됨)

git 워킹트리 체크아웃 없이 plumbing(read-tree→rm--cached→write-tree→commit-tree→push)으로 처리.
DRY_RUN=1 이면 대상만 출력하고 push 안 함.
"""
import subprocess, re, sys, os
from datetime import date, datetime, timedelta

# 기본 14일 — 하루 48런 × 런당 약 0.6MB ≈ 하루 29MB. 14일이면 약 400MB 로 1GB 한도의 절반 아래이고,
# 대시보드가 링크하는 최근 500런(약 10.4일)을 모두 덮는다. (예전 120일은 하루 3~9런 기준이었다)
try:
    RETENTION_DAYS = int(os.environ.get('RETENTION_DAYS') or '14')
except ValueError:
    print(f"::warning title=헬스체크 리포트 정리 건너뜀::RETENTION_DAYS={os.environ.get('RETENTION_DAYS')!r} 는 숫자가 아닙니다 — 삭제하지 않습니다.")
    sys.exit(1)
# 실수로 0·음수·아주 작은 값이 들어오면 오늘 런까지 지워진다 — 하한을 둔다.
MIN_RETENTION_DAYS = 3
if RETENTION_DAYS < MIN_RETENTION_DAYS:
    print(f'::warning title=헬스체크 리포트 정리 건너뜀::RETENTION_DAYS={RETENTION_DAYS} 는 하한({MIN_RETENTION_DAYS}일)보다 작습니다 — 삭제하지 않습니다.')
    sys.exit(1)
RUN_RE = re.compile(r'^\d{4}-\d{2}-\d{2}_\d{2}-\d{2}$')
DRY_RUN = os.environ.get('DRY_RUN') == '1' or '--dry-run' in sys.argv


def git(*args, env=None, check=False):
    return subprocess.run(['git', *args], capture_output=True, text=True, env=env, check=check)


def chunks(seq, n):
    for i in range(0, len(seq), n):
        yield seq[i:i + n]


git('fetch', '--depth=1', 'origin', '+refs/heads/gh-pages:refs/remotes/origin/gh-pages')
if git('rev-parse', '--verify', 'origin/gh-pages').returncode != 0:
    print('gh-pages 브랜치 없음 — 스킵')
    sys.exit(0)

entries = git('ls-tree', '--name-only', 'origin/gh-pages').stdout.splitlines()
folders = [e for e in entries if RUN_RE.match(e)]

cutoff = date.today() - timedelta(days=RETENTION_DAYS)
def fdate(f):
    # 이름 모양만 맞고 날짜가 아닌 폴더(예: 2026-13-40_00-00)는 건드리지 않는다 — 예외로 정리 전체가 멈추지 않게.
    try:
        return datetime.strptime(f[:10], '%Y-%m-%d').date()
    except ValueError:
        return None

old = sorted(f for f in folders if (fdate(f) or cutoff) < cutoff)
print(f'런 폴더 {len(folders)}개 / cutoff {cutoff}({RETENTION_DAYS}일) 이전 {len(old)}개')

if not old:
    print('삭제 대상 없음 — 종료')
    sys.exit(0)

print(f'삭제 대상: {old[0]} ~ {old[-1]}')
if DRY_RUN:
    print('[DRY_RUN] push 생략')
    sys.exit(0)

# 임시 인덱스에 gh-pages 트리를 올리고 대상 폴더만 제거 → 새 트리 작성
idx = '/tmp/prune.index'
if os.path.exists(idx):
    os.remove(idx)
env = dict(os.environ, GIT_INDEX_FILE=idx)
git('read-tree', 'origin/gh-pages', env=env, check=True)
for batch in chunks(old, 200):
    git('rm', '-r', '--cached', '--quiet', '--ignore-unmatch', *batch, env=env, check=True)
tree = git('write-tree', env=env, check=True).stdout.strip()

msg = f'정리: {RETENTION_DAYS}일 경과 런 폴더 {len(old)}개 삭제 ({old[0]} ~ {old[-1]})'
commit = git('commit-tree', tree, '-p', 'origin/gh-pages', '-m', msg, check=True).stdout.strip()
# 체크아웃이 토큰을 .git/config 에 남기지 않으므로(persist-credentials: false) 토큰은 이 push 한 번에만 헤더로 준다.
# 로컬에서 손으로 돌릴 때(GH_TOKEN 없음)는 평소 git 자격 증명을 그대로 쓴다.
push_args = ['push', 'origin', f'{commit}:refs/heads/gh-pages']
_token = os.environ.get('GH_TOKEN', '').strip()
if _token:
    import base64
    _basic = base64.b64encode(f'x-access-token:{_token}'.encode()).decode()
    push_args = ['-c', f'http.https://github.com/.extraheader=AUTHORIZATION: basic {_basic}', *push_args]
push = git(*push_args)
sys.stdout.write(push.stdout)
sys.stderr.write(push.stderr)
if push.returncode != 0:
    # 워크플로 스텝이 continue-on-error라 exit(1)은 조용히 삼켜진다 → 실패가 여러 런 이어지면
    # gh-pages가 1GB 한도로 계속 커지는데 아무도 모른다. Actions 요약에 뜨는 경고로 가시화한다.
    print('::warning title=헬스체크 리포트 정리 실패::prune push 실패 — 오래된 gh-pages 런 폴더가 정리되지 않았습니다(용량 누적 주의). 실행 로그를 확인하세요.')
    print('push 실패')
    sys.exit(1)
print(f'삭제 완료: {len(old)}개')
