/**
 * RIACT - Fellowship Apply Page: Expression of Interest.
 *
 * Deploy as a Google Apps Script Web app:
 * - Execute as: Me
 * - Who has access: Anyone
 *
 * This script must be BOUND to your Google Sheet (open the Sheet → Extensions → Apps Script).
 * Standalone scripts cannot use getActiveSpreadsheet(); use openById(SPREADSHEET_ID) instead.
 * The tab name must match SHEET_NAME (default: Sheet1).
 *
 * Paste the deployed Web App URL into
 * frontend/src/components/FellowShip/ExpressionOfInterestModal.jsx as SCRIPT_URL.
 */

const SHEET_NAME = "Sheet1";

const HEADERS = [
  "Submitted At",
  "Full Name",
  "Email",
  "Contact Number",
  "Current Status",
  "Qualification",
  "Field of Study",
  "Year of Study",
  "Institution",
  "Job Title",
  "Organization",
  "Years of Experience",
  "Core Skills",
  "Program Interested In",
  "Heard From",
  "Heard From (Other)"
];

/** CORS preflight for browser fetch */
function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error('Sheet not found: "' + SHEET_NAME + '"');
    }
    ensureHeaders_(sheet);

    const contents = e && e.postData && e.postData.contents ? e.postData.contents : null;
    if (!contents) {
      throw new Error("Missing POST body");
    }

    const data = JSON.parse(contents);
    const row = [
      new Date(),
      safeString_(data.name),
      safeString_(data.email),
      safeString_(data.contact),
      safeString_(data.status),
      safeString_(data.qualification),
      safeString_(data.fieldOfStudy),
      safeString_(data.yearOfStudy),
      safeString_(data.institution),
      safeString_(data.jobTitle),
      safeString_(data.orgName),
      safeString_(data.yearsExp),
      safeString_(data.coreSkills),
      safeString_(data.program),
      safeString_(data.heardFrom),
      safeString_(data.heardOther)
    ];

    sheet.appendRow(row);

    return jsonResponse_({ status: "success", message: "Saved to sheet" });
  } catch (error) {
    return jsonResponse_({ status: "error", message: String(error) });
  }
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
}

function safeString_(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
