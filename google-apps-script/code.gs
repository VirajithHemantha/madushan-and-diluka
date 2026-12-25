/**
 * Madhushan & Diluka wedding: saves RSVPs and wishes to Google Sheets.
 * The "RSVP" and "Wishes" sheets and their headers are created automatically.
 */
const SPREADSHEET_ID = '1gvSFWml0HsniIMjsvKcuChQHRVMDwxyTCFt3xm5MQd4';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Submitted At', 'Name', 'Attendance', 'Guest Count', 'Message'],
    row: function (p) {
      return [clean(p.name), clean(p.status), Number(p.guestCount) || 0, clean(p.message)];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Submitted At', 'Name', 'Wish'],
    row: function (p) {
      return [clean(p.name), clean(p.wish)];
    },
  },
};

/** Run this once from the editor: it asks for permission and creates both sheets. */
function setup() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet(spreadsheet, SHEETS[key]);
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const params = (e && e.parameter) || {};
    const key = String(params.sheet || '').toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(SHEETS, key)) {
      return json({ ok: false, error: 'Invalid sheet. Use rsvp or wishes.' });
    }

    const payload = JSON.parse(params.payload || '{}');
    if (!clean(payload.name)) {
      return json({ ok: false, error: 'Name is required.' });
    }

    // One submission at a time, so two guests can never create the same sheet twice.
    lock.waitLock(20000);
    const config = SHEETS[key];
    const sheet = getOrCreateSheet(SpreadsheetApp.openById(SPREADSHEET_ID), config);
    sheet.appendRow([new Date()].concat(config.row(payload)));
    SpreadsheetApp.flush();

    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

/** Open the web app URL in a browser to check that it is live. */
function doGet() {
  return json({ ok: true, service: 'madhushan-diluka-wedding' });
}

function getOrCreateSheet(spreadsheet, config) {
  const sheet = spreadsheet.getSheetByName(config.name) || spreadsheet.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    const columns = config.headers.length;
    sheet
      .getRange(1, 1, 1, columns)
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#2f6aa3');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, columns, 170);
    sheet.setColumnWidth(columns, 420); // Message / Wish
    sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm');
  }

  return sheet;
}

/** Trims text and stops guest input from being run as a spreadsheet formula. */
function clean(value) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, 1000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
