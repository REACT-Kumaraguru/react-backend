/**
 * REACT — Register Your Interest (/register-interest) → Google Sheet
 * The website backend saves every submission to Postgres first, then POSTs a copy here.
 * This script appends a row to the sheet and saves the resume PDF to a Drive folder.
 *
 * ========================================================================
 * SETUP INSTRUCTIONS:
 * ========================================================================
 * 1. Open the response sheet:
 *    https://docs.google.com/spreadsheets/d/1QgCBG1ZR_ZIBlGNCZ0i3W1V3E_4utXNvRdDqv_S28ys/edit
 * 2. In the sheet menu, click: Extensions > Apps Script.
 * 3. Delete any default code inside Code.gs, paste this entire file, and click Save.
 * 4. In the function dropdown at the top, select "setupSheet" and click "Run".
 *    - Approve the permissions prompt (Advanced > Go to ... (unsafe) > Allow).
 *    - This creates the "Interest" tab with headers and a "REACT Interest Resumes" Drive folder.
 * 5. Click Deploy > New deployment > gear icon > "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click Deploy and copy the Web App URL (ends in `/exec`).
 * 7. On the server, set in backend/.env:
 *      INTEREST_SHEET_WEBHOOK_URL=<the /exec URL>
 *      INTEREST_SHEET_TOKEN=<same value as SHARED_TOKEN below>
 *    and restart the API.
 *
 * ========================================================================
 * UPDATING IN THE FUTURE:
 * ========================================================================
 * After editing this script: Deploy > Manage deployments > pencil icon >
 * Version: "New version" > Deploy. (Saving alone does not update the live web app.)
 */

const SPREADSHEET_ID = '1QgCBG1ZR_ZIBlGNCZ0i3W1V3E_4utXNvRdDqv_S28ys';
const SHEET_NAME = 'Interest';
const RESUME_FOLDER_NAME = 'REACT Interest Resumes';

// Must match INTEREST_SHEET_TOKEN in backend/.env. Stops random people posting rows to the public URL.
const SHARED_TOKEN = 'CHANGE-ME-to-a-long-random-string';

const HEADERS = [
  'Submitted At',
  'Submission ID',
  'Full Name',
  'Phone Number',
  'Email ID',
  'LinkedIn',
  'Affiliation',
  'Current Student',
  'Involvement',
  'Resume'
];

function getSpreadsheet_() {
  return SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet_() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0f766e')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getResumeFolder_() {
  const folders = DriveApp.getFoldersByName(RESUME_FOLDER_NAME);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(RESUME_FOLDER_NAME);
}

/** Run once from the editor to create the tab, headers and Drive folder. */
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

    let resumeLink = '';
    if (data.resume && data.resume.data) {
      const blob = Utilities.newBlob(
        Utilities.base64Decode(data.resume.data),
        'application/pdf',
        `${data.id || 'x'} - ${data.name || 'resume'} - ${data.resume.name || 'resume.pdf'}`
      );
      resumeLink = getResumeFolder_().createFile(blob).getUrl();
    }

    lock.waitLock(20000);
    getSheet_().appendRow([
      data.submittedAt ? new Date(data.submittedAt) : new Date(),
      data.id || '',
      data.name || '',
      // Leading apostrophe keeps "+91…" phone numbers as text, not formulas/numbers.
      data.phone ? `'${data.phone}` : '',
      data.email || '',
      data.linkedin || '',
      data.affiliation || '',
      data.isStudent ? 'Yes' : 'No',
      data.interestRole || '',
      resumeLink
    ]);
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
