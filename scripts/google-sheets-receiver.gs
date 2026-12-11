// Paste into Extensions > Apps Script in your Google Sheet.
// Set SPREADSHEET_ID and SUGGESTIONS_SECRET in Project Settings > Script properties.
function doPost(e) {
  let stage = 'read request';
  const reply = (ok) => {
    // Log only a fixed stage name, never the payload, secret, or exception text.
    if (!ok) console.error('Suggestion failed: ' + stage);
    return ContentService.createTextOutput(JSON.stringify({ ok }))
      .setMimeType(ContentService.MimeType.JSON);
  };
  let lock;
  try {
    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty('SUGGESTIONS_SECRET');
    const input = JSON.parse(e.postData.contents);
    stage = 'check shared secret';
    if (!secret || input.secret !== secret) return reply(false);

    stage = 'validate fields';
    const limits = { topic: 200, elaboration: 2000, name: 150, email: 254, phone: 50, website: 200 };
    const values = {};
    for (const key of Object.keys(limits)) {
      const value = input[key];
      if (value !== undefined && (typeof value !== 'string' || value.trim().length > limits[key])) {
        return reply(false);
      }
      values[key] = typeof value === 'string' ? value.trim() : '';
    }
    if (!values.topic || values.website) return reply(false);
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return reply(false);

    stage = 'lock spreadsheet';
    lock = LockService.getScriptLock();
    lock.waitLock(10000);
    stage = 'open spreadsheet';
    const spreadsheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'));
    stage = 'find Suggestions tab';
    const sheet = spreadsheet.getSheetByName('Suggestions');
    if (!sheet) return reply(false);
    stage = 'write row';
    const row = [new Date().toISOString(), values.topic, values.elaboration,
      values.name, values.email, values.phone, 'New'];
    // A leading apostrophe stores literal text, not formulas or numeric phone numbers.
    sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length)
      .setValues([row.map((value) => value ? "'" + value : '')]);
    stage = 'confirm saved row';
    SpreadsheetApp.flush();
    return reply(true);
  } catch {
    return reply(false);
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}
