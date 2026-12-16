import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_URL || 'http://localhost:3000';
const reports = ['community-needs-assessment', 'gig-economy-feasibility'];
const publicRoutes = ['/', '/library', '/suggest', '/terms', ...reports.map((s) => `/library/${s}`)];
const checkedOgImages = new Set();

function extractMetaContents(html, attr, key) {
  const matches = [];
  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const raw = tag[0];
    const keyMatch = raw.match(new RegExp(`\\b${attr}=["']([^"']+)["']`, 'i'));
    if (!keyMatch || keyMatch[1].toLowerCase() !== key.toLowerCase()) continue;
    const contentMatch = raw.match(/\bcontent=["']([^"']*)["']/i);
    if (contentMatch) matches.push(contentMatch[1]);
  }
  return matches;
}

for (const path of publicRoutes) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  assert.ok(headMatch, `${path}: expected <head>`);
  const head = headMatch[1];
  const titles = [...head.matchAll(/<title[^>]*>([^<]+)<\/title>/gi)];
  assert.equal(titles.length, 1, `${path}: expected exactly one <title> in <head>`);
  for (const [attr, key] of [
    ['name', 'description'],
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:image'],
    ['name', 'twitter:card'],
    ['name', 'twitter:title'],
    ['name', 'twitter:description'],
    ['name', 'twitter:image'],
  ]) {
    const values = extractMetaContents(head, attr, key);
    assert.equal(values.length, 1, `${path}: expected exactly one ${attr}="${key}", got ${values.length}`);
    assert.ok(values[0].trim().length > 0, `${path}: ${key} must be non-empty`);
  }
  const ogImageUrl = new URL(extractMetaContents(head, 'property', 'og:image')[0]);
  const twitterImageUrl = new URL(extractMetaContents(head, 'name', 'twitter:image')[0]);
  assert.equal(ogImageUrl.protocol, 'https:', `${path}: og:image must resolve to https origin`);
  assert.doesNotMatch(ogImageUrl.hostname, /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i, `${path}: og:image must not resolve to localhost`);
  assert.equal(twitterImageUrl.href, ogImageUrl.href, `${path}: twitter:image should match og:image`);
  checkedOgImages.add(ogImageUrl.pathname);
}

for (const ogPath of checkedOgImages) {
  const imgRes = await fetch(new URL(ogPath, base));
  assert.equal(imgRes.status, 200, `OG image reachable: ${ogPath}`);
  assert.match(imgRes.headers.get('content-type') || '', /^image\/png\b/i, `OG image is PNG: ${ogPath}`);
  const bytes = (await imgRes.arrayBuffer()).byteLength;
  assert.ok(bytes > 0 && bytes <= 300 * 1024, `OG image under 300 KB (${bytes} bytes): ${ogPath}`);
}

const health = await fetch(new URL('/api/health', base));
assert.equal(health.status, 200);
const body = await health.json();
assert.equal(body.ok, true);
assert.deepEqual(body.checks, {});
assert.ok(Number.isFinite(Date.parse(body.timestamp)));

for (const path of ['/signin', '/signup', '/reset', '/reset/confirm', '/feed', '/feed/submit', '/feed/retired', '/builders/retired', '/library/missing-report', '/library/upcoming']) {
  assert.equal((await fetch(new URL(path, base))).status, 404, path);
}
for (const path of [
  '/api/auth/session', '/api/auth/email-signup', '/api/auth/otp/send',
  '/api/auth/reset/request', '/api/auth/reset/confirm',
  '/api/submissions', '/api/submissions/retired/vote',
  '/api/submissions/retired/comments', '/api/comments/retired/upvote',
  '/api/me/votes', '/api/builders/retired',
  '/api/library/retired/build-registry', '/api/github/activity', '/api/badge/retired',
]) {
  for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
    assert.equal((await fetch(new URL(path, base), { method })).status, 404, `${method} ${path}`);
  }
}

