import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createJiti } from 'jiti';

// jiti ships with the existing Tailwind tooling and loads the Next.js TS route.
const jiti = createJiti(import.meta.url, { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } });
const { POST } = await jiti.import('../src/app/api/report-subscriptions/route.ts');
const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };
const calls = [];
let delivery = () => Response.json({ id: 'recTestSubscription' });
globalThis.fetch = async (url, options) => {
  calls.push({ url, options });
  return delivery();
};

function request(body, headers = {}) {
  return new Request('https://example.test/api/report-subscriptions', {
    method: 'POST',
    headers: { Origin: 'https://example.test', 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

try {
  process.env.AIRTABLE_TOKEN = 'test-token-not-a-real-secret';
  process.env.AIRTABLE_BASE_ID = 'appTestBase';
  process.env.AIRTABLE_TABLE_ID = 'tblSuggestions';
  process.env.AIRTABLE_SUBSCRIPTIONS_TABLE_ID = 'tblSubscriptions';
  const valid = { email: '  reader+reports@example.com  ', reportId: 'ai-readiness', website: '' };
  for (const [body, status, headers] of [
    [valid, 403, { Origin: 'https://other.test' }],
    [valid, 415, { 'Content-Type': 'text/plain' }],
    ['{', 400],
    [null, 400],
    [[], 400],
    [{ ...valid, email: 'not-an-email' }, 400],
    [{ ...valid, email: 123 }, 400],
    [{ ...valid, email: `${'a'.repeat(245)}@example.com` }, 400],
    [{ ...valid, reportId: 'missing-report' }, 400],
    [{ ...valid, reportId: 'harvest-storage' }, 400],
    [{ ...valid, Report: 'Forged title' }, 400],
    [{ ...valid, website: 'spam' }, 400],
    ['x'.repeat(4097), 413],
  ]) {
    const response = await POST(request(body, headers));
    assert.equal(response.status, status);
    assert.equal(typeof (await response.json()).error, 'string');
  }
  assert.equal(calls.length, 0, 'Rejected input never reaches Airtable');

  delete process.env.AIRTABLE_SUBSCRIPTIONS_TABLE_ID;
  assert.equal((await POST(request(valid))).status, 503);
  assert.equal(calls.length, 0, 'Never falls back to suggestions table');
  process.env.AIRTABLE_SUBSCRIPTIONS_TABLE_ID = 'tblSubscriptions';

  const response = await POST(request(valid));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.airtable.com/v0/appTestBase/tblSubscriptions');
  assert.equal(calls[0].options.headers.Authorization, 'Bearer test-token-not-a-real-secret');
  const { fields } = JSON.parse(calls[0].options.body);
  assert.equal(fields.Email, 'reader+reports@example.com');
  assert.equal(fields.Report, 'AI Readiness Report');
  assert.ok(Math.abs(Date.now() - Date.parse(fields['Subscribed at'])) < 5000);
  assert.deepEqual(Object.keys(fields).sort(), ['Email', 'Report', 'Subscribed at'].sort());

  for (const [result, status] of [
    [() => Response.json({ error: 'private-provider-detail' }, { status: 422 }), 503],
    [() => Response.json({}), 504],
    [() => Response.json({ id: 123 }), 504],
    [() => { throw new Error('private-timeout-detail'); }, 504],
  ]) {
    delivery = result;
    const before = calls.length;
    const response = await POST(request(valid));
    assert.equal(response.status, status);
    assert.doesNotMatch(JSON.stringify(await response.json()), /private-|test-token/);
    assert.equal(calls.length, before + 1, 'Failed and uncertain writes are never retried');
  }
  console.log('PASS: signup validation, isolated table, Airtable fields, receipts and uncertain delivery; no live writes');
} finally {
  globalThis.fetch = originalFetch;
  for (const key of ['AIRTABLE_TOKEN', 'AIRTABLE_BASE_ID', 'AIRTABLE_TABLE_ID', 'AIRTABLE_SUBSCRIPTIONS_TABLE_ID']) {
    if (originalEnv[key] === undefined) delete process.env[key];
    else process.env[key] = originalEnv[key];
  }
}
