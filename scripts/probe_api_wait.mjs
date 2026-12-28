/**
 * 일회성 진단 — 현재 STEP2 대기가 API를 자르고 있는지 확인한다.
 *
 * 헬스체크 본체는 건드리지 않는다. 여기서는 같은 조건으로 페이지만 열어,
 *   [A] 현재 대기 시점(load 뒤 자사 API 가 3초간 조용, 상한 10초)까지 관측된 집합
 *   [B] navigation 시작 후 15초까지 계속 관측한 집합
 * 을 비교해 '현재 대기가 놓치는 요청·엔드포인트'를 뽑는다.
 *
 * 운영 판정·예산·크롤 범위와 무관하며, report-status.json 을 만들지 않는다.
 *
 *   HC_NET_POLICY=off|on node scripts/probe_api_wait.mjs [출력경로]
 */
import pw from 'playwright';

const { chromium } = pw;

const BASE = 'https://ezlab.im';
const LANGS = ['ko', 'en', 'jp', 'tw'];
const OBSERVE_MS = 15000;          // navigation 시작 기준 총 관찰 시간
// 아래 두 값과 종료 조건은 tests/judgment-rules.ts 의 API_QUIET_MS·API_WAIT_MAX_MS·judgeApiWait 와 같아야 한다.
const QUIET_MS = 3000;
const WAIT_MAX_MS = 10000;

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
// 아래 두 정규식은 tests/judgment-rules.ts 의 OWN_HOST_RE·BEACON_RE 와 같아야 한다(본체를 고치면 여기도 고친다).
// 이 스크립트는 .mjs 단독 실행이라 TS 본체를 import 하지 않는다.
const OWN_HOST_RE = /^(([a-z0-9-]+\.)*ezlab\.im|([a-z0-9-]+\.)*ezdown\.kr)$/i;
const BEACON_RE = /(google-analytics\.com|analytics\.google\.com|\/g\/collect|\/collect\?|\/ccm\/collect|doubleclick\.net|googlesyndication\.com\/pagead|googleads\.g\.doubleclick|onetag\.co\.kr\/(log|collect|track))/i;

const isOwnHost = u => { try { return OWN_HOST_RE.test(new URL(u).hostname); } catch { return false; } };
const policy = (process.env.HC_NET_POLICY ?? 'on') !== 'off' ? 'on' : 'off';
const outPath = process.argv[2] ?? `probe-${policy}.json`;

const results = [];

const browser = await chromium.launch();
// 중간에 예외가 나도 브라우저를 닫는다 — 예전엔 close 가 맨 끝에만 있어 예외 시 프로세스가 남았다.
try {
const ctx = await browser.newContext({ userAgent: UA });
const page = await ctx.newPage();

// 헬스체크와 같은 네트워크 정책을 재현한다(beacon 차단 + 자사 식별 헤더).
if (policy === 'on') {
  await page.route('**/*', async route => {
    const req = route.request();
    const url = req.url();
    if (BEACON_RE.test(url) && !isOwnHost(url)) return route.abort('blockedbyclient').catch(() => {});
    if (isOwnHost(url)) {
      return route.continue({ headers: { ...req.headers(), 'X-Ezlab-Healthcheck': '1' } }).catch(() => {});
    }
    return route.continue().catch(() => {});
  });
}

const isApi = req => {
  const rt = req.resourceType();
  return (rt === 'xhr' || rt === 'fetch') && isOwnHost(req.url());
};

for (const lang of LANGS) {
  const events = [];          // { t, key }  — navigation 기준 상대 시각
  let navStart = 0;
  const onReq = req => {
    if (!navStart || !isApi(req)) return;
    events.push({ t: Date.now() - navStart, key: `${req.method()} ${req.url().split('?')[0]}` });
  };
  const inFlight = new Set();
  let lastActivityAt = 0;
  const onStart = req => { if (navStart && isApi(req)) { inFlight.add(req); lastActivityAt = Date.now(); } };
  const onSettled = req => { if (inFlight.delete(req)) lastActivityAt = Date.now(); };
  const onRes = res => onSettled(res.request());
  page.on('request', onReq);
  page.on('request', onStart);
  page.on('response', onRes);
  page.on('requestfailed', onSettled);

  let idleOutcome = 'not-run';
  let waitEndMs = 0;
  try {
    navStart = Date.now();
    await page.goto(`${BASE}/${lang}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const waitStart = Date.now();
    let loadedAt = null;
    void page.waitForLoadState('load', { timeout: WAIT_MAX_MS }).then(() => { loadedAt = Date.now(); }, () => {});
    for (;;) {
      const now = Date.now();
      if (loadedAt !== null && now - loadedAt >= QUIET_MS && events.length > 0
          && inFlight.size === 0 && now - lastActivityAt >= QUIET_MS) { idleOutcome = 'resolved'; break; }
      if (now - waitStart >= WAIT_MAX_MS) { idleOutcome = 'timeout'; break; }
      await page.waitForTimeout(100);
    }
    waitEndMs = Date.now() - navStart;                 // [A] 현재 대기가 끝나는 시점
    const remain = OBSERVE_MS - waitEndMs;
    if (remain > 0) await page.waitForTimeout(remain); // [B] 15초까지 계속 관측
  } catch (e) {
    console.error(`[${policy}/${lang}] 진입 실패: ${String(e).split('\n')[0]}`);
  } finally {
    page.off('request', onReq);
    page.off('request', onStart);
    page.off('response', onRes);
    page.off('requestfailed', onSettled);
  }

  const atWait = events.filter(e => e.t <= waitEndMs);
  const extra = events.filter(e => e.t > waitEndMs);
  const setWait = new Set(atWait.map(e => e.key));
  const setAll = new Set(events.map(e => e.key));
  const newEndpoints = [...setAll].filter(k => !setWait.has(k)).sort();

  results.push({
    policy, lang, idleOutcome, waitEndMs, observeMs: OBSERVE_MS,
    requestsAtWaitEnd: atWait.length,
    requestsExtra: extra.length,
    endpointsAtWaitEnd: setWait.size,
    endpointsTotal: setAll.size,
    newEndpoints,
    extraFirstMs: extra.length ? extra[0].t : null,
    extraLastMs: extra.length ? extra[extra.length - 1].t : null,
  });
  console.log(`[${policy}/${lang}] 대기종료 ${waitEndMs}ms(${idleOutcome}) · `
    + `요청 ${atWait.length}→+${extra.length} · 엔드포인트 ${setWait.size}→${setAll.size} · 신규 ${newEndpoints.length}`);
}
} finally {
  await browser.close();
}

const fs = await import('fs');
fs.writeFileSync(outPath, JSON.stringify({ policy, observeMs: OBSERVE_MS, results }, null, 2));
console.log(`저장: ${outPath}`);
