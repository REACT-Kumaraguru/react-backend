/**
 * SWSTEAM 2027 — First International Conference Form Receiver
 * Handles both Conference Registrations and Contact Enquiries.
 *
 * ========================================================================
 * SETUP INSTRUCTIONS:
 * ========================================================================
 * 1. Open Google Sheets (https://sheets.google.com) and create a new sheet
 *    (e.g., named "SWSTEAM 2027 — Conference Responses").
 * 2. In Google Sheets menu, click: Extensions > Apps Script.
 * 3. Delete any default code inside Code.gs, paste this entire file, and click Save (Ctrl+S / Cmd+S).
 * 4. In the function dropdown at the top toolbar, select "setupSheet" and click "Run".
 *    - Google will prompt for authorization:
 *      Click "Review Permissions" > Choose your Google Account > Click "Advanced"
 *      > Click "Go to ... (unsafe)" > Click "Allow".
 *    - This initializes two sheet tabs: "Registrations" and "Enquiries" with styled headers.
 * 5. Click the blue "Deploy" button (top right) > "New deployment".
 * 6. Click the gear icon next to "Select type" and choose "Web app".
 * 7. Configure the deployment settings:
 *    - Description: "SWSTEAM 2027 Conference Form Receiver"
 *    - Execute as: "Me" (your email)
 *    - Who has access: "Anyone"   <-- [CRITICAL: Do not select "Only myself" or users won't be able to submit]
 * 8. Click "Deploy".
 * 9. Copy the generated Web App URL (ends in `/exec`).
 * 10. Paste this URL into `SITE.formEndpoint` in:
 *     - frontend/public/conference/index.html
 *     - frontend/public/conference.html
 *
 * ========================================================================
 * UPDATING IN THE FUTURE:
 * ========================================================================
 * Whenever you modify this script in the Apps Script editor:
 * Click Deploy > Manage deployments > Click the pencil (edit) icon >
 * Select "Version: New version" > Click Deploy.
 * (Saving the editor alone does not update the live web app endpoint).
 */

// Optional: If running as a standalone script outside Google Sheets, paste the Spreadsheet ID here.
// When using Extensions > Apps Script from inside your Google Sheet, leave this empty.
const SPREADSHEET_ID = '';

const REG_SHEET_NAME = 'Registrations';
const ENQ_SHEET_NAME = 'Enquiries';

const REG_HEADERS = [
  'Submitted At',
  'Submission ID',
  'Full Name',
  'Email Address',
  'Mobile Number',
  'Institution / Organisation',
  'Designation',
  'Country',
  'Participant Category',
  'Participation Type',
  'Days Attending',
  'Consent Agreed'
];

const ENQ_HEADERS = [
  'Submitted At',
  'Enquiry ID',
  'Name',
  'Email Address',
  'Subject',
  'Message'
];

/**
 * Initializes the destination Google Sheet with the required tabs and styled headers.
 * Run this function once from the Apps Script editor.
 */
