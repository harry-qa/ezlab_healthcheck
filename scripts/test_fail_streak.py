"""fail_streak.py 시퀀스 테스트 — 외부 의존성 없이 표준 라이브러리만으로 돈다.

알림·이슈 게이트의 판정은 실제 장애가 나야만 확인되는데, 그때는 이미 늦다.
연속 판정(누적 교집합·폴백·복구 재현)을 여기서 고정한다.

  python3 scripts/test_fail_streak.py
"""
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fail_streak import effective_streak, previous_effective_streak  # noqa: E402

A = 'ezlab.im/ko|HTTP_5XX'
A_TIMEOUT = 'ezlab.im/ko|TIMEOUT'
B = 'cdn.ezlab.im/x.exe|HTTP_4XX'
B_404 = 'cdn.ezlab.im/x.exe|HTTP_404'
CUR = '2026-07-31_02-47'
P1, P2, P3 = '2026-07-31_02-17', '2026-07-31_01-47', '2026-07-31_01-17'
THRESHOLD = 2

failures = []


def _files(history, cur_fps):
    d = tempfile.mkdtemp()
    hp, sp = os.path.join(d, 'h.json'), os.path.join(d, 's.json')
    with open(hp, 'w') as f:
        json.dump({k: [{'fingerprint': x} for x in v] for k, v in history.items()}, f)
    with open(sp, 'w') as f:
        json.dump({'failFingerprints': cur_fps}, f)
    return sp, hp


def check(name, got, expected):
    if got == expected:
        print(f'  OK   {name}')
    else:
        failures.append(name)
        print(f'  FAIL {name}: got={got} expected={expected}')


def alert(history, cur_fps, recent):
    """현재 런이 FAIL일 때 장애 알림이 나가는지."""
    sp, hp = _files(history, cur_fps)
    eff, _fp, _cnt = effective_streak('FAIL', recent, CUR, sp, hp)
    return eff >= THRESHOLD, eff


def recovery(history, recent):
    """현재 런이 PASS일 때 복구 알림이 나가는지(직전 장애가 실제 알림된 수준이었는지)."""
    sp, hp = _files(history, [])          # 현재 PASS → 지문 없음
    return previous_effective_streak(recent, CUR, hp) >= THRESHOLD


print('연속 장애 판정')
check('같은 지문 2런 연속 → 알림',
      alert({CUR: [A], P1: [A]}, [A], ['FAIL', 'PASS']), (True, 2))
check('같은 지문 3런 연속 → 알림',
      alert({CUR: [A], P1: [A], P2: [A]}, [A], ['FAIL', 'FAIL']), (True, 3))
check('A→B 서로 다른 단발 → 억제',
      alert({CUR: [B], P1: [A]}, [B], ['FAIL', 'PASS']), (False, 1))
check('누적 교집합 {A,B}→{A}→{B} → 2에서 끊김',
      alert({CUR: [A, B], P1: [A], P2: [B]}, [A, B], ['FAIL', 'FAIL']), (True, 2))
check('지문 이력 없음 → 횟수 기준 폴백(알림)',
      alert({}, [A], ['FAIL', 'PASS']), (True, 2))
check('단발 FAIL 1회 → 억제',
      alert({CUR: [A]}, [A], ['PASS', 'PASS']), (False, 1))
# 오리진이 멈추면 응답 없음(TIMEOUT)과 502(HTTP_5XX)가 번갈아 나온다 — 같은 장애다.
check('같은 경로 TIMEOUT → 5XX → 알림',
      alert({CUR: [A], P1: [A_TIMEOUT]}, [A], ['FAIL', 'PASS']), (True, 2))
check('같은 경로 5XX → TIMEOUT → 5XX → 3회째',
      alert({CUR: [A], P1: [A_TIMEOUT], P2: [A]}, [A], ['FAIL', 'FAIL']), (True, 3))
# 오리진이 멈추면 데이터 페치 타임아웃 뒤 404(지연 404)로도 떨어진다 — 이것도 같은 장애다.
A_SLOW404 = 'ezlab.im/ko|HTTP_404_SLOW'
check('같은 경로 TIMEOUT → 지연 404 → 알림',
      alert({CUR: [A_SLOW404], P1: [A_TIMEOUT]}, [A_SLOW404], ['FAIL', 'PASS']), (True, 2))
check('같은 경로 지연 404 → 5XX → 지연 404 → 3회째',
      alert({CUR: [A_SLOW404], P1: [A], P2: [A_SLOW404]}, [A_SLOW404], ['FAIL', 'FAIL']), (True, 3))
