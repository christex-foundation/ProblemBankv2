import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const base = process.env.TEST_URL || 'http://localhost:3000';
const rootDir = process.cwd();
const skillDir = resolve(rootDir, 'skills/problem-bank');
const cliPath = resolve(skillDir, 'scripts/problem-bank.mjs');

async function runCli(args, envOverrides = {}) {
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, [cliPath, ...args], {
      env: { ...process.env, PROBLEM_BANK_BASE_URL: base, ...envOverrides },
      timeout: 15_000,
    });
    return { code: 0, stdout, stderr };
  } catch (err) {
    return {
      code: typeof err.code === 'number' ? err.code : 1,
      stdout: err.stdout || '',
      stderr: err.stderr || '',
    };
  }
}

// 1. Validate Agent Skills spec layout & SKILL.md frontmatter.
const skillMdPath = resolve(skillDir, 'SKILL.md');
assert.ok(existsSync(skillMdPath), 'skills/problem-bank/SKILL.md exists');
assert.ok(existsSync(cliPath), 'skills/problem-bank/scripts/problem-bank.mjs exists');
assert.ok(existsSync(resolve(skillDir, 'references/api-reference.md')), 'api-reference.md exists');
assert.ok(existsSync(resolve(skillDir, 'references/prompts.md')), 'prompts.md exists');

const skillMd = readFileSync(skillMdPath, 'utf8');
const fmMatch = skillMd.match(/^---\n([\s\S]*?)\n---\n/);
assert.ok(fmMatch, 'SKILL.md starts with YAML frontmatter');
const fm = fmMatch[1];
const nameMatch = fm.match(/^name:\s*([a-z0-9-]+)\s*$/m);
assert.ok(nameMatch, 'SKILL.md frontmatter has valid lowercase hyphenated name');
assert.equal(nameMatch[1], 'problem-bank', 'SKILL.md name matches folder name');
assert.ok(nameMatch[1].length <= 64, 'SKILL.md name <= 64 chars');
assert.match(fm, /^description:/m, 'SKILL.md frontmatter has description');

// 2. GET /api/library catalog, filters, search, CORS, and error handling.
const catalogRes = await fetch(new URL('/api/library', base));
assert.equal(catalogRes.status, 200, 'GET /api/library status');
assert.equal(catalogRes.headers.get('access-control-allow-origin'), '*', 'GET /api/library CORS');
const catalog = await catalogRes.json();
assert.equal(catalog.count, 3, 'Published entry count');
assert.equal(catalog.upcomingCount, 1, 'Upcoming report count');
assert.deepEqual(
  catalog.entries.map((e) => e.slug).sort(),
  ['community-needs-assessment', 'digital-identity', 'gig-economy-feasibility'],
);
assert.deepEqual(
  catalog.upcoming.map((u) => u.id).sort(),
  ['ai-readiness-diagnostic'],
);
for (const entry of catalog.entries) {
  assert.ok(entry.title && entry.summary && entry.sector && entry.urgency && entry.origin);
  assert.ok(entry.url.endsWith(`/library/${entry.slug}`), `Canonical URL for ${entry.slug}`);
  assert.ok(entry.apiUrl.endsWith(`/api/library/${entry.slug}`), `API URL for ${entry.slug}`);
  assert.equal(entry.hasStructuredReport, true, `Structured report flag for ${entry.slug}`);
  assert.ok(Array.isArray(entry.headline) && entry.headline.length > 0, `Headline stats for ${entry.slug}`);
}

const economyRes = await fetch(new URL('/api/library?sector=economy', base));
assert.equal(economyRes.status, 200);
const economy = await economyRes.json();
assert.deepEqual(economy.entries.map((e) => e.slug), ['gig-economy-feasibility']);
assert.equal(economy.upcoming.length, 0);

const criticalRes = await fetch(new URL('/api/library?urgency=critical', base));
assert.equal(criticalRes.status, 200);
const critical = await criticalRes.json();
assert.deepEqual(critical.entries.map((e) => e.slug).sort(), ['community-needs-assessment', 'digital-identity']);
assert.equal(critical.upcoming.length, 1);

const searchKroobay = await (await fetch(new URL('/api/library?q=Kroobay', base))).json();
assert.deepEqual(searchKroobay.entries.map((e) => e.slug), ['community-needs-assessment']);

const searchNassit = await (await fetch(new URL('/api/library?q=NASSIT', base))).json();
assert.deepEqual(searchNassit.entries.map((e) => e.slug).sort(), ['digital-identity', 'gig-economy-feasibility']);

