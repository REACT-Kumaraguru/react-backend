/**
 * REACT - Associate REACT Fellow (ARF) registration receiver.
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "ARF Registrations").
 * 2. Open it → Extensions → Apps Script.
 * 3. Delete any starter code and paste this whole file in.
 * 4. Deploy → New deployment → type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Copy the deployed /exec URL and paste it into WEBAPP_URL in
 *    frontend/src/pages/ArfProgramme.jsx.
 *
 * This script must be BOUND to the Sheet (created via Extensions → Apps Script,
 * not script.google.com → New project), so it can use getActiveSpreadsheet().
 */

const SHEET_NAME = "Sheet1";

const HEADERS = [
  "Submitted At",
  "First Name",
  "Last Name",
  "Email Address",
  "Phone Number",
  "Degree Program",
  "Year of Study",
  "Why Join ARF"
];

function doPost(e) {
  try {
    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    const contents = e && e.postData && e.postData.contents ? e.postData.contents : null;
    if (!contents) throw new Error("Missing POST body");

    const data = JSON.parse(contents);

    const row = [
      new Date(),
      safeString_(data.firstName),
      safeString_(data.lastName),
      safeString_(data.email),
      safeString_(data.phone),
      safeString_(data.degree),
      safeString_(data.year),
      safeString_(data.bio)
    ];

    sheet.appendRow(row);

    return jsonResponse_({ status: "success", message: "Saved to Google Sheet" });
  } catch (error) {
    return jsonResponse_({ status: "error", message: String(error) });
  }
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  return sheet;
}

function ensureHeaders_(sheet) {
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
}

function safeString_(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
