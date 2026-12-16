#!/usr/bin/env node

/**
 * Zero-dependency CLI helper for the Problem Bank agent skill.
 * Works on Node.js 18+ using built-in fetch.
 *
 * Environment:
 *   PROBLEM_BANK_BASE_URL  Base origin (default: https://research.christex.foundation)
 */

const DEFAULT_BASE_URL = 'https://research.christex.foundation';
const READ_TIMEOUT_MS = 15_000;
const WRITE_TIMEOUT_MS = 25_000;

const SUGGESTION_LIMITS = {
  topic: 200,
  elaboration: 2000,
  name: 150,
  email: 254,
  phone: 50,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function usage() {
  return `Problem Bank CLI (zero-dependency skill helper)

Usage:
  node problem-bank.mjs <command> [options]

Commands:
  list [--sector <name>] [--urgency <level>] [--q <query>] [--json]
      List published entries and upcoming reports.

  search <query> [--sector <name>] [--urgency <level>] [--json]
      Search published reports and upcoming summaries by keyword.

  upcoming [--sector <name>] [--urgency <level>] [--json]
      List upcoming reports accepting publication alert signups.

  get <slug> [--full] [--json]
      Fetch a published report by slug. Use --json for the full structured payload.

  llms
      Fetch the concise Markdown directory (/llms.txt).

  digest
      Fetch the complete plain-Markdown research digest (/llms-full.txt).

  health [--json]
      Check application liveness (/api/health).

  suggest --topic <text> [--elaboration <text>] [--name <text>] [--email <email>] [--phone <text>] [--confirm] [--json]
      Preview (default) or submit (--confirm) a private topic suggestion.

  subscribe --report-id <id> --email <email> [--confirm] [--json]
      Preview (default) or submit (--confirm) an upcoming report notification signup.

Global Options:
  --base-url <url>   Override PROBLEM_BANK_BASE_URL (default: ${DEFAULT_BASE_URL})
  --json             Emit structured JSON output
  -h, --help         Show this help text
`;
}

function parseArgs(argv) {
  const positionals = [];
  const flags = {};

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '-h' || token === '--help') {
      flags.help = true;
      continue;
    }
    if (token === '--json' || token === '--confirm' || token === '--full') {
      flags[token.slice(2)] = true;
      continue;
    }
    if (token.startsWith('--')) {
      const eqIdx = token.indexOf('=');
      if (eqIdx !== -1) {
        const key = token.slice(2, eqIdx);
        flags[key] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next === undefined || next.startsWith('--')) {
          throw new CliError(`Missing value for option --${key}.`);
        }
        flags[key] = next;
        i += 1;
      }
      continue;
    }
    positionals.push(token);
  }

  return { positionals, flags };
}

class CliError extends Error {
  constructor(message, details = undefined) {
    super(message);
    this.name = 'CliError';
    this.details = details;
  }
}

function normalizeBaseUrl(raw) {
  const value = (raw || process.env.PROBLEM_BANK_BASE_URL || DEFAULT_BASE_URL).trim();
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new CliError(`Invalid base URL "${value}". Expected an http:// or https:// URL.`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new CliError(`Unsupported URL protocol "${parsed.protocol}". Use http:// or https://.`);
  }
  return parsed.origin;
}

async function fetchWithTimeout(url, options, timeoutMs) {
  try {
    return await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const isTimeout = err?.name === 'TimeoutError' || err?.name === 'AbortError';
    if (isTimeout) {
      throw new CliError(
        `Request to ${url} timed out after ${Math.round(timeoutMs / 1000)}s. Problem Bank may be slow or unreachable right now.`,
        { code: 'TIMEOUT', url },
      );
    }
    throw new CliError(
      `Could not reach Problem Bank at ${new URL(url).origin}. Check your network connection or visit ${DEFAULT_BASE_URL}/library directly.`,
      { code: 'NETWORK_ERROR', url },
    );
  }
}