const searchEmpty = await (await fetch(new URL('/api/library?q=zzz-no-such-match-xyz', base))).json();
assert.equal(searchEmpty.count, 0);
assert.equal(searchEmpty.upcomingCount, 0);

const invalidSectorRes = await fetch(new URL('/api/library?sector=NotASector', base));
assert.equal(invalidSectorRes.status, 400);
const invalidSector = await invalidSectorRes.json();
assert.ok(Array.isArray(invalidSector.availableSectors));

const invalidUrgencyRes = await fetch(new URL('/api/library?urgency=urgent', base));
assert.equal(invalidUrgencyRes.status, 400);
const invalidUrgency = await invalidUrgencyRes.json();
assert.ok(Array.isArray(invalidUrgency.availableUrgencies));

const longQueryRes = await fetch(new URL(`/api/library?q=${'a'.repeat(201)}`, base));
assert.equal(longQueryRes.status, 400);

const optionsRes = await fetch(new URL('/api/library', base), { method: 'OPTIONS' });
assert.equal(optionsRes.status, 204);
assert.equal(optionsRes.headers.get('access-control-allow-origin'), '*');

// 3. GET /api/library/[slug] full structured payloads, 404 hints, and zero raw TSV leakage.
const gigRes = await fetch(new URL('/api/library/gig-economy-feasibility', base));
assert.equal(gigRes.status, 200);
assert.equal(gigRes.headers.get('access-control-allow-origin'), '*');
const gig = await gigRes.json();
assert.equal(gig.entry.slug, 'gig-economy-feasibility');
assert.match(gig.citation.organization, /Ministry of Communication, Technology & Innovation/);
assert.equal(gig.report.annexI.length, 16, 'Annex I preserves all 16 countries');
assert.equal(gig.report.annexI[14].rank, 15, 'Sierra Leone verbatim Annex I rank 15');
assert.equal(gig.report.annexI[14].country, 'Sierra Leone');
assert.equal(gig.report.annexI[14].costUsd, 0.71);
assert.equal('arcPct' in gig.report.headline[0], false, 'UI presentation tokens stripped');

const cnaRes = await fetch(new URL('/api/library/community-needs-assessment', base));
assert.equal(cnaRes.status, 200);
const cna = await cnaRes.json();
assert.equal(cna.entry.slug, 'community-needs-assessment');
assert.equal(cna.report.base, 609);
assert.equal(typeof cna.report.leaderConversations.entries[0].summary, 'string', 'Marked prose flattened to string');
const cnaJsonText = JSON.stringify(cna);
assert.doesNotMatch(cnaJsonText, /bg-accent/, 'No Tailwind UI classes in API payload');
assert.doesNotMatch(cnaJsonText, /Enumerator Name|Respondent Age/, 'No raw responses.tsv leakage');

const id4dRes = await fetch(new URL('/api/library/digital-identity', base));
assert.equal(id4dRes.status, 200);
assert.equal(id4dRes.headers.get('access-control-allow-origin'), '*');
const id4d = await id4dRes.json();
assert.equal(id4d.entry.slug, 'digital-identity');
assert.equal(id4d.report.headline.length, 4, 'ID4D cover strip has four headline figures');
assert.equal(id4d.report.roadmap.goals.length, 4, 'ID4D roadmap preserves all 4 strategic goals');
assert.equal(id4d.report.roadmap.recommendations.length, 41, 'ID4D roadmap preserves all 41 recommendations');
assert.equal('arcPct' in id4d.report.headline[0], false, 'UI presentation tokens stripped');
const id4dJsonText = JSON.stringify(id4d);
assert.doesNotMatch(id4dJsonText, /bg-accent|text-accent|md:grid-cols/, 'No Tailwind UI classes in API payload');

const missingRes = await fetch(new URL('/api/library/nonexistent-slug', base));
assert.equal(missingRes.status, 404);
const missing = await missingRes.json();
assert.ok(missing.availableSlugs.includes('gig-economy-feasibility'));
assert.ok(missing.availableSlugs.includes('community-needs-assessment'));
assert.ok(missing.availableSlugs.includes('digital-identity'));
assert.equal(missing.upcomingMatch, undefined);

const upcomingSlugRes = await fetch(new URL('/api/library/ai-readiness-diagnostic', base));
assert.equal(upcomingSlugRes.status, 404);
const upcomingSlug = await upcomingSlugRes.json();
assert.equal(upcomingSlug.upcomingMatch?.id, 'ai-readiness-diagnostic');
assert.equal(upcomingSlug.upcomingMatch?.title, 'AI Readiness Diagnostic');

