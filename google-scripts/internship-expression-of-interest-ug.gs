/**
 * RIACT internship expressions of interest (/expression-of-interest-ug).
 * Use a NEW spreadsheet and its bound script (Extensions > Apps Script).
 * Paste this entire file, run setupSheet() once, and authorize Sheets/Drive.
 * Deploy > New deployment > Web app: Execute as Me; access Anyone.
 * Paste the /exec URL into WEB_APP_URL in
 * frontend/public/expression-of-interest-ug.js, then rebuild/deploy the frontend.
 * After changing this script, update the deployment to a new version.
 * Resume files stay private in the owner's Drive; share the folder with reviewers.
 * Do not combine this file with another receiver containing doPost/setupSheet.
 */
const SHEET_NAME = 'UG Internship Expressions of Interest';
// Paste the ID from https://drive.google.com/drive/folders/FOLDER_ID here.
// Leave empty to use the folder created by setupSheet().
const RESUME_FOLDER_ID = '';
const HEADERS = [
  'Submission ID', 'Submitted At', 'Full Name', 'Email', 'Phone',
  'LinkedIn Profile', 'University / Institution', 'UG Programme',
  'Specialization / Major', 'Current Year', 'Preferred Role / Domain',
  'Why This Role', 'Past Relevant Experience', 'Availability',
  'Resume File Name', 'Resume Drive URL'
];

function setupSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Open the target spreadsheet > Extensions > Apps Script and run setupSheet there.');
  const props = PropertiesService.getScriptProperties();
  props.setProperty('UG_EOI_SPREADSHEET_ID', spreadsheet.getId());
  getResponseSheet_(spreadsheet);
  if (RESUME_FOLDER_ID.trim()) {
    // Confirm access before saving the custom folder setting.
    DriveApp.getFolderById(RESUME_FOLDER_ID.trim()).getUrl();
    props.setProperty('UG_EOI_RESUME_FOLDER_ID', RESUME_FOLDER_ID.trim());
  } else if (!props.getProperty('UG_EOI_RESUME_FOLDER_ID')) {
    const folder = DriveApp.createFolder('RIACT UG Internship Resumes');
    props.setProperty('UG_EOI_RESUME_FOLDER_ID', folder.getId());
  }
  console.log('Ready. Resume folder: ' + DriveApp.getFolderById(props.getProperty('UG_EOI_RESUME_FOLDER_ID')).getUrl());
}

function doPost(e) {
  let lock;
  let uploadedFile;
  let rowSaved = false;
  let stage = 'request';
  try {
    const raw = e && e.postData && e.postData.contents;
    let data;
    try { data = JSON.parse(raw); }
    catch (_) { return json_({ status: 'error', message: 'Invalid submission format.' }); }
    // Field validation is handled by the browser, not by this receiver.
    data.submissionId = text_(data.submissionId) || Utilities.getUuid();
    stage = 'configuration';
    const props = PropertiesService.getScriptProperties();
    const spreadsheetId = props.getProperty('UG_EOI_SPREADSHEET_ID');
    const folderId = RESUME_FOLDER_ID.trim() || props.getProperty('UG_EOI_RESUME_FOLDER_ID');
    if (!spreadsheetId || !folderId) throw new Error('Run setupSheet before deploying.');

    lock = LockService.getScriptLock();
    if (!lock.tryLock(30000)) return json_({ status: 'error', message: 'The service is busy. Please retry.' });
    stage = 'spreadsheet';
    const sheet = getResponseSheet_(SpreadsheetApp.openById(spreadsheetId));
    // The durable ID in column A prevents duplicates after a timeout or double click.
    if (sheet.getLastRow() > 1 && sheet.getRange(2, 1, sheet.getLastRow() - 1, 1)
        .createTextFinder(data.submissionId).matchEntireCell(true).findNext()) {
      return json_({ status: 'success', submissionId: data.submissionId });
    }
    const resume = data.resume || {};
    if (resume.data) {
      stage = 'resume';
      const cleanName = text_(resume.name).replace(/[^a-zA-Z0-9._-]/g, '_').slice(-160) || 'resume';
      const blob = Utilities.newBlob(Utilities.base64Decode(resume.data), resume.type || 'application/octet-stream', data.submissionId + '-' + cleanName);
      uploadedFile = DriveApp.getFolderById(folderId).createFile(blob);
    }
    const row = [data.submissionId, new Date(), text_(data.fullName), text_(data.email).toLowerCase(),
      text_(data.phone), text_(data.linkedin), text_(data.university), text_(data.programme),
      text_(data.specialization), text_(data.year), text_(data.preferredRole),
      text_(data.whyRole), text_(data.experience), text_(data.availability),
      text_(resume.name), uploadedFile ? uploadedFile.getUrl() : ''];
    stage = 'save';
    sheet.appendRow(row.map(safeCell_));
    rowSaved = true;
    SpreadsheetApp.flush();
    return json_({ status: 'success', submissionId: data.submissionId });
  } catch (error) {
    console.error('Internship submission failed at ' + stage + ': ' + (error.stack || error));
    if (uploadedFile && !rowSaved) {
      try { uploadedFile.setTrashed(true); } catch (cleanupError) { console.error(cleanupError); }
    }
    const messages = {
      request: 'Could not read the submission. Please refresh the form and retry.',
      configuration: 'Submission service is not configured. Run setupSheet() in Apps Script, authorize access, and update the web app deployment.',
      spreadsheet: 'Could not open the response spreadsheet. Check the deployment owner has edit access and run setupSheet() again.',
      resume: 'Could not upload the resume to Google Drive. Check the resume folder exists, authorize Drive access by running setupSheet(), and deploy the web app to execute as Me.',
      save: 'Could not confirm writing the response to Google Sheets. Check spreadsheet edit access, available space, and any protected cells, then retry.'
    };
    return json_({ status: 'error', code: stage, message: messages[stage] });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function text_(value) {
  return value == null ? '' : String(value).trim();
}

function getResponseSheet_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (!sheet.getLastRow()) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function safeCell_(value) {
  // Force user strings to literal text, preserving phone prefixes and blocking formulas.
  return typeof value === 'string' && /^[\s\u0000-\u001f]*[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