async function readJsonSafe(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function formatCatalogText(catalog, { upcomingOnly = false } = {}) {
  const lines = [];
  const applied = catalog.filters?.applied || {};
  const filterParts = [];
  if (applied.sector) filterParts.push(`sector=${applied.sector}`);
  if (applied.urgency) filterParts.push(`urgency=${applied.urgency}`);
  if (applied.q) filterParts.push(`q="${applied.q}"`);
  const filterLabel = filterParts.length > 0 ? ` (${filterParts.join(', ')})` : '';

  if (!upcomingOnly) {
    lines.push(`Problem Bank — Published Library${filterLabel}`);
    lines.push(`Source: ${catalog.origin}/library`);
    lines.push('');

    if (!catalog.entries || catalog.entries.length === 0) {
      lines.push('No published entries matched your query.');
      lines.push(`You can broaden your filters, review upcoming reports below, or suggest a topic at ${catalog.origin}/suggest.`);
    } else {
      for (const entry of catalog.entries) {
        lines.push(`- ${entry.title} [${entry.slug}]`);
        lines.push(`  Sector: ${entry.sector} | Urgency: ${entry.urgencyLabel} | Origin: ${entry.origin} | Published: ${entry.publishedAt}`);
        lines.push(`  Summary: ${entry.summary}`);
        if (Array.isArray(entry.headline) && entry.headline.length > 0) {
          const highlights = entry.headline.map((h) => `${h.key}: ${h.stat}`).join(' · ');
          lines.push(`  Key figures: ${highlights}`);
        }
        lines.push(`  URL: ${entry.url}`);
        lines.push('');
      }
    }
  }

  lines.push(`Upcoming Reports${filterLabel}`);
  if (!catalog.upcoming || catalog.upcoming.length === 0) {
    lines.push('No upcoming reports matched your query.');
  } else {
    for (const report of catalog.upcoming) {
      lines.push(`- ${report.title} [reportId: ${report.id}]`);
      lines.push(`  Sector: ${report.sector} | Urgency: ${report.urgencyLabel}`);
      lines.push(`  Summary: ${report.summary}`);
      lines.push(`  Signup page: ${report.pageUrl}`);
    }
  }

  return lines.join('\n').trim();
}

function formatEntryText(detail, full) {
  const { entry, citation, report } = detail;
  const lines = [
    `${entry.title} (${entry.slug})`,
    `Sector: ${entry.sector} | Urgency: ${entry.urgencyLabel} | Origin: ${entry.origin} | Published: ${entry.publishedAt}`,
    `Source: ${citation.organization} (${citation.date} · ${citation.status})`,
    `Canonical URL: ${entry.url}`,
    '',
    'Summary:',
    entry.summary,
  ];

  if (Array.isArray(entry.headline) && entry.headline.length > 0) {
    lines.push('', 'Headline Figures:');
    for (const item of entry.headline) {
      const bench = item.benchmarkLabel ? ` [Benchmark: ${item.benchmarkLabel}]` : '';
      lines.push(`- ${item.key}: ${item.stat} — ${item.note}${bench}`);
    }
  }

  if (report) {
    lines.push('', `Structured report data available (${Object.keys(report).length} top-level fields).`);
    if (full) {
      lines.push('', JSON.stringify(report, null, 2));
    } else {
      lines.push('Tip: re-run with `--json` or `--full` for complete tables, methodology, quotes, and recommendations.');
    }
  } else {
    lines.push('', 'No structured deep-report payload is attached to this entry yet.');
  }

  return lines.join('\n');
}

async function cmdList(baseUrl, flags, { forcedQuery, upcomingOnly = false } = {}) {
  const url = new URL('/api/library', baseUrl);
  if (flags.sector) url.searchParams.set('sector', flags.sector);
  if (flags.urgency) url.searchParams.set('urgency', flags.urgency);
  const query = forcedQuery ?? flags.q;
  if (query) url.searchParams.set('q', query);

  const response = await fetchWithTimeout(url.toString(), { headers: { Accept: 'application/json' } }, READ_TIMEOUT_MS);
  const data = await readJsonSafe(response);

  if (!response.ok) {
    const message = data?.error || `Problem Bank returned HTTP ${response.status}.`;
    const extra = data?.availableSectors
      ? ` Valid sectors: ${data.availableSectors.join(', ')}.`
      : data?.availableUrgencies
        ? ` Valid urgencies: ${data.availableUrgencies.join(', ')}.`
        : '';
    throw new CliError(`${message}${extra}`, data ?? { status: response.status });
  }

  if (flags.json) {
    console.log(JSON.stringify(upcomingOnly ? { origin: data.origin, upcoming: data.upcoming } : data, null, 2));
    return;
  }

  console.log(formatCatalogText(data, { upcomingOnly }));
}

async function cmdGet(baseUrl, slug, flags) {
  if (!slug || !slug.trim()) {
    throw new CliError('Please provide a report slug, e.g. `node problem-bank.mjs get gig-economy-feasibility`.');
  }

  const url = new URL(`/api/library/${encodeURIComponent(slug.trim())}`, baseUrl);
  const response = await fetchWithTimeout(url.toString(), { headers: { Accept: 'application/json' } }, READ_TIMEOUT_MS);
  const data = await readJsonSafe(response);

  if (response.status === 404) {
    const available = Array.isArray(data?.availableSlugs) ? data.availableSlugs.join(', ') : '';
    if (data?.upcomingMatch) {
      throw new CliError(
        `"${slug}" is an upcoming report (${data.upcomingMatch.title}) and is not published yet. Summary: ${data.upcomingMatch.summary} Available published slugs: ${available || 'none'}.`,
        data,
      );
    }
    throw new CliError(
      `No published library entry found for slug "${slug}". Available published slugs: ${available || 'none'}.`,
      data ?? { status: 404, slug },
    );
  }

  if (!response.ok || !data) {
    throw new CliError(
      data?.error || `Problem Bank returned HTTP ${response.status} when reading "${slug}".`,
      data ?? { status: response.status },
    );
  }

  if (flags.json) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  console.log(formatEntryText(data, Boolean(flags.full)));
}

async function cmdTextRoute(baseUrl, path) {
  const url = new URL(path, baseUrl);
  const response = await fetchWithTimeout(url.toString(), { headers: { Accept: 'text/plain, text/markdown' } }, READ_TIMEOUT_MS);
  if (!response.ok) {
    throw new CliError(`Problem Bank returned HTTP ${response.status} for ${path}.`, { status: response.status, path });
  }
  console.log((await response.text()).trimEnd());
}

async function cmdHealth(baseUrl, flags) {
  const url = new URL('/api/health', baseUrl);
  const response = await fetchWithTimeout(url.toString(), { headers: { Accept: 'application/json' } }, READ_TIMEOUT_MS);
  const data = await readJsonSafe(response);
  if (!response.ok || !data) {
    throw new CliError(`Health check failed with HTTP ${response.status}.`, data ?? { status: response.status });
  }
  if (flags.json) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  console.log(`Status: ${data.ok ? 'ok' : 'degraded'} (${data.timestamp}) — ${baseUrl}`);
}

async function cmdSuggest(baseUrl, flags) {
  const payload = {};
  for (const key of Object.keys(SUGGESTION_LIMITS)) {
    const raw = flags[key];
    if (raw === undefined) continue;
    const trimmed = String(raw).trim();
    if (!trimmed) continue;
    if (trimmed.length > SUGGESTION_LIMITS[key]) {
      throw new CliError(`Field "${key}" exceeds the ${SUGGESTION_LIMITS[key]}-character limit.`);
    }
    payload[key] = trimmed;
  }

  if (!payload.topic) {
    throw new CliError('Missing required option --topic "<research topic>" (max 200 characters).');
  }
  if (payload.email && !EMAIL_RE.test(payload.email)) {
    throw new CliError('Invalid email address provided to --email.');
  }

  const endpoint = `${baseUrl}/api/suggestions`;

  if (!flags.confirm) {
    const preview = {
      dryRun: true,
      action: 'suggest',
      endpoint,
      payload,
      note: 'Not sent. Show this payload to the user and re-run with --confirm after explicit approval.',
    };
    if (flags.json) {
      console.log(JSON.stringify(preview, null, 2));
      return;
    }
    console.log('DRY RUN — Topic suggestion NOT sent yet.');
    console.log(`Endpoint: POST ${endpoint}`);
    console.log(`Destination: Private Christex Foundation review queue (${baseUrl}/terms)`);
    console.log('Payload:');
    console.log(JSON.stringify(payload, null, 2));
    console.log('\nShow this preview to the user, then re-run with --confirm after explicit approval.');
    return;
  }

  const response = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    },
    WRITE_TIMEOUT_MS,
  );
  const data = await readJsonSafe(response);

  if (response.status === 429) {
    const retryAfter = response.headers.get('retry-after');
    const waitHint = retryAfter ? ` Please wait about ${retryAfter} seconds before trying again.` : '';
    throw new CliError((data?.error || 'Rate limit reached.') + waitHint, { status: 429, retryAfter });
  }
  if (response.status === 504) {
    throw new CliError(
      data?.error || 'Delivery could not be confirmed before timeout. Do not automatically retry so the suggestion is not sent twice.',
      { status: 504, doNotRetry: true },
    );
  }
  if (!response.ok || !data?.ok) {
    throw new CliError(data?.error || `Suggestion failed with HTTP ${response.status}.`, data ?? { status: response.status });
  }

  if (flags.json) {
    console.log(JSON.stringify({ ok: true, endpoint, submitted: payload }, null, 2));
    return;
  }
  console.log(`Topic suggestion submitted to Problem Bank (${endpoint}).`);
}

