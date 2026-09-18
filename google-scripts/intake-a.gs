/**
 * REACT - "Lead Something" intake form (/intake/a) receiver.
 *
 * This form already has a working mailto: fallback built into the page —
 * this script is a best-effort backup record in a Sheet, submitted
 * alongside the email, not instead of it. If this isn't deployed yet, or a
 * submission fails to reach it, the mailto: is still what gets sent.
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "REACT Lead Something — Responses").
 * 2. Open it → Extensions → Apps Script, delete any starter code and paste
 *    this whole file in, save.
 * 3. Deploy → New deployment → Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the deployed /exec URL and paste it into WEB_APP_URL in
 *    frontend/public/intake-a.html.
 *
 * This script must be BOUND to the Sheet (created via Extensions → Apps
 * Script, not script.google.com → New project), so it can use
 * getActiveSpreadsheet().
 */

const SHEET_NAME = "Sheet1";

const HEADERS = [
  "Submitted At",
  "Name",
  "Roll / Reg. No.",
  "Institution",
  "Department",
  "Year",
  "Phone",
  "Email",
  "Wants To Lead",
  "Area Of Interest",
  "One-line Pitch",
  "Prior Experience",
  "Time Commitment",
  "Heard Via"
];

function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    return jsonResponse_({
      status: "ok",
      message: "Lead Something intake endpoint is running.",
      spreadsheetUrl: sheet.getParent().getUrl(),
      sheetName: sheet.getName()
    });
  } catch (error) {
    return jsonResponse_({ status: "error", message: error && error.message ? error.message : String(error) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);

    const contents = e && e.postData && e.postData.contents ? e.postData.contents : null;
    if (!contents) throw new Error("Missing POST body");
    const data = JSON.parse(contents);

    const areaLine = data.area === "__other"
      ? "Something else — " + safeString_(data.areaOther)
      : safeString_(data.area);
    const leadLine = Array.isArray(data.lead) ? data.lead.map(safeString_).join("; ") : safeString_(data.lead);

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      safeCell_(data.name),
      safeCell_(data.roll),
      safeCell_(data.inst),
      safeCell_(data.dept),
      safeCell_(data.year),
      safeCell_(data.phone),
      safeCell_(data.email),
      safeCell_(leadLine),
      safeCell_(areaLine),
      safeCell_(data.pitch),
      safeCell_(data.experience),
      safeCell_(data.time),
      safeCell_(data.source)
    ]);

    return jsonResponse_({ status: "success", message: "Saved to sheet" });
  } catch (error) {
    return jsonResponse_({ status: "error", message: error && error.message ? error.message : String(error) });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  ensureHeaders_(sheet);
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function safeString_(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

// Prevent submitted values from being interpreted as spreadsheet formulas.
function safeCell_(value) {
  const text = safeString_(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
