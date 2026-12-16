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
  const reportText = await page.locator('article').filter({ has: chapter }).innerText();
  assert.doesNotMatch(await chapter.innerText(), /\bchapter\s+\d|\bp{1,2}\.\s+\d|\btable\s+\d+\.\d+|\bsource:/i);
  assert.match(reportText, /Research by the World Bank/);
  assert.equal((reportText.match(/98%/g) ?? []).length, 1, 'Teacher study appears once');

  const explorer = page.getByRole('figure', { name: 'From recordings to a voice tool' });
  const representation = explorer.getByRole('radio', { name: 'Representation' });
  assert.ok(await representation.isChecked());
  assert.ok(await explorer.getByText(/Whose speech would the tool/).isVisible());
  await representation.focus();
  await page.keyboard.press('ArrowRight');
  assert.ok(await explorer.getByRole('radio', { name: 'Transcription' }).isChecked());
  assert.ok(await explorer.getByText(/How will the team handle different spellings/).isVisible());
  assert.equal(await explorer.getByText(/Whose speech would the tool/).isVisible(), false);
  await explorer.getByRole('radio', { name: 'Permission' }).check();
  assert.ok(await explorer.getByText(/Does the license allow/).isVisible());
  assert.equal(await explorer.getByText(/How will the team handle different spellings/).isVisible(), false);
  for (const finding of [/different regions and age groups/, /Krio spellings vary/, /paying contributors fairly/]) {
    assert.ok(await explorer.getByText(finding).isVisible(), 'Findings stay readable with JavaScript off');
  }
  const connectivity = page.getByRole('region', { name: 'Connectivity: what it takes to get online' });
  const scene = connectivity.getByRole('figure', { name: 'Follow the signal.' });
  assert.equal(await scene.getByRole('listitem').count(), 3);
  assert.match(await scene.innerText(), /Illustrative scene, not a deployed pilot/);
  const gap = connectivity.getByRole('figure', { name: 'Most offline adults already live in range' });
  assert.match(await gap.textContent(), /live in range.*3\.29 million adults.*live outside network coverage.*210,000 adults/is);
  assert.match(await gap.innerText(), /different population base and coverage measure/);
  const benchmarks = connectivity.getByRole('figure', { name: 'How Sierra Leone compares' });
  for (const [place, internet, visits] of [
    ['Sierra Leone', '25.1%', '0.01'], ['Benin', '34.0%', '0.32'], ['Ghana', '72.2%', '0.27'],
    ['Western and Central Africa', '41.4%', '0.30'], ['High-income countries', '91.7%', '2.58'],
  ]) {
    const row = benchmarks.getByRole('listitem').filter({ hasText: place });
    assert.equal(await row.textContent(), `${place}Internet use: ${internet}Generative AI website visits per internet user: ${visits}`);
  }
  const plans = connectivity.getByRole('figure', { name: 'The same data bundle takes a bigger bite' });
  for (const [group, one, five] of [
    ['Average income', '1.43%', '5.38%'],
    ['Bottom 40%', '3.06%', '11.47%'],
    ['Bottom 20%', '3.80%', '14.23%'],
    ['Bottom 10%', '4.41%', '16.53%'],
  ]) {
    const row = plans.getByRole('listitem').filter({ hasText: group });
    assert.equal(await row.textContent(), `${group}1 GB: ${one}5 GB: ${five}`);
  }
  assert.match(await connectivity.innerText(), /income groups overlap/i);
  const roadmap = page.getByRole('region', { name: 'What Sierra Leone can do next' });
  assert.deepEqual(await roadmap.getByRole('heading', { level: 4 }).allTextContents(), ['Governance', 'Data', 'Infrastructure', 'Skills']);
  const dependencies = roadmap.getByRole('table', { name: 'What has to come first?' });
  assert.equal(await dependencies.locator('tbody tr').count(), 10, 'Each source dependency cluster appears once');
  assert.match(await dependencies.getByRole('row', { name: /Map compute supply and demand/ }).innerText(), /vouchers.*demonstrated demand.*lock-in/s);

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Page fits ${width}px`);
    assert.ok(await page.locator('#context').evaluate((el) => el.scrollWidth <= el.clientWidth + 1), `Explorer fits ${width}px`);
    assert.ok(await connectivity.evaluate((el) => el.scrollWidth <= el.clientWidth + 1), `Connectivity fits ${width}px`);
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
  assert.deepEqual(errors, [], 'Report hydrates without browser errors');
  console.log('AI Readiness passed: source values, dependencies, keyboard controls, no-JavaScript reading, responsive fit, zoom, and skip navigation.');
} finally {
  await browser.close();
}
