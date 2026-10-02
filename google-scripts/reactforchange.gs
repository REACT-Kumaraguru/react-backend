/**
 * REACT for Change interest form receiver.
 *
 * SETUP
 * 1. Create a Google Sheet and open Extensions > Apps Script.
 * 2. Paste this file into Code.gs and save.
 * 3. Run setup() once and authorize spreadsheet access.
 * 4. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
 * 5. Paste the deployed /exec URL into ENDPOINT in
 *    frontend/public/reactforchange.html and rebuild/redeploy the frontend.
 *
 * When updating an existing deployment: Deploy > Manage deployments > Edit
 * > Version: New version > Deploy. Saving the editor alone does not update /exec.
 * Open the /exec URL to check spreadsheet access. Responses are written to the
 * "REACT for Change" tab, not necessarily the spreadsheet's first tab.
 */
// Optional for standalone scripts: paste the destination spreadsheet ID here.
// Otherwise run setup() from Extensions > Apps Script inside your Google Sheet.
const SPREADSHEET_ID = '';
const SHEET_NAME = 'REACT for Change';
const FIELDS = [
  'name', 'mobile', 'email', 'country', 'city', 'orgType', 'orgName',
  'designation', 'website', 'circles', 'collaboration', 'problem',
  'questions', 'heardVia', 'updates'
];
const HEADERS = [
  'Submitted At', 'Full Name', 'Mobile', 'Email', 'Country', 'City / State',
  'Organisation Type', 'Organisation Name', 'Designation', 'Website / LinkedIn',
  'Circles', 'Collaboration', 'Problem / Idea', 'Questions', 'Heard Via',
  'Receive Updates', 'Contact Consent'
];

function setup() {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Open Apps Script from your Google Sheet first.');
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());
  getSheet_();
  console.log('Ready. Responses will appear in the "' + SHEET_NAME + '" tab.');
}

function doGet() {
  try {
    const sheet = getSheet_();
    return json_({ status: 'ok', message: 'Spreadsheet connected.', sheetName: sheet.getName() });
  } catch (error) {
    console.error(error);
    return json_({ status: 'error', message: connectionError_(error) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = e && e.postData && e.postData.contents;
    if (!body || body.length > 50000) throw new Error('Missing or oversized submission.');
    const data = JSON.parse(body);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid submission.');
    FIELDS.forEach(function (key) {
      if (data[key] != null && typeof data[key] !== 'string') throw new Error('Invalid field: ' + key);
      if (String(data[key] || '').length > 5000) throw new Error('Field too long: ' + key);
    });
    ['name', 'mobile', 'email', 'country', 'orgType', 'orgName', 'designation', 'circles'].forEach(function (key) {
      if (!String(data[key] || '').trim()) throw new Error('Required field: ' + key);
    });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) throw new Error('Invalid email.');
    if (data.mobile.replace(/\D/g, '').length < 8) throw new Error('Invalid mobile number.');
    if (data.contactConsent !== 'Yes') throw new Error('Contact consent is required.');
    if (data.updates !== 'Yes' && data.updates !== 'No') throw new Error('Invalid updates preference.');
    lock.waitLock(30000);
    getSheet_().appendRow([new Date()].concat(FIELDS.map(function (key) {
      return safeCell_(data[key]);
    }), ['Yes']));
    SpreadsheetApp.flush();
    return json_({ status: 'success' });
  } catch (error) {
    console.error(error);
    return json_({ status: 'error', message: connectionError_(error) });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getSheet_() {
  const id = SPREADSHEET_ID || PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Run setup() before deploying.');
  const spreadsheet = SpreadsheetApp.openById(id);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function safeCell_(value) {
  const text = String(value == null ? '' : value).trim();
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function connectionError_(error) {
  if (error && error.message === 'Run setup() before deploying.') {
    return 'Spreadsheet is not configured. The form owner must run setup() in Apps Script and authorize access.';
  }
  return 'Unable to save to the spreadsheet. The form owner should check Apps Script > Executions for the error details.';
}