async function cmdSubscribe(baseUrl, flags) {
  const reportId = String(flags['report-id'] ?? '').trim();
  const email = String(flags.email ?? '').trim();

  if (!reportId) {
    throw new CliError('Missing required option --report-id "<upcoming-report-id>". Run `upcoming` to see valid IDs.');
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    throw new CliError('Please provide a valid email address via --email "<you@example.com>".');
  }

  // Verify the reportId against live upcoming reports before preview or submission.
  const catalogUrl = new URL('/api/library', baseUrl);
  const catalogRes = await fetchWithTimeout(catalogUrl.toString(), { headers: { Accept: 'application/json' } }, READ_TIMEOUT_MS);
  const catalog = await readJsonSafe(catalogRes);
  if (!catalogRes.ok || !catalog) {
    throw new CliError(`Could not verify upcoming reports from ${catalogUrl} (HTTP ${catalogRes.status}).`);
  }

  const upcomingList = Array.isArray(catalog.upcoming) ? catalog.upcoming : [];
  const report = upcomingList.find((item) => item.id === reportId);
  if (!report) {
    const validIds = upcomingList.map((item) => `${item.id} (${item.title})`).join(', ');
    throw new CliError(
      `Unknown upcoming reportId "${reportId}". Active upcoming reports: ${validIds || 'none'}.`,
      { reportId, availableUpcomingIds: upcomingList.map((item) => item.id) },
    );
  }

  const endpoint = `${baseUrl}/api/report-subscriptions`;
  const payload = { email, reportId };

  if (!flags.confirm) {
    const preview = {
      dryRun: true,
      action: 'subscribe',
      endpoint,
      reportTitle: report.title,
      payload,
      note: 'Not sent. Show this preview to the user and re-run with --confirm after explicit approval.',
    };
    if (flags.json) {
      console.log(JSON.stringify(preview, null, 2));
      return;
    }
    console.log('DRY RUN — Report notification signup NOT sent yet.');
    console.log(`Endpoint: POST ${endpoint}`);
    console.log(`Report: ${report.title} (${report.id})`);
    console.log(`Email: ${email}`);
    console.log('\nShow this preview to the user, then re-run with --confirm after explicit approval.');
    return;
  }

  const response = await fetchWithTimeout(
    endpoint,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    },
    WRITE_TIMEOUT_MS,
  );
  const data = await readJsonSafe(response);

  if (response.status === 429) {
    const retryAfter = response.headers.get('retry-after');
    const waitHint = retryAfter ? ` Please wait about ${retryAfter} seconds before trying again.` : '';
    throw new CliError((data?.error || 'Rate limit reached.') + waitHint, { status: 429, retryAfter });
  }
  if (response.status === 504) {
    throw new CliError(
      data?.error || 'Signup could not be confirmed before timeout. Do not automatically retry so it is not sent twice.',
      { status: 504, doNotRetry: true },
    );
  }
  if (!response.ok || !data?.ok) {
    throw new CliError(data?.error || `Signup failed with HTTP ${response.status}.`, data ?? { status: response.status });
  }

  if (flags.json) {
    console.log(JSON.stringify({ ok: true, endpoint, reportTitle: report.title, submitted: payload }, null, 2));
    return;
  }
  console.log(`Subscribed ${email} for publication updates on "${report.title}".`);
}

