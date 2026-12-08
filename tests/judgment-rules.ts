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

// ── 점검(maintenance) 페이지 감지 ───────────────────────────────
// 점검 페이지에서만 나타나는 문구로 한정한다. 일반 오류 문구("일시적인 오류" 등)는 정상 페이지 번들에도
// 실려 오므로 넣지 않는다. 사이트 언어 체계(ko/en/jp/tw)를 모두 보되, 점검 페이지는 언어 경로와
// 상관없이 한 언어로만 나올 수 있어 페이지 언어와 무관하게 전체 문구를 검사한다.
export const MAINTENANCE_PHRASES: Record<'ko' | 'en' | 'jp' | 'tw', string[]> = {
  ko: ['점검중', '서비스 준비중', '서비스 점검', '시스템 점검'],
  en: ['under maintenance', 'down for maintenance', 'scheduled maintenance', 'maintenance in progress'],
  jp: ['メンテナンス中', 'システムメンテナンス', 'サービス準備中'],
  tw: ['維護中', '系統維護', '服務準備中', '维护中', '系统维护'],
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isAsciiWord = (s: string) => /^[\x00-\x7f]+$/.test(s);

/**
 * 문구 → 정규식. 단어 사이 공백 유무·개수를 허용한다('점검중'↔'점검 중', 'under  maintenance').
 * 한중일 문구는 글자 사이 어디든 공백이 끼어도 맞추고, 영문은 단어 경계를 지켜 'maintenance' 가
 * 다른 단어 속에 묻힌 경우는 잡지 않는다.
 */
function phraseRegExp(phrase: string): RegExp {
  const words = phrase.trim().split(/\s+/);
  const parts = words.map(w => (isAsciiWord(w) ? escapeRe(w) : [...w].map(escapeRe).join('\\s*')));
  let src = parts[0];
  for (let i = 1; i < parts.length; i++) {
    src += isAsciiWord(words[i - 1]) && isAsciiWord(words[i]) ? '\\s+' : '\\s*';
    src += parts[i];
  }
  if (isAsciiWord(phrase)) src = `\\b${src}\\b`;
  return new RegExp(src, 'i');
}

const MAINTENANCE_RES: { phrase: string; re: RegExp }[] = Object.values(MAINTENANCE_PHRASES)
  .flat()
  .map(phrase => ({ phrase, re: phraseRegExp(phrase) }));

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
