import assert from 'node:assert/strict';
import { chromium } from 'playwright';

// Run against a running app: node scripts/test-hero.mjs
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
});

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(process.env.TEST_URL || 'http://localhost:3000', {
    waitUntil: 'networkidle',
  });
  const hero = page.locator('section').filter({ has: page.locator('canvas') }).first();
  const words = hero.locator(':scope > div').filter({ hasNot: page.locator('div') });
  const positions = () => words.evaluateAll((els) => els.map((el) => el.style.transform));
  const checkMotion = async (moving, label) => {
    const before = await positions();
    assert.ok(before.length > 0, 'Hero words must exist');
    await page.waitForTimeout(350);
    const after = await positions();
    if (moving) assert.notDeepEqual(after, before, label);
    else assert.deepEqual(after, before, label);
  };

  assert.equal(await page.locator('.grain-overlay-motion').count(), 0);
  await checkMotion(true, 'Visible hero animates');
  await page.evaluate(() => window.scrollTo(0, window.innerHeight + 50));
  await page.waitForTimeout(200);
  assert.equal(await hero.evaluate((el) => el.style.opacity), '0');
  await checkMotion(false, 'Fully faded hero stops before leaving the viewport');
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(200);
  await checkMotion(false, 'Off-screen hero stays paused');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await checkMotion(true, 'Returning to the hero resumes animation');

  // Exercise the visibility handler without relying on headless tab scheduling.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await checkMotion(false, 'Hidden document pauses the hero');
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await checkMotion(true, 'Visible document resumes the hero');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(200);
  await checkMotion(false, 'Reduced motion stops drifting');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  await checkMotion(false, 'Reduced motion stays static after resize');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await checkMotion(true, 'Turning reduced motion off resumes animation');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  await checkMotion(false, 'Initial reduced-motion load is static');
  assert.equal(await hero.getByRole('link', { name: 'Browse the library' }).isVisible(), true);
  assert.deepEqual(errors, [], 'No runtime errors');
  console.log('Hero motion, pause/resume, reduced motion, resize, and grain removal checks passed.');
} finally {
  await browser.close();
}
