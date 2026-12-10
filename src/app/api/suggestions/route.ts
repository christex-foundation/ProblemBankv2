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
  const multipart = contentType.split(';')[0].trim() === 'multipart/form-data';
  if (!multipart && contentType.split(';')[0].trim() !== 'application/json') {
    return error('Please submit the suggestion form.', 415);
  }

  const reader = request.body?.getReader();
  if (!reader) return error('Please enter a topic.', 400);
  let input: unknown;
  let attachments: File[] = [];
  try {
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > (multipart ? 3 * 1024 * 1024 + 16384 : 16384)) {
        await reader.cancel();
        return error('Your suggestion is too large. Attachments must total 3 MB or less.', 413);
      }
      chunks.push(value);
    }
    const body = new Blob(chunks);
    if (multipart) {
      const form = await new Response(body, { headers: { 'Content-Type': contentType } }).formData();
      const files = form.getAll('attachments');
      if (files.some((file) => !(file instanceof File))) return error('Please choose PDF or Word files.', 400);
      attachments = (files as File[]).filter((file) => file.name !== '' || file.size !== 0);
      form.delete('attachments');
      if ([...form.keys()].some((key) => form.getAll(key).length !== 1)) return error('Please check the form fields.', 400);
      input = Object.fromEntries(form);
    } else {
      input = JSON.parse(await body.text());
    }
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

  if (attachments.length > 3 || attachments.some((file) => file.size > 2 * 1024 * 1024)
    || attachments.reduce((total, file) => total + file.size, 0) > 3 * 1024 * 1024) {
    return error('Choose up to 3 files, 2 MB each and 3 MB in total.', 413);
  }
  for (const file of attachments) {
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = file.name.split('.').pop()?.toLowerCase();
    // Signature checks reject obvious mismatches; attachments are not malware-scanned.
    const valid = extension === 'pdf' ? bytes.subarray(0, 5).toString() === '%PDF-'
      : extension === 'doc' ? bytes.subarray(0, 8).equals(Buffer.from('d0cf11e0a1b11ae1', 'hex'))
      : extension === 'docx' && bytes.subarray(0, 4).equals(Buffer.from('504b0304', 'hex'))
        && bytes.includes(Buffer.from('[Content_Types].xml')) && bytes.includes(Buffer.from('word/document.xml'))
        && !bytes.includes(Buffer.from('vbaProject.bin'));
    if (!valid) return error('Attachments must be PDF or Word (.doc, .docx) files with matching contents.', 400);
  }

  // This route owns delivery. Never import its configuration into a client component.
  let destination: URL;
  try {
    destination = new URL(process.env.DISCORD_WEBHOOK_URL ?? '');
    if (destination.origin !== 'https://discord.com'
      || !/^\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(destination.pathname)
      || destination.username || destination.password || destination.hash) {
      return error(unavailable, 503);
    }
    destination.search = '?wait=true';
  } catch {
    return error(unavailable, 503);
  }

  try {
    const payload = JSON.stringify({
      allowed_mentions: { parse: [] },
      embeds: [{
        title: values.topic,
        description: values.elaboration || 'No additional details provided.',
        fields: [
          { name: 'Name', value: values.name || 'Not provided', inline: true },
          { name: 'Email', value: values.email || 'Not provided', inline: true },
          { name: 'Phone', value: values.phone || 'Not provided', inline: true },
        ],
      }],
    });
    const delivery = new FormData();
    delivery.set('payload_json', payload);
    attachments.forEach((file, index) => {
      const filename = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-120);
      delivery.append(`files[${index}]`, file, filename);
    });
    const response = await fetch(destination, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      body: delivery,
    });
    if (!response.ok) return error(unavailable, 503);
    const receipt: unknown = await response.json();
    if (!receipt || typeof receipt !== 'object' || !('id' in receipt)
      || typeof receipt.id !== 'string' || !receipt.id) throw new Error('Unconfirmed delivery');
    return Response.json({ ok: true });
  } catch {
    // A timed-out request may already have arrived. Do not retry automatically.
    return error('We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.', 504);
  }
}
