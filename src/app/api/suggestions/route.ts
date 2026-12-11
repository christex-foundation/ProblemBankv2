const limits = { topic: 200, elaboration: 2000, name: 150, email: 254, phone: 50, website: 200 };
const unavailable = 'We couldn’t send your suggestion right now. Please try again later.';

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return error('Please submit your suggestion through this website.', 403);
  }
  const contentType = request.headers.get('content-type') ?? '';
  if (contentType.split(';')[0].trim() !== 'application/json') {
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
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL ?? '';
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET ?? '';
  try {
    const url = new URL(scriptUrl);
    if (!secret
      || url.origin !== 'https://script.google.com'
      || !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname)
      || url.search || url.hash || url.username || url.password) {
      return error(unavailable, 503);
    }
  } catch {
    return error(unavailable, 503);
  }

  try {
    const response = await fetch(scriptUrl, {
      method: 'POST',
      // Apps Script redirects its JSON receipt to script.googleusercontent.com.
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, ...values }),
    });
    if (!response.ok) return error(unavailable, 503);
    const receipt = await response.json();
    if (receipt?.ok !== true) return error(unavailable, 503);
    return Response.json({ ok: true });
  } catch {
    // A timed-out request may already have arrived. Do not retry automatically.
    return error('We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.', 504);
  }
}