async function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  const [command, ...rest] = positionals;

  if (flags.help || !command) {
    console.log(usage());
    process.exit(0);
  }

  const baseUrl = normalizeBaseUrl(flags['base-url']);

  switch (command) {
    case 'list':
      await cmdList(baseUrl, flags);
      break;
    case 'search': {
      const query = rest.join(' ').trim();
      if (!query) throw new CliError('Please provide a search query, e.g. `node problem-bank.mjs search water`.');
      await cmdList(baseUrl, flags, { forcedQuery: query });
      break;
    }
    case 'upcoming':
      await cmdList(baseUrl, flags, { upcomingOnly: true });
      break;
    case 'get':
      await cmdGet(baseUrl, rest[0], flags);
      break;
    case 'llms':
      await cmdTextRoute(baseUrl, '/llms.txt');
      break;
    case 'digest':
      await cmdTextRoute(baseUrl, '/llms-full.txt');
      break;
    case 'health':
      await cmdHealth(baseUrl, flags);
      break;
    case 'suggest':
      await cmdSuggest(baseUrl, flags);
      break;
    case 'subscribe':
      await cmdSubscribe(baseUrl, flags);
      break;
    default:
      throw new CliError(`Unknown command "${command}". Run with --help to see available commands.`);
  }
}

main().catch((err) => {
  const wantJson = process.argv.includes('--json');
  const message = err instanceof CliError ? err.message : `Unexpected error: ${err?.message || String(err)}`;
  if (wantJson) {
    console.error(JSON.stringify({ ok: false, error: message, details: err?.details }, null, 2));
  } else {
    console.error(`Error: ${message}`);
  }
  process.exit(1);
});
