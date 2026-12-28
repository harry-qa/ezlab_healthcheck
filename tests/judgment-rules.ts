/**
 * 판정 규칙 공용 모듈 — 헬스체크 본체(ezlab.spec.ts)와 판정 단위 테스트(judgment.spec.ts)가
 * 같은 함수를 import 한다. 규칙을 두 파일에 복사해 두면 한쪽만 고쳐져 테스트가 본체를 검증하지 못한다.
 */

// ── 자사 도메인 판별 ────────────────────────────────────────────
// 헬스체크 식별 헤더·비콘 차단·장애 점수 반영 여부, 그리고 STEP3 크롤의 내부/외부 링크 판정이
// 모두 이 기준을 쓴다. 제3자 도메인에는 식별 헤더를 보내지 않는다.
export const OWN_HOST_RE = /^(([a-z0-9-]+\.)*ezlab\.im|([a-z0-9-]+\.)*ezdown\.kr)$/i;

export const isOwnHost = (u: string): boolean => {
  try { return OWN_HOST_RE.test(new URL(u).hostname); } catch { return false; }
};

// ── 분석·광고 수집(beacon) 차단 대상 ─────────────────────────────
// scripts/probe_api_wait.mjs 에 같은 규칙이 있다(단독 실행이라 import 하지 않음) — 고치면 거기도 고친다.
export const BEACON_RE = /(google-analytics\.com|analytics\.google\.com|\/g\/collect|\/collect\?|\/ccm\/collect|doubleclick\.net|googlesyndication\.com\/pagead|googleads\.g\.doubleclick|onetag\.co\.kr\/(log|collect|track))/i;

/** 자사 주소는 패턴에 걸려도 막지 않는다 — '/api/collect?' 같은 자사 API 가 생기면 점검이 스스로 끊어 버린다. */
export const isBlockedBeacon = (url: string): boolean => BEACON_RE.test(url) && !isOwnHost(url);

/**
 * 링크가 이지랩 소유(내부)인지. 예전엔 `origin === 'https://ezlab.im'` 이라 ezdown.kr·www.ezlab.im
 * 링크가 외부(INFO)로 분류돼 장애가 나도 스코어에 반영되지 않았다 → 자사 판정(OWN_HOST_RE)과 통일한다.
 */
export const isInternalLink = (url: string, base?: string): boolean => {
  try { return isOwnHost(new URL(url, base).href); } catch { return false; }
};

/**
 * 크롤이 본문을 읽지 않고 건너뛸 다운로드 파일 링크인지. 확장자는 경로(pathname)에서만 본다 —
 * 예전엔 href 끝만 봐서 'download.ezlab.im/.../setup.exe?v=1' 처럼 쿼리·해시가 붙으면 못 걸렀고,
 * 자사 호스트가 내부 링크가 된 뒤로는 바이너리 본문 전체를 text()로 읽게 됐다.
 */
