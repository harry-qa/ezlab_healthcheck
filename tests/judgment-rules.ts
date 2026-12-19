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
