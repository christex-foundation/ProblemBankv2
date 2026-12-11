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
assert.deepEqual(paths, ['/', '/library', '/library/upcoming', ...reports.map((s) => `/library/${s}`), '/terms'].sort());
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
  await page.goto(new URL('/library', base).href, { waitUntil: 'networkidle' });
  await page.getByRole('link', { name: 'View upcoming reports' }).click();
  await page.waitForURL(new URL('/library/upcoming', base).href);
  const firstReport = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'AI Readiness Report' }) });
  assert.equal(await page.getByRole('article').count(), 1, 'Only the confirmed project is listed');
  assert.ok(await firstReport.getByText('In review', { exact: true }).isVisible());
  assert.equal(await page.getByText('Illustrative preview.', { exact: true }).count(), 0);
  const trigger = firstReport.getByRole('button', { name: 'Notify me when published' });
  const dialog = page.getByRole('dialog', { name: 'Notify me when published' });
  const email = dialog.getByLabel('Email address');
  assert.equal(await dialog.count(), 0, 'Signup starts closed');
  const submissions = [];
  const trackSubmission = (request) => {
    if (request.method() === 'POST' || request.url().includes('airtable.com')) submissions.push(request.url());
  };
  let acceptSignup = false;
  await page.route('**/api/report-subscriptions', async (route) => {
    assert.deepEqual(route.request().postDataJSON(), {
      email: 'reader@example.com', reportId: 'ai-readiness', website: '',
    });
    await route.fulfill({
      status: acceptSignup ? 200 : 503,
      contentType: 'application/json',
      body: JSON.stringify(acceptSignup ? { ok: true } : { error: 'Signup storage is unavailable. Please try again later.' }),
    });
  });
  page.on('request', trackSubmission);
  await trigger.focus();
  await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
  const reportPosition = await firstReport.boundingBox();
  await page.keyboard.press('Enter');
  await email.waitFor({ state: 'visible' });
  assert.equal(await email.evaluate((input) => document.activeElement === input), true, 'Modal focuses email');
  assert.deepEqual(await firstReport.boundingBox(), reportPosition, 'Opening signup does not shift reports');
  await dialog.getByRole('button', { name: 'Close notification signup', exact: true }).focus();
  await page.keyboard.press('Tab');
  assert.equal(await email.evaluate((input) => document.activeElement === input), true, 'Modal traps focus');
  await email.fill('invalid-email');
  await dialog.getByRole('button', { name: 'Notify me', exact: true }).click();
  assert.equal(await email.evaluate((input) => input.validity.valid), false);
  assert.equal(await dialog.getByRole('status').innerText(), '');
  assert.equal(submissions.length, 0, 'Invalid email never submits');
  await email.fill('reader@example.com');
  await dialog.getByRole('button', { name: 'Notify me', exact: true }).click();
  await dialog.getByRole('status').getByText('Signup storage is unavailable.', { exact: false }).waitFor();
  assert.equal(await email.inputValue(), 'reader@example.com', 'Failure preserves email');
  acceptSignup = true;
  await dialog.getByRole('button', { name: 'Notify me', exact: true }).click();
  await dialog.getByRole('status').getByText('You’re on the list', { exact: false }).waitFor();
  assert.match(await dialog.getByRole('status').innerText(), /AI Readiness Report/);
  assert.equal(await dialog.getByRole('button', { name: 'Subscribed', exact: true }).isDisabled(), true, 'Success prevents repeat submissions');
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(), 0, 'Escape closes signup');
  assert.equal(await trigger.evaluate((button) => document.activeElement === button), true, 'Focus returns to trigger');
  await trigger.click();
  assert.ok(await dialog.getByText('AI Readiness Report', { exact: true }).isVisible(), 'Signup identifies selected report');
  assert.equal(await dialog.getByRole('button', { name: 'Subscribed', exact: true }).isDisabled(), true, 'Reopening does not allow duplicate signup');
  assert.equal(await dialog.getByLabel('Email address').inputValue(), '', 'Email is not kept after closing');
  await dialog.getByRole('button', { name: 'Close notification signup', exact: true }).click();
  assert.equal(await dialog.count(), 0, 'Close button dismisses signup');
  assert.equal(submissions.length, 2, 'One rejected and one accepted signup');
  assert.ok(submissions.every((url) => new URL(url).pathname === '/api/report-subscriptions'), 'Browser never calls Airtable directly');
  page.off('request', trackSubmission);
  await page.unroute('**/api/report-subscriptions');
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
  assert.deepEqual(authRequests, [], 'Public navigation must not request auth');
  assert.deepEqual(errors, [], 'Public pages must not throw runtime errors');
  assert.equal((await page.context().cookies()).filter((c) => /auth|session/i.test(c.name)).length, 0);
  console.log('PASS: public routes, retired reads/writes, health, sitemap, filters, and auth-free navigation');
} finally {
  await browser.close();
}
