import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from '../src/app/api/suggestions/route.ts';

const origin = 'https://example.test';
const webhook = 'https://discord.com/api/webhooks/123456789/test-token';
const originalFetch = globalThis.fetch;

function request(body, headers = {}) {
  return new Request(`${origin}/api/suggestions`, {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function multipartRequest(form) {
  const request = new Request(`${origin}/api/suggestions`, { method: 'POST', headers: { origin }, body: form });
  // Use received bytes, avoiding Node's outgoing multipart stream cancellation bug.
  return new Request(request.url, { method: 'POST', headers: request.headers, body: await request.arrayBuffer() });
}

test('suggestion delivery contract', async (t) => {
  const oldWebhook = process.env.DISCORD_WEBHOOK_URL;
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (oldWebhook === undefined) delete process.env.DISCORD_WEBHOOK_URL;
    else process.env.DISCORD_WEBHOOK_URL = oldWebhook;
  });

  await t.test('valid suggestions preserve every field and suppress mentions', async () => {
    process.env.DISCORD_WEBHOOK_URL = webhook;
    let sent;
    globalThis.fetch = async (url, options) => {
      assert.equal(String(url), `${webhook}?wait=true`);
      assert.equal(options.redirect, 'error');
      sent = JSON.parse(options.body.get('payload_json'));
      return Response.json({ id: '987654321' });
    };
    const response = await POST(request({
      topic: '  Water access @everyone  ', elaboration: 'Costs in Kroobay',
      name: 'Aminata', email: 'aminata@example.test', phone: '+232 76 123456',
    }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.deepEqual(sent.allowed_mentions, { parse: [] });
    const embed = sent.embeds[0];
    assert.equal(embed.title, 'Water access @everyone');
    assert.equal(embed.description, 'Costs in Kroobay');
    assert.deepEqual(embed.fields.map(({ name, value }) => [name, value]), [
      ['Name', 'Aminata'],
      ['Email', 'aminata@example.test'], ['Phone', '+232 76 123456'],
    ]);
  });

  await t.test('anonymous submission accepts maximum lengths', async () => {
    globalThis.fetch = async (_url, options) => {
      const embed = JSON.parse(options.body.get('payload_json')).embeds[0];
      assert.equal(embed.title.length, 200);
      assert.equal(embed.description.length, 2000);
      assert.deepEqual(embed.fields.map(f => f.value), Array(3).fill('Not provided'));
      return Response.json({ id: '987654321' });
    };
    assert.equal((await POST(request({ topic: '水'.repeat(200), elaboration: '水'.repeat(2000) }))).status, 200);
  });

  await t.test('forwards PDF and Word attachments with their contents intact', async () => {
    const pdf = new File(['%PDF-1.7\nExample report'], 'report.pdf', { type: 'application/pdf' });
    const doc = new File([Buffer.from('d0cf11e0a1b11ae1', 'hex'), 'Example Word document'], 'notes.doc');
    const docx = new File([Buffer.from('504b0304', 'hex'), '[Content_Types].xml word/document.xml'], 'details.docx');
    const form = new FormData();
    form.set('topic', 'Transportation');
    for (const file of [pdf, doc, docx]) form.append('attachments', file);
    globalThis.fetch = async (_url, options) => {
      assert.equal(JSON.parse(options.body.get('payload_json')).embeds[0].title, 'Transportation');
      for (const [index, file] of [pdf, doc, docx].entries()) {
        const sent = options.body.get(`files[${index}]`);
        assert.equal(sent.name, file.name);
        assert.deepEqual(await sent.arrayBuffer(), await file.arrayBuffer());
      }
      return Response.json({ id: '987654321' });
    };
    assert.equal((await POST(await multipartRequest(form))).status, 200);
  });

  await t.test('rejects unsupported, disguised, empty and oversized files without delivery', async () => {
    globalThis.fetch = async () => { throw new Error('Unexpected delivery attempt'); };
    for (const [files, status] of [
      [[new File(['%PDF-1.7'], 'report.exe')], 400],
      [[new File(['not a PDF'], 'report.pdf', { type: 'application/pdf' })], 400],
      [[new File(['PK fake zip'], 'report.docx')], 400],
      [[new File([], 'empty.pdf')], 400],
      [[new File([new Uint8Array(2 * 1024 * 1024 + 1)], 'large.pdf')], 413],
      [Array.from({ length: 4 }, () => new File(['%PDF-1.7'], 'report.pdf')), 413],
      [Array.from({ length: 2 }, () => new File([new Uint8Array(1600000)], 'report.pdf')), 413],
    ]) {
      const form = new FormData();
      form.set('topic', 'Transportation');
      files.forEach(file => form.append('attachments', file));
      assert.equal((await POST(await multipartRequest(form))).status, status);
    }
  });

  await t.test('rejects invalid inputs before calling delivery', async () => {
    globalThis.fetch = async () => { throw new Error('Unexpected delivery attempt'); };
    const invalid = [null, [], {}, { topic: '   ' }, { topic: 42 },
      { topic: 'x'.repeat(201) }, { topic: 'x', elaboration: 'x'.repeat(2001) },
      { topic: 'x', name: 'x'.repeat(151) }, { topic: 'x', email: 'invalid' },
      { topic: 'x', phone: 'x'.repeat(51) }, { topic: 'x', name: null },
      { topic: 'x', website: 'bot.example' }, { topic: 'x', unexpected: 'data' }];
    for (const input of invalid) {
      const response = await POST(request(input));
      assert.equal(response.status, 400, JSON.stringify(input));
    }
    assert.equal((await POST(request('{bad json'))).status, 400);
    assert.equal((await POST(request({ topic: 'x' }, { origin: 'https://other.test' }))).status, 403);
    assert.equal((await POST(request({ topic: 'x' }, { origin: '' }))).status, 403);
    assert.equal((await POST(request('topic=x', { 'content-type': 'text/plain' }))).status, 415);
    assert.equal((await POST(request({ topic: 'x', elaboration: 'x'.repeat(17000) }))).status, 413);
  });

  await t.test('missing or unsafe configuration fails closed', async () => {
    globalThis.fetch = async () => { throw new Error('Unexpected delivery attempt'); };
    for (const value of ['', 'http://discord.com/api/webhooks/123/token',
      'https://example.test/api/webhooks/123/token', 'https://discord.com/other']) {
      process.env.DISCORD_WEBHOOK_URL = value;
      const response = await POST(request({ topic: 'Water access' }));
      assert.equal(response.status, 503);
      assert.doesNotMatch(await response.text(), /discord|webhook|token/i);
    }
    process.env.DISCORD_WEBHOOK_URL = webhook;
  });

  await t.test('upstream rejection and uncertain delivery never report success or leak details', async () => {
    for (const status of [400, 429, 500]) {
      globalThis.fetch = async () => new Response(`secret ${webhook}`, { status });
      const response = await POST(request({ topic: 'Water access' }));
      assert.equal(response.status, 503);
      assert.doesNotMatch(await response.text(), /discord|webhook|token/i);
    }
    for (const result of ['timeout', 'invalid-receipt']) {
      let calls = 0;
      globalThis.fetch = async () => {
        calls++;
        if (result === 'timeout') throw new DOMException('secret webhook', 'TimeoutError');
        return Response.json({});
      };
      const response = await POST(request({ topic: 'Water access' }));
      assert.equal(response.status, 504);
      assert.equal(calls, 1);
      assert.match((await response.json()).error, /couldn’t confirm delivery/i);
    }
  });
});