// Retired sub-path under /api/library/ still returns 404.
assert.equal((await fetch(new URL('/api/library/retired/build-registry', base))).status, 404);

// 4. GET /llms.txt and /llms-full.txt plain-Markdown endpoints.
const llmsRes = await fetch(new URL('/llms.txt', base));
assert.equal(llmsRes.status, 200);
assert.match(llmsRes.headers.get('content-type') || '', /^text\/plain\b/i);
assert.equal(llmsRes.headers.get('access-control-allow-origin'), '*');
const llmsTxt = await llmsRes.text();
assert.match(llmsTxt, /\/api\/library/);
assert.match(llmsTxt, /\/llms-full\.txt/);
assert.match(llmsTxt, /gig-economy-feasibility/);
assert.match(llmsTxt, /community-needs-assessment/);
assert.match(llmsTxt, /ai-readiness-diagnostic/);
assert.match(llmsTxt, /digital-identity/);

const llmsFullRes = await fetch(new URL('/llms-full.txt', base));
assert.equal(llmsFullRes.status, 200);
assert.match(llmsFullRes.headers.get('content-type') || '', /^text\/plain\b/i);
const llmsFull = await llmsFullRes.text();
assert.match(llmsFull, /Community Survey 2026/);
assert.match(llmsFull, /Gig Economy Feasibility Report/);
assert.match(llmsFull, /Sierra Leone ID4D Diagnostic/);
assert.match(llmsFull, /527,061/);
assert.match(llmsFull, /Kroobay/);
assert.match(llmsFull, /\$0\.71/);
assert.match(llmsFull, /AI Readiness Diagnostic/);
assert.doesNotMatch(llmsFull, /Enumerator Name|Respondent Age/, 'No raw responses.tsv leakage in llms-full.txt');

// 5. Write endpoints: allow non-browser JSON (absent Origin) while blocking cross-site browser CSRF.
const runSeed = Date.now().toString(16).slice(-4);
for (const [idx, endpoint] of [
  { path: '/api/suggestions', invalidBody: JSON.stringify({ topic: '' }) },
  { path: '/api/report-subscriptions', invalidBody: JSON.stringify({ email: 'bad', reportId: 'missing' }) },
].entries()) {
  const evilOrigin = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' },
    body: endpoint.invalidBody,
  });
  assert.equal(evilOrigin.status, 403, `Mismatched Origin blocked on ${endpoint.path}`);
  assert.equal(evilOrigin.headers.get('access-control-allow-origin'), null, `No CORS allow-origin on ${endpoint.path}`);

  const nullOrigin = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { Origin: 'null', 'Content-Type': 'application/json' },
    body: endpoint.invalidBody,
  });
  assert.equal(nullOrigin.status, 403, `Null Origin blocked on ${endpoint.path}`);

  const crossSiteHeader = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { 'Sec-Fetch-Site': 'cross-site', 'Content-Type': 'application/json' },
    body: endpoint.invalidBody,
  });
  assert.equal(crossSiteHeader.status, 403, `Sec-Fetch-Site cross-site blocked on ${endpoint.path}`);

  const wrongTypeNoOrigin = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: endpoint.invalidBody,
  });
  assert.equal(wrongTypeNoOrigin.status, 415, `Non-JSON without Origin returns 415 on ${endpoint.path}`);

  // Non-browser JSON POST without Origin passes origin + content-type checks and hits field validation (400 before Airtable).
  const agentJson = await fetch(new URL(endpoint.path, base), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Forwarded-For': `2001:db8:54:${idx + 1}::${runSeed}`,
    },
    body: endpoint.invalidBody,
  });
  assert.equal(agentJson.status, 400, `Agent JSON POST without Origin reaches validation (400) on ${endpoint.path}`);
  assert.equal(agentJson.headers.get('access-control-allow-origin'), null, `No CORS allow-origin on ${endpoint.path}`);
}

// 6. CLI helper smoke tests (read, filter, unknown slug, dry-run writes, offline error handling).
const helpOut = await runCli(['--help']);
assert.equal(helpOut.code, 0, 'CLI --help exits 0');
assert.match(helpOut.stdout, /Problem Bank CLI/);

const listOut = await runCli(['list', '--json']);
assert.equal(listOut.code, 0, `CLI list exits 0: ${listOut.stderr}`);
const listJson = JSON.parse(listOut.stdout);
assert.equal(listJson.count, 3);

const searchOut = await runCli(['search', 'Kroobay', '--json']);
assert.equal(searchOut.code, 0, `CLI search exits 0: ${searchOut.stderr}`);
assert.deepEqual(JSON.parse(searchOut.stdout).entries.map((e) => e.slug), ['community-needs-assessment']);

