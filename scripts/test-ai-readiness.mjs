import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_URL || 'http://localhost:3000';
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });

try {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const response = await page.goto(new URL('/library/ai-readiness-diagnostic', base).href);
  assert.equal(response.status(), 200);
  const chapter = page.locator('#introduction');
  assert.equal(await chapter.count(), 1, 'Chapter 1 reads without JavaScript');
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('nav[aria-label="Report chapters"], #sources').count(), 0);
  assert.equal(await page.locator('article a[href^="#"]').count(), 0, 'No report jump links');
  assert.equal(await page.getByRole('link', { name: 'Back to the Library' }).getAttribute('href'), '/library');
  assert.equal(await chapter.getByRole('table').count(), 0, 'The full benchmark matrix no longer interrupts the introduction');

  const example = chapter.getByRole('complementary', { name: 'Teacher chatbot study in Sierra Leone' });
  const exampleText = await example.innerText();
  assert.match(exampleText, /98%\s+less.*Estimated cost.*compared with loading one web page/s);
  assert.match(exampleText, /2025.*does not measure learning gains/s);
  const foundations = chapter.getByRole('region', { name: /Four foundations\.\s*Shared responsibility\./ });
  assert.equal(await foundations.count(), 1);
  assert.deepEqual(await foundations.locator('dt').allTextContents(), ['Context', 'Connectivity', 'Compute', 'Competency']);
  assert.match(await foundations.innerText(), /Responsible AI underpins all four/);

  // Independent source values: ITU, 2024, as reported in the diagnostic.
  const chart = chapter.getByRole('figure', { name: /4G population coverage/ });
  assert.match(await chart.innerText(), /≈82%.*25\.1%/s);
  assert.match(await chart.innerText(), /Separate indicators, not a tracked group/);
  const diagrams = chart.locator('svg');
  for (const [index, expected] of [82, 25.1].entries()) {
    const percent = await diagrams.nth(index).locator('g').evaluateAll((squares) => squares.reduce((total, square) => {
      const [whole, filled] = square.querySelectorAll('rect');
      return total + Number(filled.getAttribute('width')) / Number(whole.getAttribute('width'));
    }, 0));
    assert.ok(Math.abs(percent - expected) < 0.0001, `Population diagram ${index + 1} encodes ${expected}%, including partial squares`);
  }

  const pathways = page.locator('#pathways');
  for (const [name, cost] of [['Adopt', 'Low'], ['Adapt', 'Medium'], ['Advance', 'Very high']]) {
    const pathway = pathways.getByRole('region', { name, exact: true });
    assert.equal(await pathway.isVisible(), true, `${name} is readable without JavaScript or a selection`);
    assert.equal(await pathway.locator('dt', { hasText: 'Relative cost' }).locator('+ dd').innerText(), cost);
  }
  assert.match(await pathways.getByRole('region', { name: 'Adapt', exact: true }).innerText(), /develop narrow, task-specific AI systems/);
  assert.match(await pathways.getByRole('region', { name: 'Advance', exact: true }).innerText(), /lower-priority pathway/);
  assert.equal(await pathways.getByRole('figure', { name: /One illustrative task/ }).count(), 1);
  const reportText = await page.locator('article').innerText();
  assert.doesNotMatch(reportText, /\bchapter\s+\d|\bp{1,2}\.\s+\d|\btable\s+\d+\.\d+|\bsource:/i);
  assert.match(reportText, /Research by the World Bank/);
  assert.equal((reportText.match(/98%/g) ?? []).length, 1, 'Teacher study appears once');

  const contextSection = page.getByRole('region', { name: 'Context: data that reflects real lives' });
  assert.deepEqual(await contextSection.getByRole('radio').all().then((years) => Promise.all(years.map((year) => year.getAttribute('aria-label')))), [
    '2016: 46', '2017: 49', '2018: 54', '2019: 53', '2020: 52', '2021: 59', '2022: 60', '2023: 61', '2024: 60',
  ]);
  const connectivity = page.getByRole('region', { name: 'Connectivity: what it takes to get online' });
  const peers = connectivity.getByRole('figure', { name: 'Who uses the internet?' });
  assert.deepEqual(await peers.locator('li').allTextContents(), [
    'Sierra Leone25.1%', 'Benin34.0%', 'Ghana72.2%', 'Western and Central Africa41.4%', 'High-income countries91.7%',
  ]);
  const plans = connectivity.getByRole('figure', { name: 'The same plan costs more on a lower income' });
  for (const [group, expected] of [
    ['Average income', 'Average income1 GB: 1.43%5 GB: 5.38%'],
    ['Bottom 40%', 'Bottom 40%1 GB: 3.06%5 GB: 11.47%'],
    ['Bottom 20%', 'Bottom 20%1 GB: 3.80%5 GB: 14.23%'],
    ['Bottom 10%', 'Bottom 10%1 GB: 4.41%5 GB: 16.53%'],
  ]) {
    assert.equal(await plans.getByRole('group', { name: group }).textContent(), expected);
  }
  assert.match(await plans.innerText(), /income groups overlap/i);
  const caseStudy = page.getByRole('region', { name: 'A second opinion for health workers in Kano' });
  assert.match(await caseStudy.innerText(), /too many lab tests.*did not eliminate inappropriate suggestions.*did not establish better patient outcomes/s);
  const roadmap = page.getByRole('region', { name: 'What Sierra Leone can do next' });
  assert.deepEqual(await roadmap.getByRole('heading', { level: 4 }).allTextContents(), ['Governance', 'Data', 'Infrastructure', 'Skills']);
  const dependencies = roadmap.getByRole('table', { name: 'What has to come first?' });
  assert.equal(await dependencies.locator('tbody tr').count(), 10, 'Each source dependency cluster appears once');
  assert.match(await dependencies.getByRole('row', { name: /Map compute supply and demand/ }).innerText(), /vouchers.*demonstrated demand.*lock-in/s);

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Page fits ${width}px`);
  }
  await page.setViewportSize({ width: 640, height: 900 });
  await page.evaluate(() => { document.body.style.zoom = '2'; });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Chapter reflows at 200% zoom');
  await page.evaluate(() => { document.body.style.zoom = ''; });
  await page.locator('a[href="#introduction"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await chapter.evaluate((el) => document.activeElement === el), true, 'Skip link moves focus to the report');
  const livePage = await browser.newPage();
  const errors = [];
  livePage.on('pageerror', (error) => errors.push(error.message));
  await livePage.goto(new URL('/library/ai-readiness-diagnostic', base).href);
  const selectedYear = livePage.getByRole('radio', { name: '2024: 60' });
  await livePage.locator('input[name="spi-year"]:enabled').first().waitFor();
  await selectedYear.focus();
  await livePage.keyboard.press('ArrowLeft');
  assert.ok(await livePage.getByRole('radio', { name: '2023: 61' }).isChecked());
  await livePage.getByRole('status').filter({ hasText: /2023.*61/ }).waitFor();
  const chartControls = livePage.getByRole('group', { name: 'Highlight a data plan' });
  await chartControls.getByRole('radio', { name: '1 GB' }).check();
  assert.ok(await chartControls.getByRole('radio', { name: '1 GB' }).isChecked());
  const livePlans = livePage.getByRole('figure', { name: 'The same plan costs more on a lower income' });
  assert.ok(await livePlans.getByText('16.53%').isVisible(), 'Highlighting a series leaves the other comparison visible');
  await livePlans.locator('[data-entered="true"]').waitFor();
  const firstBar = livePlans.locator('[data-plan="one"] [style]').first();
  assert.notEqual(await firstBar.evaluate((el) => getComputedStyle(el).animationName), 'none', 'Affordability bars animate once they enter view');
  await livePage.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await firstBar.evaluate((el) => getComputedStyle(el).animationName), 'none');
  assert.deepEqual(errors, [], 'Report hydrates without browser errors');
  console.log('AI Readiness passed: source values, case study, dependencies, keyboard controls, no-JavaScript reading, responsive fit, zoom, and skip navigation.');
} finally {
  await browser.close();
}
