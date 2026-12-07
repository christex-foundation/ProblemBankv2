import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_URL || 'http://localhost:3000';
const reports = ['community-needs-assessment', 'gig-economy-feasibility'];
for (const path of ['/', '/library', '/terms', ...reports.map((s) => `/library/${s}`)]) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
}

const health = await fetch(new URL('/api/health', base));
assert.equal(health.status, 200);
const body = await health.json();
assert.equal(body.ok, true);
assert.deepEqual(body.checks, {});
assert.ok(Number.isFinite(Date.parse(body.timestamp)));

for (const path of ['/signin', '/signup', '/reset', '/reset/confirm', '/feed', '/feed/submit', '/feed/retired', '/builders/retired', '/library/missing-report']) {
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
assert.deepEqual(paths, ['/', '/library', ...reports.map((s) => `/library/${s}`), '/terms'].sort());
const robots = await (await fetch(new URL('/robots.txt', base))).text();
assert.match(robots, /Disallow: \/api\//);
assert.match(robots, /Sitemap: https?:\/\/.*\/sitemap.xml/);

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  const authRequests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.startsWith('/api/auth')) authRequests.push(request.url());
  });
  for (const path of ['/', '/library', '/terms', ...reports.map((s) => `/library/${s}`)]) {
    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
    assert.ok(await page.locator('main').innerText(), `Public content renders: ${path}`);
    assert.equal(await page.locator('a[href="/signin"], a[href="/feed"]').count(), 0, path);
  }
  await page.goto(new URL('/library?sector=Infrastructure', base).href, { waitUntil: 'networkidle' });
  assert.ok(await page.locator('a[href="/library/community-needs-assessment"]').count());
  assert.equal(await page.locator('a[href="/library/gig-economy-feasibility"]').count(), 0);
  await page.goto(new URL('/library?sector=Health', base).href, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('a[href="/library/community-needs-assessment"]').count(), 0);
  await page.getByRole('link', { name: 'Clear filters' }).click();
  await page.waitForURL(new URL('/library', base).href);
  for (const slug of reports) assert.ok(await page.locator(`a[href="/library/${slug}"]`).count());
  assert.deepEqual(authRequests, [], 'Public navigation must not request auth');
  assert.deepEqual(errors, [], 'Public pages must not throw runtime errors');
  assert.equal((await page.context().cookies()).filter((c) => /auth|session/i.test(c.name)).length, 0);
  console.log('PASS: public routes, retired reads/writes, health, sitemap, filters, and auth-free navigation');
} finally {
  await browser.close();
}