const sitemap = await (await fetch(new URL('/sitemap.xml', base))).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname).sort();
assert.deepEqual(paths, ['/', '/library', '/library/ai-readiness-diagnostic', ...reports.map((s) => `/library/${s}`), '/terms'].sort());
const robots = await (await fetch(new URL('/robots.txt', base))).text();
assert.match(robots, /Disallow: \/api\//);
assert.match(robots, /Sitemap: https?:\/\/.*\/sitemap.xml/);

// Verify baseline security headers on pages and API routes.
for (const path of ['/', '/library', '/api/health']) {
  const res = await fetch(new URL(path, base));
  assert.equal(res.status, 200, `Security header check status: ${path}`);
  const csp = res.headers.get('content-security-policy') || '';
  assert.match(csp, /default-src 'self'/, `CSP default-src on ${path}`);
  assert.match(csp, /frame-ancestors 'none'/, `CSP frame-ancestors on ${path}`);
  assert.match(csp, /object-src 'none'/, `CSP object-src on ${path}`);
  assert.match(res.headers.get('strict-transport-security') || '', /max-age=63072000/, `HSTS on ${path}`);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff', `nosniff on ${path}`);
  assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin', `Referrer-Policy on ${path}`);
  assert.equal(res.headers.get('x-frame-options'), 'DENY', `X-Frame-Options on ${path}`);
  assert.match(res.headers.get('permissions-policy') || '', /camera=\(\)/, `Permissions-Policy on ${path}`);
  assert.equal(res.headers.get('x-powered-by'), null, `X-Powered-By disabled on ${path}`);
  if (path.startsWith('/api/')) {
    assert.match(res.headers.get('cache-control') || '', /\bno-store\b/, `Cache-Control no-store on ${path}`);
  }
}

// Verify origin check (403), content-type check (415), and per-IP burst rate limiting (429)
// using invalid payloads so test bursts never write to Airtable.
const baseOrigin = new URL(base).origin;
const isLocalTarget = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(baseOrigin);
const runSeed = Date.now().toString(16);
for (const endpoint of [
  {
    path: '/api/suggestions',
    limit: 5,
    invalidBody: JSON.stringify({ topic: '' }),
    validBody: JSON.stringify({ topic: 'Rate limit verification' }),
    testIp: `2001:db8:58:1::${runSeed.slice(-4)}`,
  },
  {
    path: '/api/report-subscriptions',
    limit: 10,
    invalidBody: JSON.stringify({ email: 'invalid', reportId: 'missing' }),
    validBody: JSON.stringify({ email: 'test@example.com', reportId: 'digital-identity' }),
    testIp: `2001:db8:58:2::${runSeed.slice(-4)}`,
  },
]) {
  const wrongOrigin = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' },
    body: endpoint.invalidBody,
  });
  assert.equal(wrongOrigin.status, 403, `Cross-origin blocked on ${endpoint.path}`);

  const wrongType = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { Origin: baseOrigin, 'Content-Type': 'text/plain' },
    body: endpoint.invalidBody,
  });
  assert.equal(wrongType.status, 415, `Non-JSON blocked on ${endpoint.path}`);

  let lastRes;
  for (let i = 1; i <= endpoint.limit + 1; i++) {
    const res = await fetch(new URL(endpoint.path, base), {
      method: 'POST',
      headers: {
        Origin: baseOrigin,
        'Content-Type': 'application/json',
        'X-Forwarded-For': endpoint.testIp,
      },
      // Requests within the quota use an invalid payload (400 before Airtable);
      // the overflow request uses a valid payload to prove 429 blocks before Airtable.
      body: i <= endpoint.limit ? endpoint.invalidBody : endpoint.validBody,
    });
    if (i === 1 && isLocalTarget) {
      assert.equal(res.status, 400, `${endpoint.path}: first burst request should pass rate limit`);
      assert.equal(res.headers.get('x-ratelimit-remaining'), String(endpoint.limit - 1), `${endpoint.path}: remaining decremented`);
    } else if (i <= endpoint.limit) {
      assert.ok(res.status === 400 || res.status === 429, `${endpoint.path}: request ${i} returned ${res.status} (must not touch Airtable)`);
    }
    lastRes = res;
  }
  assert.equal(lastRes.status, 429, `${endpoint.path}: request ${endpoint.limit + 1} must be rate limited`);
  assert.equal(lastRes.headers.get('x-ratelimit-limit'), String(endpoint.limit), `${endpoint.path}: X-RateLimit-Limit`);
  assert.equal(lastRes.headers.get('x-ratelimit-remaining'), '0', `${endpoint.path}: X-RateLimit-Remaining`);
  assert.ok(Number(lastRes.headers.get('retry-after')) >= 1, `${endpoint.path}: Retry-After >= 1`);
  const limitedPayload = await lastRes.json();
  assert.equal(typeof limitedPayload.error, 'string', `${endpoint.path}: 429 JSON error message`);
  assert.ok(limitedPayload.error.length > 0, `${endpoint.path}: 429 JSON error non-empty`);
}

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  const consoleErrors = [];
  const cspViolations = [];
  const authRequests = [];
  await page.exposeFunction('__recordCspViolation', (detail) => cspViolations.push(detail));
  await page.addInitScript(() => {
    window.addEventListener('securitypolicyviolation', (event) => {
      window.__recordCspViolation(`${event.violatedDirective}: ${event.blockedURI || event.effectiveDirective}`);
    });
  });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.startsWith('/api/auth')) authRequests.push(request.url());
  });
  for (const path of ['/', '/library', '/suggest', '/terms', ...reports.map((s) => `/library/${s}`)]) {
    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
    assert.ok(await page.locator('main#main-content').innerText(), `Public content renders: ${path}`);
    assert.equal(await page.locator('a[href="/signin"], a[href="/feed"]').count(), 0, path);
    const a11y = await page.evaluate(() => ({
      skipLink: Boolean(document.querySelector('a.skip-link[href="#main-content"]')),
      headerInsideMain: Boolean(document.querySelector('main header')),
      footerInsideMain: Boolean(document.querySelector('main footer')),
      h1Count: document.querySelectorAll('h1').length,
    }));
    assert.equal(a11y.skipLink, true, `Skip link present: ${path}`);
    assert.equal(a11y.headerInsideMain, false, `Header outside main: ${path}`);
    assert.equal(a11y.footerInsideMain, false, `Footer outside main: ${path}`);
    assert.equal(a11y.h1Count, 1, `Single h1 present: ${path}`);
  }
  await page.goto(new URL('/library', base).href, { waitUntil: 'networkidle' });
  const shelf = page.locator('ul').filter({ has: page.locator('a[href="/library/gig-economy-feasibility"]') });
  const upcomingList = page.locator('ul[aria-label="Upcoming reports"]');
  assert.ok(await upcomingList.evaluate((upcoming, published) =>
    Boolean(published.compareDocumentPosition(upcoming) & Node.DOCUMENT_POSITION_FOLLOWING),
    await shelf.elementHandle()), 'Upcoming reports follow published reports');
  const aiLink = shelf.getByRole('link', { name: /AI Readiness Diagnostic/ });
  assert.equal(await aiLink.getAttribute('href'), '/library/ai-readiness-diagnostic');
  assert.match(await aiLink.innerText(), /^№\s*03\b/);
  assert.equal(await upcomingList.getByRole('heading', { name: 'AI Readiness Diagnostic' }).count(), 0);
  await aiLink.click();
  await page.waitForURL(new URL('/library/ai-readiness-diagnostic', base).href);
  assert.ok(await page.getByRole('heading', { level: 1, name: 'AI Readiness Diagnostic' }).isVisible());
  await page.goto(new URL('/library', base).href, { waitUntil: 'networkidle' });
  const heading = upcomingList.getByRole('heading', { name: 'Digital Identity' });
  assert.ok(await heading.isVisible(), 'Digital Identity is still upcoming');
  assert.equal(await heading.evaluate((el) => Boolean(el.closest('a'))), false, 'Upcoming title is not a link');
  const notifyButtons = upcomingList.getByRole('button', { name: 'Notify me when published' });
  assert.equal(await notifyButtons.count(), 1, 'One upcoming notification button renders');
  await notifyButtons.click();
  const dialog = page.getByRole('dialog');
  assert.match(await dialog.innerText(), /Digital Identity/);
  await dialog.getByRole('button', { name: 'Close notification signup' }).click();
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Library fits ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(new URL('/library/community-needs-assessment', base).href, { waitUntil: 'networkidle' });
  const bloom = await page.evaluate(async () => {
    const chart = document.querySelector('svg[aria-label^="Problems named"]');
    const track = chart.closest('[class*="120vh"]');
    const top = track.getBoundingClientRect().top + scrollY;
    const petal = chart.querySelector('path');
    const scale = () => new DOMMatrixReadOnly(getComputedStyle(petal).transform).a;
    const sample = () => new Promise((resolve) => {
      const values = [];
      const start = performance.now();
      const tick = (now) => {
        values.push(scale());
        if (now - start < 650) requestAnimationFrame(tick);
        else resolve(values);
      };
      requestAnimationFrame(tick);
    });
    scrollTo(0, top - 10);
    await new Promise((resolve) => setTimeout(resolve, 600));
    const closed = scale();
    // Skip the entire reveal window in one wheel-sized step.
    scrollTo(0, top + (track.offsetHeight - innerHeight) * 0.8);
    const opening = await sample();
    scrollTo(0, top - 10);
    const closing = await sample();
    return { closed, opening, closing };
  });
  assert.ok(bloom.closed < 0.05, 'Rose starts closed');
  for (const [direction, values] of Object.entries({ opening: bloom.opening, closing: bloom.closing })) {
    assert.ok(values.filter((v) => v > 0.05 && v < 0.95).length >= 3, `Rose ${direction} must pass through intermediate sizes`);
  }
  assert.ok(bloom.opening.at(-1) > 0.99, 'Rose finishes opening');
  assert.ok(bloom.closing.at(-1) < 0.05, 'Rose finishes closing');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const staticRose = await page.locator('svg[aria-label^="Problems named"]').first().evaluate((chart) => ({
    scales: [...chart.querySelectorAll('path')].map((p) => new DOMMatrixReadOnly(getComputedStyle(p).transform).a),
    labels: [...chart.querySelectorAll('g[style]')].map((g) => Number(getComputedStyle(g).opacity)),
  }));
  assert.ok(staticRose.scales.every((v) => v === 1), 'Reduced motion shows every petal fully open');
  assert.ok(staticRose.labels.every((v) => v === 1), 'Reduced motion shows every label');
  for (const [width, height] of [[320, 568], [390, 844], [430, 932]]) {
    await page.setViewportSize({ width, height });
    const spacing = await page.evaluate(() => {
      const sections = [...document.querySelectorAll('main > article > section')];
      const gaps = sections.slice(1).map((section, i) =>
        section.firstElementChild.getBoundingClientRect().top -
        sections[i].firstElementChild.getBoundingClientRect().bottom);
      const charts = [...document.querySelectorAll('svg[aria-label^="Problems named"]')];
      const secondScene = charts[1].closest('[class*="120vh"]');
      return {
        gaps,
        betweenCharts: secondScene.getBoundingClientRect().top - charts[0].getBoundingClientRect().bottom,
        afterCharts: sections[3].firstElementChild.getBoundingClientRect().top - secondScene.getBoundingClientRect().bottom,
      };
    });
    // The hero keeps its separately authored spacing; body sections stay compact.
    assert.ok(spacing.gaps.slice(1).every((gap) => gap >= 0 && gap <= 96), `Section spacing stays compact without overlap at ${width}px`);
    assert.ok(spacing.betweenCharts >= 24 && spacing.betweenCharts <= 80, `First two mobile charts stay together at ${width}px`);
    assert.ok(spacing.afterCharts >= 24 && spacing.afterCharts <= 96, `No empty scroll track after mobile charts at ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(new URL('/library?sector=Infrastructure', base).href, { waitUntil: 'networkidle' });
  assert.ok(await page.locator('a[href="/library/community-needs-assessment"]').count());
  assert.equal(await page.locator('a[href="/library/gig-economy-feasibility"]').count(), 0);
  await page.goto(new URL('/library?sector=Health', base).href, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('a[href="/library/community-needs-assessment"]').count(), 0);
  await page.getByRole('link', { name: 'Clear filters' }).click();
  await page.waitForURL(new URL('/library', base).href);
  for (const slug of reports) assert.ok(await page.locator(`a[href="/library/${slug}"]`).count());
  await page.goto(new URL('/suggest', base).href, { waitUntil: 'networkidle' });
  assert.ok(await page.locator('form[aria-label="Suggest a research topic"]').isVisible(), 'Suggest form renders under CSP');
  const loadedFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
  });
  assert.ok(loadedFonts.some((family) => /inter/i.test(family)), `Self-hosted Inter font loaded under CSP (got: ${loadedFonts.join(', ')})`);
  assert.deepEqual(cspViolations, [], 'Public pages must not trigger CSP violations');
  assert.deepEqual(consoleErrors, [], 'Public pages must not log console errors');
  assert.deepEqual(authRequests, [], 'Public navigation must not request auth');
  assert.deepEqual(errors, [], 'Public pages must not throw runtime errors');
  assert.equal((await page.context().cookies()).filter((c) => /auth|session/i.test(c.name)).length, 0);
  console.log('PASS: public routes, retired reads/writes, health, sitemap, filters, and auth-free navigation');
} finally {
  await browser.close();
}
