// ============================================================
// Google Apps Script — RIACT Ideathon Application Form Handler
// ============================================================
// SETUP STEPS:
// 1. Open your Google Sheet → Extensions → Apps Script
// 2. Paste this entire file into Code.gs
// 3. Click "Deploy" → "New deployment" → Type: Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 4. Click Deploy, copy the Web App URL
// 5. Paste that URL into DesignTextileApply.jsx as SHEETS_URL
// ============================================================

var SHEET_NAME = "Sheet1"; // matches your tab name

var HEADERS = [
  "Timestamp",
  "Team Name",
  "Track",
  "Idea Summary",
  // Member 1
  "M1 Full Name", "M1 Roll Number", "M1 Department", "M1 Year", "M1 Email", "M1 Mobile",
  // Member 2
  "M2 Full Name", "M2 Roll Number", "M2 Department", "M2 Year", "M2 Email", "M2 Mobile",
  // Member 3 (optional)
  "M3 Full Name", "M3 Roll Number", "M3 Department", "M3 Year", "M3 Email", "M3 Mobile",
  // Member 4 (optional)
  "M4 Full Name", "M4 Roll Number", "M4 Department", "M4 Year", "M4 Email", "M4 Mobile",
  // Consent
  "WhatsApp Group Consent",
  "Photo/Video Consent"
];

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Create the tab if it doesn't exist yet
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Write headers if row 1 col 1 is empty (handles pre-existing blank sheets)
    var firstCell = sheet.getRange(1, 1).getValue();
    if (!firstCell || firstCell.toString().trim() === "") {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.getRange(1, 1, 1, HEADERS.length)
        .setFontWeight("bold")
        .setBackground("#17213A")
        .setFontColor("#F6F1E7");
      sheet.setFrozenRows(1);
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.teamName    || "",
      data.track       || "",
      data.ideaSummary || "",
      // Member 1
      data.m1_name || "", data.m1_roll || "", data.m1_dept || "",
      data.m1_year || "", data.m1_email || "", data.m1_mobile || "",
      // Member 2
      data.m2_name || "", data.m2_roll || "", data.m2_dept || "",
      data.m2_year || "", data.m2_email || "", data.m2_mobile || "",
      // Member 3
      data.m3_name || "", data.m3_roll || "", data.m3_dept || "",
      data.m3_year || "", data.m3_email || "", data.m3_mobile || "",
      // Member 4
      data.m4_name || "", data.m4_roll || "", data.m4_dept || "",
      data.m4_year || "", data.m4_email || "", data.m4_mobile || "",
      // Consent
      data.groupConsent || "",
      data.photoConsent || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// GET handler — basic health check
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "Ideathon form endpoint is live." }))
    .setMimeType(ContentService.MimeType.JSON);
}
