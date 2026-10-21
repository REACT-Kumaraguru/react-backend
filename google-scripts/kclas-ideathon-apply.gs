// ============================================================
// Google Apps Script — REACT × KCLAS Ideathon Application Form Handler
// ============================================================
// SETUP STEPS:
// 1. Open your Google Sheet → Extensions → Apps Script
// 2. Paste this entire file into Code.gs
// 3. Click "Deploy" → "New deployment" → Type: Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 4. Click Deploy, copy the Web App URL
// 5. Paste that URL into KclasApply.jsx as SHEETS_URL
// ============================================================

var SHEET_NAME = "Sheet1"; // matches your tab name
var MAX_MEMBERS = 6;

var HEADERS = ["Timestamp", "Team Name", "Idea Summary", "Why This Idea"]
  .concat(buildMemberHeaders())
  .concat(["WhatsApp Group Consent", "Photo/Video Consent"]);

function buildMemberHeaders() {
  var headers = [];
  for (var i = 1; i <= MAX_MEMBERS; i++) {
    headers.push(
      "M" + i + " Full Name (as in certificate)",
      "M" + i + " Roll Number",
      "M" + i + " Cluster",
      "M" + i + " Department",
      "M" + i + " School Name",
      "M" + i + " Year",
      "M" + i + " Email",
      "M" + i + " Mobile"
    );
  }
  return headers;
}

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

    var row = [
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.teamName || "",
      data.ideaSummary || "",
      data.motivation || ""
    ];

    for (var i = 1; i <= MAX_MEMBERS; i++) {
      row.push(
        data["m" + i + "_name"] || "",
        data["m" + i + "_roll"] || "",
        data["m" + i + "_cluster"] || "",
        data["m" + i + "_department"] || "",
        data["m" + i + "_school"] || "",
        data["m" + i + "_year"] || "",
        data["m" + i + "_email"] || "",
        data["m" + i + "_mobile"] || ""
      );
    }

    row.push(data.groupConsent || "", data.photoConsent || "");

    sheet.appendRow(row);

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
    .createTextOutput(JSON.stringify({ status: "ok", message: "KCLAS Ideathon form endpoint is live." }))
    .setMimeType(ContentService.MimeType.JSON);
}
