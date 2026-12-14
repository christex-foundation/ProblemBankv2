import { getExpectedOrigin, readAirtableErrorType } from '@/lib/requestOrigin';

const limits = { topic: 200, elaboration: 2000, name: 150, email: 254, phone: 50, website: 200 };
const unavailable = 'We couldn’t send your suggestion right now. Please try again later.';
const unconfirmed = 'We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.';

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== getExpectedOrigin(request)) {
    return error('Please submit your suggestion through this website.', 403);
  }
  const contentType = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return error('Please submit the suggestion form.', 415);
  }

  const reader = request.body?.getReader();
  if (!reader) return error('Please enter a topic.', 400);
  let input: unknown;
  try {
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return error('Your suggestion is too large. Please shorten it.', 413);
      }
      chunks.push(value);
    }
    input = JSON.parse(await new Blob(chunks).text());
  } catch {
    return error('We couldn’t read your suggestion. Please check the form.', 400);
  } finally {
    reader.releaseLock();
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return error('Please check the form fields.', 400);
  }
  if (Object.keys(input).some((key) => !Object.hasOwn(limits, key))) {
    return error('Please check the form fields.', 400);
  }
  const values = {} as Record<keyof typeof limits, string>;
  for (const key of Object.keys(limits) as Array<keyof typeof limits>) {
    const value = (input as Record<string, unknown>)[key];
    if (value !== undefined && (typeof value !== 'string' || value.trim().length > limits[key])) {
      return error('Please check the form fields and their lengths.', 400);
    }
    values[key] = typeof value === 'string' ? value.trim() : '';
  }
  if (!values.topic || values.website) return error('Please check the form fields.', 400);
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return error('Please enter a valid email address or leave it blank.', 400);
  }

  // This route owns delivery. Never import its configuration into a client component.
  const token = process.env.AIRTABLE_TOKEN?.trim();
  const baseId = process.env.AIRTABLE_BASE_ID?.trim() ?? '';
  const tableId = process.env.AIRTABLE_TABLE_ID?.trim() ?? '';
  if (!token || !/^app[a-zA-Z0-9]+$/.test(baseId) || !/^tbl[a-zA-Z0-9]+$/.test(tableId)) {
    console.error('[suggestions] Airtable configuration missing or invalid', {
      hasToken: Boolean(token),
      validBaseId: /^app[a-zA-Z0-9]+$/.test(baseId),
      validTableId: /^tbl[a-zA-Z0-9]+$/.test(tableId),
    });
    return error(unavailable, 503);
  }

  // Omit blank optional fields so structured Airtable columns (such as Email)
  // do not reject empty strings with 422 INVALID_VALUE_FOR_COLUMN.
  const fields: Record<string, string> = {
    Topic: values.topic,
    'Submitted at': new Date().toISOString(),
    Status: 'New',
  };
  if (values.elaboration) fields.Explanation = values.elaboration;
  if (values.name) fields.Name = values.name;
  if (values.email) fields.Email = values.email;
  if (values.phone) fields.Phone = values.phone;

  try {
    const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableId}`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ fields }),
    });
    if (!response.ok) {
      const errorType = await readAirtableErrorType(response);
      console.error('[suggestions] Airtable write failed', {
        status: response.status,
        errorType,
      });
      return error(unavailable, 503);
    }
    const receipt: unknown = await response.json();
    if (
      !receipt ||
      typeof receipt !== 'object' ||
      !('id' in receipt) ||
      typeof receipt.id !== 'string' ||
      !/^rec[a-zA-Z0-9]+$/.test(receipt.id)
    ) {
      console.error('[suggestions] Airtable response missing valid record ID');
      return error(unconfirmed, 504);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[suggestions] Airtable request error', {
      name: err instanceof Error ? err.name : 'UnknownError',
    });
    // A timed-out request may already have arrived. Do not retry automatically.
    return error(unconfirmed, 504);
  }
}
