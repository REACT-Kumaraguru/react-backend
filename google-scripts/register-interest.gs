/**
 * REACT — Nilgiri Innovation Challenge interest form (/register-interest) → Google Sheet
 * The website backend saves every submission to Postgres first, then POSTs a copy here.
 * This script appends a row to the sheet and saves any CV PDF to a Drive folder.
 *
 * The backend sends the row as ordered [header, value] pairs, so new questions on the
 * website appear as new columns automatically; no need to edit this script for them.
 *
 * ========================================================================
 * SETUP INSTRUCTIONS:
 * ========================================================================
 * 1. Open the response sheet:
 *    https://docs.google.com/spreadsheets/d/1QgCBG1ZR_ZIBlGNCZ0i3W1V3E_4utXNvRdDqv_S28ys/edit
 * 2. In the sheet menu, click: Extensions > Apps Script.
 * 3. Delete any default code inside Code.gs, paste this entire file, and click Save.
 * 4. Replace SHARED_TOKEN below with the token you were given.
 * 5. In the function dropdown at the top, select "setupSheet" and click "Run".
 *    - Approve the permissions prompt (Advanced > Go to ... (unsafe) > Allow).
 *    - This creates the "Nilgiri Interest" tab and a "Nilgiri Interest CVs" Drive folder.
 * 6. Click Deploy > New deployment > gear icon > "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 7. Click Deploy and copy the Web App URL (ends in `/exec`).
 * 8. On the server, set in backend/.env:
 *      INTEREST_SHEET_WEBHOOK_URL=<the /exec URL>
 *      INTEREST_SHEET_TOKEN=<same value as SHARED_TOKEN>
 *    and restart the API.
 *
 * ========================================================================
 * UPDATING IN THE FUTURE:
 * ========================================================================
 * After editing this script: Deploy > Manage deployments > pencil icon >
 * Version: "New version" > Deploy. (Saving alone does not update the live web app.)
 */

const SPREADSHEET_ID = '1QgCBG1ZR_ZIBlGNCZ0i3W1V3E_4utXNvRdDqv_S28ys';
const SHEET_NAME = 'Nilgiri Interest';
const RESUME_FOLDER_NAME = 'Nilgiri Interest CVs';
const CV_HEADER = 'CV';

// Must match INTEREST_SHEET_TOKEN in backend/.env. Stops random people posting rows to the public URL.
const SHARED_TOKEN = 'CHANGE-ME-to-a-long-random-string';

function getSpreadsheet_() {
  return SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet_() {
  const ss = getSpreadsheet_();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function getResumeFolder_() {
  const folders = DriveApp.getFoldersByName(RESUME_FOLDER_NAME);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(RESUME_FOLDER_NAME);
}

/** Returns the header row, appending any headers it does not have yet. */
function ensureHeaders_(sheet, headers) {
  const lastCol = sheet.getLastColumn();
  const existing = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  const missing = headers.filter((h) => existing.indexOf(h) === -1);
  if (missing.length) {
    sheet.getRange(1, existing.length + 1, 1, missing.length).setValues([missing]);
    const all = existing.concat(missing);
    sheet.getRange(1, 1, 1, all.length)
      .setFontWeight('bold')
      .setBackground('#0f766e')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    return all;
  }
  return existing;
}

/** Run once from the editor to create the tab and Drive folder. */
function setupSheet() {
  getSheet_();
  getResumeFolder_();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.token !== SHARED_TOKEN) {
      return json_({ ok: false, error: 'Unauthorized' });
    }
    const pairs = Array.isArray(data.row) ? data.row.slice() : [];

    let resumeLink = '';
    if (data.resume && data.resume.data) {
      const blob = Utilities.newBlob(
        Utilities.base64Decode(data.resume.data),
        'application/pdf',
        `${data.id || 'x'} - ${data.name || 'cv'} - ${data.resume.name || 'cv.pdf'}`
      );
      resumeLink = getResumeFolder_().createFile(blob).getUrl();
    }
    pairs.push([CV_HEADER, resumeLink]);

    lock.waitLock(20000);
    const sheet = getSheet_();
    const headers = ensureHeaders_(sheet, pairs.map((p) => String(p[0])));
    const row = headers.map(() => '');
    pairs.forEach(([header, value]) => {
      const i = headers.indexOf(String(header));
      if (i === -1) return;
      if (header === 'Submitted At' && value) {
        row[i] = new Date(value);
      } else if (header === 'Phone (WhatsApp)' && value) {
        // Leading apostrophe keeps "+91…" phone numbers as text, not formulas/numbers.
        row[i] = `'${value}`;
      } else {
        row[i] = value == null ? '' : value;
      }
    });
    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function doGet() {
  return json_({ ok: true, service: 'register-interest' });
}