const DOWNLOAD_EXT_RE = /\.(exe|apk|zip|dmg|msi|pkg)$/i;
export const isDownloadFileUrl = (url: string, base?: string): boolean => {
  try { return DOWNLOAD_EXT_RE.test(new URL(url, base).pathname); }
  catch { return DOWNLOAD_EXT_RE.test(url.split(/[?#]/)[0]); }
};

// ── 점검(maintenance) 페이지 감지 ───────────────────────────────
// '점검 상태'를 뜻하는 문구로만 좁힌다. 예전엔 '서비스 점검'·'시스템 점검'·'scheduled maintenance'·'系統維護'
// 처럼 명사구만 봐서 공지 제목('[공지] 12월 서비스 점검 안내 (완료)')이나 도구 설명('PC 시스템 점검과 최적화',
// '系統維護工具')이 FAIL 났고, 반대로 실제 en·tw 점검 페이지 문구는 목록에 없어 놓쳤다.
// 기준 문구는 사이트 i18n 번들의 maintenance.title / description 이다(2026-12 확인):
//   ko: "서버 점검 안내 / ... 점검 중에는 서비스 이용이 제한되오니"
//   en: "Server Maintenance / We are currently performing server maintenance ..."
//   jp: "サーバーメンテナンスのお知らせ / ... メンテナンス中は..."
//   tw: "伺服器維護公告 / 我們正在進行伺服器維護。維護期間服務使用將受到限制"
// 일반 오류 문구("일시적인 오류" 등)는 정상 페이지 번들에도 실려 오므로 넣지 않는다. 점검 페이지는 언어 경로와
// 상관없이 한 언어로만 나올 수 있어 페이지 언어와 무관하게 전체 패턴을 검사한다.

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** 한중일 문구 — 글자 사이 어디든 공백이 끼어도 맞춘다('점검중'↔'점검 중', '系統 維護 中'). */
const sp = (s: string) => [...s.replace(/\s+/g, '')].map(escapeRe).join('\\s*');
/** 영문 문구 — 단어 사이 공백 개수 무시, 단어 경계 유지(다른 단어 속 'maintenance' 는 안 잡는다). */
const en = (s: string) => `\\b${s.trim().split(/\s+/).map(escapeRe).join('\\s+')}\\b`;
/**
 * 한국어 '중' 뒤 경계 — '점검 중입니다'·'점검 중에는'·'점검 중인' 처럼 조사·어미가 붙는 경우만 상태로 본다.
 * '중요'·'중심'처럼 '중'으로 시작하는 다른 낱말이면 점검 상태가 아니다.
 */
const KO_JUNG_END = '(?=$|[^가-힣]|입|이|에|인|일|임|으|였)';
/** 공지 제목 뒤의 '(완료)' — 이미 끝난 점검의 안내 글이다. */
const DONE_TAIL = '(?!\\s*[(\\[（【]?\\s*(?:완료|完了|完成|已完成|done|completed?))';

/**
 * 공지 제목 앞의 '[완료]' 말머리 — 뒤에 붙는 '(완료)'와 같은 뜻이다('[완료] 서버 점검 안내', '[완료] 12월 서버 점검 안내').
 * 말머리와 문구 사이에는 같은 줄의 짧은 말(15자 이내)만 허용한다 — 다른 줄·먼 곳의 '[완료]'가 실제 점검 안내를 가리지 않게.
 * 말머리는 대괄호만 인정한다. 소괄호 '(완료)'는 앞 공지의 꼬리표일 수 있어('… 점검 안내 (완료) 서버 점검 안내'),
 * 그걸 말머리로 보면 바로 뒤의 진행 중 안내를 놓친다.
 */
const DONE_HEAD = '(?<![\\[【]\\s*(?:완료|完了|完成|已完成|done|completed?)\\s*[\\]】][^\\n]{0,15})';

export const MAINTENANCE_PATTERNS: Record<'ko' | 'en' | 'jp' | 'tw', { label: string; source: string }[]> = {
  ko: [
    { label: '점검중',        source: sp('점검중') + KO_JUNG_END },
    { label: '점검을 진행',   source: sp('점검을진행') },
    { label: '서버 점검 안내', source: DONE_HEAD + sp('서버점검안내') + DONE_TAIL },
    { label: '서비스 준비중', source: sp('서비스준비중') + KO_JUNG_END },
  ],
  en: [
    { label: 'under maintenance',       source: en('under maintenance') },
    { label: 'down for maintenance',    source: en('down for maintenance') },
    { label: 'maintenance in progress', source: en('maintenance in progress') },
    // "We are currently performing server maintenance" — 'may perform scheduled maintenance' 같은 약관 문장은 제외
    { label: 'currently performing maintenance',
      source: '\\b(?:currently|now)\\s+(?:performing|undergoing|carrying\\s+out)\\s+(?:(?:server|system|scheduled|site)\\s+)?maintenance\\b' },
  ],
  jp: [
    { label: 'メンテナンス中',                 source: sp('メンテナンス中') + '(?!\\s*心)' },
    { label: 'サーバーメンテナンスのお知らせ', source: DONE_HEAD + sp('サーバーメンテナンスのお知らせ') + DONE_TAIL },
    { label: 'メンテナンスを実施',             source: sp('メンテナンスを') + '(?:' + sp('実施') + '|' + sp('行') + ')\\s*(?:' + sp('して') + '|' + sp('って') + '|' + sp('中') + ')' },
    { label: 'サービス準備中',                 source: sp('サービス準備中') },
  ],
  tw: [
    { label: '維護中',         source: '(?:' + sp('維護中') + '|' + sp('维护中') + ')(?!\\s*心)' },
    { label: '伺服器維護公告', source: DONE_HEAD + '(?:' + ['伺服器維護公告', '伺服器維護通知', '服务器维护公告', '服务器维护通知'].map(sp).join('|') + ')' + DONE_TAIL },
    { label: '正在進行維護',
      source: '(?:' + sp('正在進行') + '\\s*(?:' + sp('伺服器') + '|' + sp('系統') + ')?\\s*' + sp('維護')
            + '|' + sp('正在进行') + '\\s*(?:' + sp('服务器') + '|' + sp('系统') + ')?\\s*' + sp('维护') + ')' },
    { label: '服務準備中',     source: '(?:' + sp('服務準備中') + '|' + sp('服务准备中') + ')' },
  ],
};

const MAINTENANCE_RES: { phrase: string; re: RegExp }[] = Object.values(MAINTENANCE_PATTERNS)
  .flat()
  .map(({ label, source }) => ({ phrase: label, re: new RegExp(source, 'i') }));

/** 보이는 텍스트에서 점검 문구를 찾는다. 없으면 null. */
export function findMaintenancePhrase(visibleText: string): string | null {
  if (!visibleText) return null;
  const hit = MAINTENANCE_RES.find(({ re }) => re.test(visibleText));
  return hit ? hit.phrase : null;
}

/**
 * SSR HTML 원문 → 보이는 텍스트 근사치. 렌더 없이 받은 HTML(STEP3 checkUrl)에 쓴다.
 * 인라인 <script>/<style> 에는 i18n JSON 번들(점검 문구 포함)이 실려 오므로 걷어내야 정상 페이지가
 * 오탐 FAIL 나지 않는다. 렌더한 페이지는 이 함수 대신 body.innerText 를 그대로 쓴다.
 */
export function visibleTextFromHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 200 응답 페이지의 점검 페이지 판정. 200 이 아닌 응답은 HTTP 판정(httpIsFail)이 맡으므로 여기선 PASS.
 * 점검 문구가 보이면 HTTP 200 이어도 FAIL — 사용자는 서비스를 쓸 수 없다.
 */
export function judgeMaintenance(status: number, visibleText: string): { result: 'PASS' | 'FAIL'; phrase: string | null } {
  if (status !== 200) return { result: 'PASS', phrase: null };
  const phrase = findMaintenancePhrase(visibleText);
  return { result: phrase ? 'FAIL' : 'PASS', phrase };
}

/**
 * STEP5-1 도구 URL 수집 커버리지 — 메인이 점검 페이지였던 언어는 '수집 누락(WARN)'이 아니라
 * '점검으로 수집 불가'로 따로 센다. 그 언어는 STEP5 가 이미 점검 FAIL 을 남겼으므로 같은 원인으로
 * 경고를 한 번 더 매기지 않는다.
 */
export function toolCollectionGaps(
  languages: readonly string[], foundLangs: ReadonlySet<string>, maintenanceLangs: ReadonlySet<string>,
): { missing: string[]; maintenance: string[] } {
  const notFound = languages.filter(l => !foundLangs.has(l));
  return {
    missing: notFound.filter(l => !maintenanceLangs.has(l)),
    maintenance: notFound.filter(l => maintenanceLangs.has(l)),
  };
}

/**
 * requestfailed 의 errorText 가 '페이지 이동·취소로 끊긴 요청'인지. 다음 페이지로 넘어가면 진행 중이던
 * 요청이 전부 이렇게 끝나므로 장애로 세면 안 된다. 접속 거부·연결 끊김·DNS 실패 등은 false(= 실제 실패).
 * errorText 가 비어 있으면 원인을 모르므로 취소로 보지 않는다.
 */
export const isNavigationAbort = (errorText: string): boolean =>
  /ERR_ABORTED|NS_BINDING_ABORTED|NS_ERROR_ABORT|\bcancell?ed\b/i.test(errorText ?? '');

// ── 시간 예산 ───────────────────────────────────────────────────
// 본체와 판정 테스트가 같은 값을 쓴다(따로 적어 두면 한쪽만 바뀐다). ab-network-policy.yml 의 BUDGET_SEC 도 같이 고친다.
// 2026-12-28: 8.5분 → 11분. 12/24 도구 페이지가 36 → 40개로 늘며 런 중앙값이 501초가 돼 510초 예산에 닿았고,
// 그 뒤 186런 중 78런의 링크 전수조사가 잘렸다. 잘린 런의 필요 시간 추정치는 중앙 536초 · 최대 582초다.
/** 이 시점을 넘기면 '새 작업'을 시작하지 않는다. */
export const REPORT_SAFETY_MS = 11 * 60 * 1000;
/** 테스트 전체 하드 타임아웃. 예산과의 차이(2분)는 증거 생성·리포트 저장 여유다. 워크플로 단계 제한(20분)보다 짧아야 한다. */
export const TEST_TIMEOUT_MS = 13 * 60 * 1000;

// ── STEP2 API 수집 대기 ─────────────────────────────────────────
// 예전엔 networkidle 8초 + 고정 2초였는데, 광고·분석 태그 때문에 networkidle 은 2,760회 중 1회만 성립해
// 사실상 언어당 10초 고정 대기였다. 우리가 볼 것은 자사 API 뿐이므로 자사 API 가 조용해졌는지만 본다.
/**
 * 자사 API 요청·응답이 이 시간 동안 없으면 수집이 끝난 것으로 본다. 실측 최대 간격은 0.3초지만(2026-12-28 로컬 8회)
 * CI 는 로컬보다 느려 여유를 크게 둔다. 이보다 오래 쉬었다 시작하는 API 는 놓친다 — apiObservation 의
 * maxIdleGapMs 가 이 값에 가까워지면 늘려야 한다.
 */
export const API_QUIET_MS = 3000;
/** 대기 상한 — 예전 대기(8초 + 2초)와 같다. 조용해지지 않으면 예전과 똑같이 기다린다. */
export const API_WAIT_MAX_MS = 10000;

/**
 * 'resolved' = 수집 끝 · 'timeout' = 상한 도달 · 'waiting' = 더 기다린다.
 * load 전이거나, 요청이 한 건도 없었거나, 응답을 기다리는 요청이 있으면 조용한 것으로 보지 않는다.
 */
export function judgeApiWait(s: {
  elapsedMs: number;
  sinceLoadMs: number | null;       // load 이벤트 전이면 null
  requests: number;
  inFlight: number;
  sinceActivityMs: number;          // 마지막 자사 API 요청·응답 이후 경과
}): 'waiting' | 'resolved' | 'timeout' {
  if (s.sinceLoadMs !== null && s.sinceLoadMs >= API_QUIET_MS
      && s.requests > 0 && s.inFlight === 0 && s.sinceActivityMs >= API_QUIET_MS) return 'resolved';
  return s.elapsedMs >= API_WAIT_MAX_MS ? 'timeout' : 'waiting';
}

/**
 * 간헐 회복이 '서로 다른 신호' 몇 개인지. 지문이 같으면 하나이고, 동시에 보낸 묶음(group)에서 함께 회복한 것도 하나다 —
 * 짧은 순단 한 번에 같이 걸린 요청들이라, 지문 수로만 세면 순단 한 번이 '오리진 불안정' WARN 이 된다.
 */
export function countRecoverySignals(items: readonly { fingerprint: string; group?: string }[]): number {
  let clusters: Set<string>[] = [];
  for (const it of items) {
    const keys = [`f:${it.fingerprint}`, ...(it.group ? [`g:${it.group}`] : [])];
    const linked = clusters.filter(c => keys.some(k => c.has(k)));
    clusters = [...clusters.filter(c => !linked.includes(c)), new Set([...keys, ...linked.flatMap(c => [...c])])];
  }
  return clusters.length;
}

// ── STEP4-1 설치 파일 존재 확인 ─────────────────────────────────
export type FileRangeProbe = { status: number; contentRange: string; contentType: string; bytes: number; note: string };
export type InstallFileResult = {
  status: number;                 // 200·206 이면 정상, 그 밖은 실패(0 = 확인 불가)
  note: string;
  retrySkipped?: 'budget';
  recoveredFrom?: string;         // 재시도로 회복했으면 최초 실패 내용
};

const isHtml = (contentType: string) => /^text\/html/i.test(contentType);
const statusLabel = (status: number) => (status === 0 ? '응답 없음' : `HTTP ${status}`);

function judgeFileRange(p: FileRangeProbe): { status: number; note: string } {
  if (p.status === 206) {
    // bytes=0-0 은 정확히 1바이트가 와야 한다. Content-Range 가 깨졌거나 수신량이 다르면 파일 존재를 확인한 게 아니다.
    if (!/^bytes\s+0-0\/\d+/i.test(p.contentRange)) {
      return { status: 0, note: `Content-Range 형식 이상: "${p.contentRange || '(없음)'}"` };
    }
    return p.bytes === 1
      ? { status: 206, note: 'Range 확인 (1B 수신)' }
      : { status: 0, note: `206이지만 수신 바이트 ${p.bytes} (1바이트 기대)` };
  }
  if (p.status === 200 && isHtml(p.contentType)) {
    return { status: 0, note: `파일이 아닌 응답 (HTTP 200, Content-Type: ${p.contentType})` };
  }
  return { status: p.status, note: p.note };
}

/**
 * 설치 파일 하나를 확인한다: HEAD → (막혔으면) Range → (5xx·응답 없음이면) 백오프 후 Range 1회.
 * 예전엔 HEAD 가 응답 없이 끝나면(순단·8초 초과) 재시도 없이 FAIL 이었다 — HEAD 의 무응답도 '첫 실패'로 보고
 * 다른 점검과 같이 한 번 더 확인한다. 4xx 와 text/html 은 다시 해도 같으므로 바로 확정한다.
 */
export async function checkInstallFile(io: {
  head: () => Promise<{ status: number; contentType: string }>;
  range: () => Promise<FileRangeProbe>;
  /** 백오프를 기다린다. 예산이 모자라 재시도하지 않으면 false. */
  waitForRetry: () => Promise<boolean>;
}): Promise<InstallFileResult> {
  let headError = '';
  let probe: FileRangeProbe | null = null;
  try {
    const head = await io.head();
    if (head.status === 200 || head.status === 206) {
      // 200 + text/html 은 CDN·웹서버가 없는 파일에 오류/폴백 페이지를 준 것이다.
      return isHtml(head.contentType)
        ? { status: 0, note: `파일이 아닌 응답 (HTTP ${head.status}, Content-Type: ${head.contentType})` }
        : { status: head.status, note: '' };
    }
  } catch (e) {
    headError = `HEAD 응답 없음: ${String((e as Error)?.message ?? e).split('\n')[0].slice(0, 60)}`;
  }
  // HEAD 를 막는 CDN(405/403)일 수 있어 Range 로 재확인한다.
  if (!headError) probe = await io.range();
  if (probe && probe.status !== 0 && probe.status < 500) return judgeFileRange(probe);

  const first = probe ? statusLabel(probe.status) : 'HEAD 응답 없음';
  if (!(await io.waitForRetry())) {
    return {
      status: probe?.status ?? 0,
      note: [probe?.note, headError, '재시도 생략(예산 부족)'].filter(Boolean).join(' · '),
      retrySkipped: 'budget',
    };
  }
  const r = judgeFileRange(await io.range());
  if (r.status === 200 || r.status === 206) return { ...r, recoveredFrom: first };
  return { ...r, note: [r.note, headError].filter(Boolean).join(' · ') };
}

// ── STEP5 이미지 수집 커버리지 ──────────────────────────────────
/**
 * 메인 화면은 정상인데 확인할 이미지가 하나도 없는지. API·설치 파일은 0건이면 WARN 인데 이미지만 조용히 지나갔다.
 * 콘텐츠가 이미 FAIL 이면 같은 원인이라 겹쳐 올리지 않고, 읽기 자체가 실패한 경우(null)는 'DOM 이미지 속성 읽기 실패'가 맡는다.
 */
export const isImageCoverageMissing = (s: { contentOk: boolean; ownDomImages: number | null }): boolean =>
  s.contentOk && s.ownDomImages === 0;
