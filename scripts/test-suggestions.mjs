import assert from 'node:assert/strict';
import { POST } from '../src/app/api/suggestions/route.ts';

const keys = ['AIRTABLE_TOKEN', 'AIRTABLE_BASE_ID', 'AIRTABLE_TABLE_ID'];
const savedEnv = keys.map((key) => process.env[key]);
const originalFetch = globalThis.fetch;
let calls = [];
let respond = () => Response.json({ id: 'recSavedSuggestion' });

function submit(input, headers = {}) {
  return POST(new Request('http://localhost:3000/api/suggestions', {
    method: 'POST',
    headers: { origin: 'http://localhost:3000', 'content-type': 'application/json', ...headers },
    body: JSON.stringify(input),
  }));
}

try {
  process.env.AIRTABLE_TOKEN = 'test-token-not-a-real-credential';
  process.env.AIRTABLE_BASE_ID = 'appTestBase';
  process.env.AIRTABLE_TABLE_ID = 'tblTestSuggestions';
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return respond();
  };

  for (const [input, headers, status] of [
    [{ topic: 'Water access' }, { origin: 'https://other.example' }, 403],
    [{ topic: 'Water access' }, { 'content-type': 'text/plain' }, 415],
    [{ topic: ' ' }, {}, 400],
    [{ topic: 'Water access', website: 'spam' }, {}, 400],
    [{ topic: 'Water access', Status: 'Published' }, {}, 400],
    [{ topic: 'Water access', email: 'invalid' }, {}, 400],
    [{ topic: 'x'.repeat(201) }, {}, 400],
    [{ topic: 'x'.repeat(17000) }, {}, 413],
  ]) {
    assert.equal((await submit(input, headers)).status, status);
  }
  assert.equal(calls.length, 0, 'Rejected submissions must not reach Airtable');

  for (const key of keys) {
    const value = process.env[key];
    delete process.env[key];
    assert.equal((await submit({ topic: 'Water access' })).status, 503);
    process.env[key] = key === 'AIRTABLE_TOKEN' ? '  ' : '../../other-base';
    assert.equal((await submit({ topic: 'Water access' })).status, 503);
    process.env[key] = value;
  }
  assert.equal(calls.length, 0, 'Missing or invalid configuration must not send data');

  const before = Date.now();
  const success = await submit({
    topic: ' =Water access? ', elaboration: ' Reliable taps in Kroobay. ',
    name: ' Test reviewer ', email: ' reviewer@example.com ', phone: ' +23200123456 ', website: '',
  });
  assert.equal(success.status, 200);
  assert.deepEqual(await success.json(), { ok: true });
  assert.equal(calls.length, 1, 'Save once');
  const { url, options } = calls[0];
  assert.equal(url, 'https://api.airtable.com/v0/appTestBase/tblTestSuggestions');
  assert.equal(options.method, 'POST');
  assert.equal(options.redirect, 'error', 'Never redirect credentials or submission data');
  assert.equal(options.headers.Authorization, 'Bearer test-token-not-a-real-credential');
  assert.equal(options.headers['Content-Type'], 'application/json');
  const { fields } = JSON.parse(options.body);
  const submitted = Date.parse(fields['Submitted at']);
  assert.ok(submitted >= before && submitted <= Date.now());
  assert.deepEqual(fields, {
    Topic: '=Water access?', Explanation: 'Reliable taps in Kroobay.', Name: 'Test reviewer',
    Email: 'reviewer@example.com', Phone: '+23200123456',
    'Submitted at': fields['Submitted at'], Status: 'New',
  });

  calls = [];
  assert.equal((await submit({ topic: 'Jobs', phone: '00123456' })).status, 200);
  const optional = JSON.parse(calls[0].options.body).fields;
  assert.equal(optional.Phone, '00123456');
  for (const field of ['Explanation', 'Name', 'Email']) assert.equal(optional[field], '');

  for (const status of [401, 403, 422, 429, 500]) {
    calls = [];
    respond = () => Response.json({ error: 'private provider details' }, { status });
    const result = await submit({ topic: 'Water access' });
    assert.equal(result.status, 503);
    assert.doesNotMatch(await result.text(), /private provider details|test-token/);
    assert.equal(calls.length, 1, 'Do not retry rejected writes');
  }

  for (const response of [
    () => Response.json({}),
    () => Response.json({ id: '' }),
    () => Response.json({ id: 123 }),
    () => Response.json(null),
    () => new Response('not JSON'),
    () => { throw new DOMException('Timed out', 'TimeoutError'); },
    () => { throw new TypeError('Network failed'); },
  ]) {
    calls = [];
    respond = response;
    const result = await submit({ topic: 'Water access' });
    assert.equal(result.status, 504);
    assert.match((await result.json()).error, /couldn’t confirm delivery/);
    assert.equal(calls.length, 1, 'Do not retry an unconfirmed write');
  }

  console.log('PASS: suggestion validation, Airtable payload, saved receipts, failures, and no retries');
} finally {
  globalThis.fetch = originalFetch;
  keys.forEach((key, index) => {
    if (savedEnv[index] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[index];
  });
}