const upcomingOut = await runCli(['upcoming', '--json']);
assert.equal(upcomingOut.code, 0);
assert.equal(JSON.parse(upcomingOut.stdout).upcoming.length, 1);

const getOut = await runCli(['get', 'gig-economy-feasibility', '--json']);
assert.equal(getOut.code, 0, `CLI get exits 0: ${getOut.stderr}`);
assert.equal(JSON.parse(getOut.stdout).entry.slug, 'gig-economy-feasibility');

const id4dGetOut = await runCli(['get', 'digital-identity', '--json']);
assert.equal(id4dGetOut.code, 0, `CLI get digital-identity exits 0: ${id4dGetOut.stderr}`);
assert.equal(JSON.parse(id4dGetOut.stdout).entry.slug, 'digital-identity');

const unknownOut = await runCli(['get', 'does-not-exist']);
assert.equal(unknownOut.code, 1, 'CLI unknown slug exits 1');
assert.match(unknownOut.stderr, /No published library entry found/);
assert.match(unknownOut.stderr, /gig-economy-feasibility/);
assert.doesNotMatch(unknownOut.stderr, /at async|Error: Error:/, 'No raw stack trace');

const upcomingGetOut = await runCli(['get', 'ai-readiness-diagnostic']);
assert.equal(upcomingGetOut.code, 1, 'CLI upcoming slug exits 1 with helpful hint');
assert.match(upcomingGetOut.stderr, /upcoming report/i);
assert.match(upcomingGetOut.stderr, /AI Readiness Diagnostic/);

const healthOut = await runCli(['health', '--json']);
assert.equal(healthOut.code, 0);
assert.equal(JSON.parse(healthOut.stdout).ok, true);

const llmsCliOut = await runCli(['llms']);
assert.equal(llmsCliOut.code, 0);
assert.match(llmsCliOut.stdout, /# Problem Bank/);

const digestCliOut = await runCli(['digest']);
assert.equal(digestCliOut.code, 0);
assert.match(digestCliOut.stdout, /Problem Bank — Full Research Digest/);

// Write dry-run previews must NOT touch Airtable and must succeed with dryRun: true.
const suggestDry = await runCli(['suggest', '--topic', 'Coastal cold-chain storage', '--elaboration', 'Test preview', '--json']);
assert.equal(suggestDry.code, 0, `CLI suggest dry-run exits 0: ${suggestDry.stderr}`);
const suggestDryJson = JSON.parse(suggestDry.stdout);
assert.equal(suggestDryJson.dryRun, true);
assert.equal(suggestDryJson.payload.topic, 'Coastal cold-chain storage');

const subscribeDry = await runCli(['subscribe', '--report-id', 'ai-readiness-diagnostic', '--email', 'reader@example.com', '--json']);
assert.equal(subscribeDry.code, 0, `CLI subscribe dry-run exits 0: ${subscribeDry.stderr}`);
const subscribeDryJson = JSON.parse(subscribeDry.stdout);
assert.equal(subscribeDryJson.dryRun, true);
assert.equal(subscribeDryJson.reportTitle, 'AI Readiness Diagnostic');

const subscribeBadId = await runCli(['subscribe', '--report-id', 'not-upcoming', '--email', 'reader@example.com']);
assert.equal(subscribeBadId.code, 1);
assert.match(subscribeBadId.stderr, /Unknown upcoming reportId/);
assert.match(subscribeBadId.stderr, /ai-readiness-diagnostic/);

// Offline case returns a plain human-readable message rather than a stack trace.
const offlineOut = await runCli(['list'], { PROBLEM_BANK_BASE_URL: 'http://127.0.0.1:1' });
assert.equal(offlineOut.code, 1, 'CLI offline exits 1');
assert.match(offlineOut.stderr, /Could not reach Problem Bank/);
assert.doesNotMatch(offlineOut.stderr, /ECONNREFUSED|node:internal/, 'Plain offline message without raw stack dump');

// 7. Homepage surfaces the agent skill install snippet and discovery links.
const homeRes = await fetch(new URL('/', base));
assert.equal(homeRes.status, 200, 'GET / status');
const homeHtml = await homeRes.text();
assert.match(homeHtml, /npx skills add christex-foundation\/problembank/, 'Homepage includes skill install command');
assert.match(homeHtml, /href="\/llms\.txt"/, 'Homepage links to /llms.txt');
assert.match(homeHtml, /href="\/api\/library"/, 'Homepage links to /api/library');

console.log('Agent skill API, llms.txt, write guards, homepage, and CLI checks passed.');