check('빠른 404 → TIMEOUT 은 묶지 않음 → 억제',
      alert({CUR: [A_TIMEOUT], P1: ['ezlab.im/ko|HTTP_404']}, [A_TIMEOUT], ['FAIL', 'PASS']), (False, 1))
# 묶는 것은 '서버 다운' 계열뿐이다. 4XX↔404 같은 다른 계열은 여전히 다른 장애.
check('다른 계열(4XX→404)은 묶지 않음 → 억제',
      alert({CUR: [B_404], P1: [B]}, [B_404], ['FAIL', 'PASS']), (False, 1))

print('\n복구 알림 판정')
# A→B→PASS: 장애 알림이 나간 적 없으므로 복구 알림도 나가면 안 된다.
check('A→B→PASS → 복구 알림 없음',
      recovery({P1: [B], P2: [A]}, ['FAIL', 'FAIL']), False)
# A→A→PASS: 같은 장애가 2런 이어져 알림이 나갔으므로 복구 알림이 나가야 한다.
check('A→A→PASS → 복구 알림 발송',
      recovery({P1: [A], P2: [A]}, ['FAIL', 'FAIL']), True)
check('TIMEOUT→5XX→PASS (같은 경로) → 복구 알림 발송',
      recovery({P1: [A], P2: [A_TIMEOUT]}, ['FAIL', 'FAIL']), True)
check('단발 FAIL 1회 후 PASS → 복구 알림 없음',
      recovery({P1: [A]}, ['FAIL', 'PASS']), False)
check('지문 이력 없음 + 연속 FAIL 2회 → 폴백으로 복구 알림',
      recovery({}, ['FAIL', 'FAIL']), True)
check('직전이 PASS → 복구 대상 아님',
      recovery({}, ['PASS', 'PASS']), False)

print('\n== 반복 알림 억제 ==')
from fail_streak import should_repeat, new_fingerprints  # noqa: E402
# 장애 지속: 2회째 첫 알림, 그 뒤 6런(3시간)마다
check('FAIL 2회째 첫 알림', should_repeat(2, 2, 6), True)
check('FAIL 3~7회째 침묵', [should_repeat(n, 2, 6) for n in range(3, 8)], [False] * 5)
check('FAIL 8회째 재알림(3시간)', should_repeat(8, 2, 6), True)
check('FAIL 임계 전 침묵', should_repeat(1, 2, 6), False)
# 실행 실패: 1회째 즉시, 그 뒤 6런마다
check('UNKNOWN 1·7·13회째만', [n for n in range(1, 15) if should_repeat(n, 1, 6)], [1, 7, 13])
check('새로 깨진 곳', new_fingerprints({A, B}, [{A}]), {B})
check('같은 장애만 이어지면 없음', new_fingerprints({A}, [{A, B}]), set())
check('직전 지문 모르면 없음(주기 따름)', new_fingerprints({A}, [set()]), set())
check('이력 없으면 없음', new_fingerprints({A}, []), set())
check('직전 기록이 상한에 잘렸으면 없음(주기 따름)', new_fingerprints({A, B}, [{A}], prev_truncated=True), set())

print('\n== 직전 런 기록 잘림 감지 ==')
from fail_streak import latest_history_truncated, HISTORY_RECORD_CAP  # noqa: E402


def truncated(history):
    with tempfile.TemporaryDirectory() as d:
        hp = os.path.join(d, 'h.json')
        with open(hp, 'w') as f:
            json.dump(history, f)
        return latest_history_truncated(CUR, hp)


fail_rec = lambda i: {'fingerprint': f'ezlab.im/p{i}|HTTP_5XX'}  # noqa: E731  severity 없음 = FAIL
warn_rec = {'fingerprint': 'ezlab.im/img|IMAGE', 'severity': 'WARN'}
check('FAIL 20건 꽉 참 → 잘렸을 수 있음', truncated({P1: [fail_rec(i) for i in range(HISTORY_RECORD_CAP)]}), True)
check('FAIL 19건 + WARN 1건 → FAIL 은 다 들어 있음',
      truncated({P1: [fail_rec(i) for i in range(HISTORY_RECORD_CAP - 1)] + [warn_rec]}), False)
check('FAIL 5건 → 잘리지 않음', truncated({P1: [fail_rec(i) for i in range(5)]}), False)
check('현재 런 키는 건너뛰고 직전 런을 봄',
      truncated({CUR: [fail_rec(i) for i in range(HISTORY_RECORD_CAP)], P1: [fail_rec(0)]}), False)
check('이력 없음 → 잘림 아님', truncated({}), False)

print()
if failures:
    print(f'실패 {len(failures)}건: {", ".join(failures)}')
    sys.exit(1)
print('전체 통과')