function setupSheet() {
  const spreadsheet = getSpreadsheet_();
  PropertiesService.getScriptProperties().setProperty('SPREADSHEET_ID', spreadsheet.getId());

  // Setup Registrations tab
  let regSheet = spreadsheet.getSheetByName(REG_SHEET_NAME);
  if (!regSheet) {
    regSheet = spreadsheet.insertSheet(REG_SHEET_NAME);
  }
  if (regSheet.getLastRow() === 0) {
    regSheet.appendRow(REG_HEADERS);
    regSheet.setFrozenRows(1);
    regSheet.getRange(1, 1, 1, REG_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0A2342')
      .setFontColor('#FFFFFF');
  }

  // Setup Enquiries tab
  let enqSheet = spreadsheet.getSheetByName(ENQ_SHEET_NAME);
  if (!enqSheet) {
    enqSheet = spreadsheet.insertSheet(ENQ_SHEET_NAME);
  }
  if (enqSheet.getLastRow() === 0) {
    enqSheet.appendRow(ENQ_HEADERS);
    enqSheet.setFrozenRows(1);
    enqSheet.getRange(1, 1, 1, ENQ_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#1F6FEB')
      .setFontColor('#FFFFFF');
  }

  // Remove default "Sheet1" if empty and extra
  const defaultSheet = spreadsheet.getSheetByName('Sheet1');
  if (defaultSheet && spreadsheet.getSheets().length > 1 && defaultSheet.getLastRow() === 0) {
    try { spreadsheet.deleteSheet(defaultSheet); } catch (_) {}
  }

  console.log('Setup complete! Connected to: ' + spreadsheet.getName());
  console.log('Registrations will be stored in "' + REG_SHEET_NAME + '" tab.');
  console.log('Enquiries will be stored in "' + ENQ_SHEET_NAME + '" tab.');
}

/**
 * Healthcheck endpoint for testing the deployed web app.
 */
function doGet() {
  try {
    const spreadsheet = getSpreadsheet_();
    return json_({
      status: 'ok',
      message: 'SWSTEAM 2027 Conference Google Apps Script is active.',
      spreadsheetName: spreadsheet.getName(),
      tabs: [REG_SHEET_NAME, ENQ_SHEET_NAME]
    });
  } catch (err) {
    console.error(err);
    return json_({ status: 'error', message: err.message });
  }
}

/**
 * Handles incoming POST submissions from the conference website.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw) {
      throw new Error('No submission data received.');
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch (_) {
      throw new Error('Invalid JSON payload.');
    }

    // Acquire lock (wait up to 30 seconds) to prevent concurrent write collisions
    if (!lock.tryLock(30000)) {
      return json_({ status: 'error', message: 'The server is currently busy. Please retry in a few moments.' });
    }

    const spreadsheet = getSpreadsheet_();
    const timestamp = new Date();

    if (data.formType === 'enquiry' || (data.message && !data.fullName)) {
      // ----------------- Process Enquiry -----------------
      const name = String(data.name || '').trim();
      const email = String(data.email || '').trim();
      const message = String(data.message || '').trim();
      const subject = String(data.subject || '').trim() || '(No subject)';

      if (!name) throw new Error('Name is required.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('A valid email address is required.');
      if (!message || message.length < 10) throw new Error('Message must be at least 10 characters.');

      const enquiryId = 'ENQ-' + Utilities.formatDate(timestamp, 'GMT+05:30', 'yyyyMMdd-HHmmss') + '-' + Math.floor(100 + Math.random() * 900);
      const enqSheet = getOrCreateSheet_(spreadsheet, ENQ_SHEET_NAME, ENQ_HEADERS, '#1F6FEB');

      enqSheet.appendRow([
        timestamp,
        enquiryId,
        safeCell_(name),
        safeCell_(email),
        safeCell_(subject),
        safeCell_(message)
      ]);

      SpreadsheetApp.flush();
      return json_({
        status: 'success',
        type: 'enquiry',
        id: enquiryId,
        message: 'Your enquiry has been received. The organising committee will get back to you soon.'
      });

    } else {
      // ----------------- Process Registration -----------------
      const fullName = String(data.fullName || '').trim();
      const email = String(data.email || '').trim();
      const mobile = String(data.mobile || '').trim();
      const organisation = String(data.organisation || '').trim();
      const designation = String(data.designation || '').trim();
      const country = String(data.country || '').trim() || 'India';
      const category = String(data.category || '').trim();
      const ptype = String(data.ptype || '').trim();
      const days = String(data.days || '').trim();
      const consent = String(data.consent || '').trim();

      if (!fullName || fullName.length < 2) throw new Error('Full name is required.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('A valid email address is required.');
      if (!mobile) throw new Error('Mobile number is required.');
      if (!organisation) throw new Error('Institution / organisation is required.');
      if (!designation) throw new Error('Designation is required.');
      if (!category) throw new Error('Participant category is required.');
      if (!ptype) throw new Error('Participation type is required.');
      if (!days) throw new Error('At least one attending day must be selected.');
      if (consent !== 'Yes') throw new Error('Consent to be contacted is required.');

      const submissionId = 'REG-' + Utilities.formatDate(timestamp, 'GMT+05:30', 'yyyyMMdd-HHmmss') + '-' + Math.floor(100 + Math.random() * 900);
      const regSheet = getOrCreateSheet_(spreadsheet, REG_SHEET_NAME, REG_HEADERS, '#0A2342');

      regSheet.appendRow([
        timestamp,
        submissionId,
        safeCell_(fullName),
        safeCell_(email),
        safeCell_(mobile),
        safeCell_(organisation),
        safeCell_(designation),
        safeCell_(country),
        safeCell_(category),
        safeCell_(ptype),
        safeCell_(days),
        safeCell_(consent)
      ]);

      SpreadsheetApp.flush();
      return json_({
        status: 'success',
        type: 'registration',
        id: submissionId,
        message: 'Registration submitted successfully!'
      });
    }

  } catch (error) {
    console.error(error);
    return json_({ status: 'error', message: error.message || 'An error occurred while saving your response.' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

/**
 * Returns the Google Spreadsheet instance.
 */
function getSpreadsheet_() {
  const id = SPREADSHEET_ID || PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (id) {
    return SpreadsheetApp.openById(id);
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) {
    return active;
  }
  throw new Error('Spreadsheet not configured. Open Apps Script from your destination Google Sheet and run setupSheet().');
}

/**
 * Gets or creates a sheet tab with formatted headers.
 */
function getOrCreateSheet_(spreadsheet, name, headers, headerBg) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground(headerBg || '#0A2342')
      .setFontColor('#FFFFFF');
  }
  return sheet;
}

/**
 * Sanitizes input text to prevent formula injection in spreadsheets.
 */
function safeCell_(val) {
  const text = String(val == null ? '' : val).trim();
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

/**
 * Returns JSON output response with CORS-safe headers.
 */
function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
