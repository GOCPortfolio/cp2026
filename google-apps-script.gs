/**
 * RSVP + QR check-in backend for the Cynthia & Promise wedding website.
 *
 * What it does
 *  - doPost: saves each RSVP as a row in the "RSVPs" sheet (including the guest's unique pass code).
 *  - doGet : lets the check-in page (checkin.html) look up a scanned pass code and mark the guest as arrived.
 *
 * Setup is in README.md. After pasting this script you MUST:  Deploy > Manage deployments > Edit (pencil)
 * > Version: New version > Deploy.  The web app URL stays the same.
 */

// ---- CHANGE THIS before the wedding: the PIN your ushers type on the check-in page ----
var STAFF_PIN = 'CHANGE-ME-1234';

var SHEET_NAME = 'RSVPs';
var HEADERS = ['Timestamp', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Pass code', 'Checked in', 'Checked-in at', 'Guests arrived'];
var COL = { TIME: 1, NAME: 2, PHONE: 3, ATT: 4, GUESTS: 5, MSG: 6, CODE: 7, IN: 8, INAT: 9, ARR: 10 };

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < HEADERS.length) {
    // sheet created by the older script: add the new columns
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  }
  return sh;
}

// Stops spreadsheet formulas being injected through form text (=, +, -, @ at the start)
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (max) s = s.substring(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj, callback) {
  var out = JSON.stringify(obj);
  if (callback && /^[A-Za-z_$][\w$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + '(' + out + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true });                    // honeypot filled: ignore silently
    var name = clean_(d.name, 120);
    if (!name) return json_({ ok: false, error: 'name required' });
    var sh = getSheet_();
    var code = String(d.code || '').toUpperCase().replace(/[^A-Z0-9\-]/g, '').substring(0, 20);
    if (code) {                                                    // never store the same pass twice
      var found = findRow_(sh, code);
      if (found) return json_({ ok: true, duplicate: true });
    }
    var attending = clean_(d.attending, 40);
    var row = sh.getLastRow() + 1;
    sh.getRange(row, COL.PHONE).setNumberFormat('@');             // keeps leading zeros
    sh.getRange(row, COL.CODE).setNumberFormat('@');
    sh.getRange(row, 1, 1, 7).setValues([[
      new Date(), name, clean_(d.phone, 30), attending, Number(d.guests) || 0, clean_(d.message, 500), code
    ]]);
    sh.getRange(row, COL.IN).setValue('');
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) { /* ignore */ }
  }
}

function findRow_(sh, code) {
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var codes = sh.getRange(2, COL.CODE, last - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) {
    if (String(codes[i][0]).toUpperCase() === code) return i + 2;
  }
  return 0;
}

/**
 * GET ?action=ping&pin=...
 * GET ?action=verify&code=CP26-XXXXXXXX&pin=...      (look up only)
 * GET ?action=checkin&code=CP26-XXXXXXXX&pin=...     (look up and mark as arrived)
 * Add &callback=fn for JSONP.
 */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var cb = p.callback;
  if (!p.action) return json_({ ok: true, service: 'wedding-rsvp' }, cb);
  if (String(p.pin || '') !== STAFF_PIN) return json_({ ok: false, status: 'bad_pin' }, cb);
  if (p.action === 'ping') return json_({ ok: true, status: 'pin_ok' }, cb);

  var code = String(p.code || '').toUpperCase().replace(/[^A-Z0-9\-]/g, '');
  if (!code) return json_({ ok: false, status: 'no_code' }, cb);

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sh = getSheet_();
    var row = findRow_(sh, code);
    if (!row) return json_({ ok: false, status: 'not_found', code: code }, cb);
    var r = sh.getRange(row, 1, 1, HEADERS.length).getValues()[0];
    var info = { code: code, name: r[COL.NAME - 1], guests: Number(r[COL.GUESTS - 1]) || 0, attending: r[COL.ATT - 1] };
    if (String(info.attending).indexOf('Joyfully') !== 0) { info.ok = false; info.status = 'declined'; return json_(info, cb); }
    var already = String(r[COL.IN - 1]).toLowerCase() === 'yes';
    if (already) { info.ok = true; info.status = 'already'; info.at = String(r[COL.INAT - 1]); return json_(info, cb); }
    if (p.action === 'verify') { info.ok = true; info.status = 'valid'; return json_(info, cb); }
    if (p.action === 'checkin') {
      var now = new Date();
      sh.getRange(row, COL.IN).setValue('Yes');
      sh.getRange(row, COL.INAT).setValue(now);
      sh.getRange(row, COL.ARR).setValue(Number(p.arrived) || info.guests);
      info.ok = true; info.status = 'admitted'; info.at = now.toISOString();
      return json_(info, cb);
    }
    return json_({ ok: false, status: 'bad_action' }, cb);
  } catch (err) {
    return json_({ ok: false, status: 'error', error: String(err) }, cb);
  } finally {
    try { lock.releaseLock(); } catch (x) { /* ignore */ }
  }
}
