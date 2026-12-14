import { UPCOMING_REPORTS } from '@/data/upcomingReports';
import { getExpectedOrigin, readAirtableErrorType } from '@/lib/requestOrigin';

const unavailable = 'We couldn’t save your signup right now. Please try again later.';
const unconfirmed = 'We couldn’t confirm your signup. Please wait before trying again to avoid sending it twice.';

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== getExpectedOrigin(request)) {
    return error('Please sign up through this website.', 403);
  }
  const contentType = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return error('Please use the report notification form.', 415);
  }

  const reader = request.body?.getReader();
  if (!reader) return error('Please enter your email address.', 400);
  let input: unknown;
  try {
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return error('Your signup is too large. Please check the form.', 413);
      }
      chunks.push(value);
    }
    input = JSON.parse(await new Blob(chunks).text());
  } catch {
    return error('We couldn’t read your signup. Please check the form.', 400);
  } finally {
    reader.releaseLock();
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return error('Please check the form fields.', 400);
  }
  const values = input as Record<string, unknown>;
  if (Object.keys(values).some((key) => !['email', 'reportId', 'website'].includes(key))) {
    return error('Please check the form fields.', 400);
  }
  if (values.website !== undefined && values.website !== '') {
    return error('Please check the form fields.', 400);
  }
  if (typeof values.email !== 'string' || values.email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    return error('Please enter a valid email address.', 400);
  }
  const report = UPCOMING_REPORTS.find((item) => item.id === values.reportId);
  if (!report) return error('This report is no longer accepting signups. Please refresh the page.', 400);

  // Keep subscription records separate from private topic suggestions.
  const token = process.env.AIRTABLE_TOKEN?.trim();
  const baseId = process.env.AIRTABLE_BASE_ID?.trim() ?? '';
  const tableId = process.env.AIRTABLE_SUBSCRIPTIONS_TABLE_ID?.trim() ?? '';
  if (!token || !/^app[a-zA-Z0-9]+$/.test(baseId) || !/^tbl[a-zA-Z0-9]+$/.test(tableId)) {
    console.error('[report-subscriptions] Airtable configuration missing or invalid', {
      hasToken: Boolean(token),
      validBaseId: /^app[a-zA-Z0-9]+$/.test(baseId),
      validTableId: /^tbl[a-zA-Z0-9]+$/.test(tableId),
    });
    return error(unavailable, 503);
  }

  try {
    const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableId}`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        fields: {
          Email: values.email.trim(),
          Report: report.title,
          'Subscribed at': new Date().toISOString(),
        },
      }),
    });
    if (!response.ok) {
      const errorType = await readAirtableErrorType(response);
      console.error('[report-subscriptions] Airtable write failed', {
        status: response.status,
        errorType,
      });
      return error(unavailable, 503);
    }
    const receipt: unknown = await response.json();
    if (!receipt || typeof receipt !== 'object' || !('id' in receipt) || typeof receipt.id !== 'string' || !/^rec[a-zA-Z0-9]+$/.test(receipt.id)) {
      console.error('[report-subscriptions] Airtable response missing valid record ID');
      return error(unconfirmed, 504);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[report-subscriptions] Airtable request error', {
      name: err instanceof Error ? err.name : 'UnknownError',
    });
    // A timeout can happen after Airtable saved the record. Never retry automatically.
    return error(unconfirmed, 504);
  }
}
