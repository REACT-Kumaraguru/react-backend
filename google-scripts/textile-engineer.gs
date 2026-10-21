/**
 * REACT - Careers: Textile Engineer application receiver.
 *
 * Setup:
 * 1. Create a new Google Sheet for Textile Engineer applications.
 * 2. Open it → Extensions → Apps Script, paste this whole file in, save.
 * 3. Deploy → New deployment → Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the deployed /exec URL and paste it into
 *    frontend/src/components/WorkCom/TextileForm.jsx as WEBAPP_URL.
 *
 * This script is BOUND to the Sheet it's created from (uses getActiveSpreadsheet()).
 * Resume/portfolio PDFs are uploaded to a Drive folder and a link to the file
 * is stored in the sheet instead of the raw file data.
 *
 * To use a specific Drive folder: open (or create) the folder in Drive, copy
 * the ID from its URL (the string after /folders/), and paste it into
 * DRIVE_FOLDER_ID below. Leave it as-is (starting with "PASTE_") to instead
 * auto-create/reuse a folder named DRIVE_FOLDER_NAME in "My Drive".
 */

const SHEET_NAME = "Sheet1";
const DRIVE_FOLDER_ID = "1e6JnnhXPCdUOSyUc2l0ShfXQ7LvAJbXc";
const DRIVE_FOLDER_NAME = "Textile Resume";

const HEADERS = [
  "Submitted At",
  "Full Name",
  "Email",
  "Phone",
  "Location",
  "LinkedIn",
  "Gender",
  "Qualification",
  "Year of Completion",
  "Current Status",
  "Hands-on Experience (Materials/Fiber Science/Product Dev)",
  "Materials / Processes / Testing Methods",
  "Material to Product Project",
  "Smart Textiles / Wearable Tech Experience",
  "Sustainability / Eco-friendly Materials Experience",
  "Quality Evaluation Approach",
  "Student Support Experience",
  "Cross-Team Collaboration Approach",
  "Textile Innovation Lab Vision",
  "Personality Fit",
  "Joining Time",
  "Resume Link"
];

function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error('Sheet not found: "' + SHEET_NAME + '"');
    ensureHeaders_(sheet);

    const contents = e && e.postData && e.postData.contents ? e.postData.contents : null;
    if (!contents) throw new Error("Missing POST body");

    const data = JSON.parse(contents);
    const resumeLink = saveResume_(data.resume);

    const row = [
      new Date(),
      safeString_(data.fullName),
      safeString_(data.email),
      safeString_(data.phone),
      safeString_(data.location),
      safeString_(data.linkedin),
      safeString_(data.gender),
      safeString_(data.qualification),
      safeString_(data.year),
      safeString_(data.status),
      safeString_(data.handsOnExperience),
      safeString_(data.materialsProcesses),
      safeString_(data.materialToProductProject),
      safeString_(data.smartTextilesExp),
      safeString_(data.sustainabilityExp),
      safeString_(data.qualityEvaluation),
      safeString_(data.studentSupportExp),
      safeString_(data.collaborationApproach),
      safeString_(data.labVision),
      safeString_(data.personalityFit),
      safeString_(data.joiningTime),
      resumeLink
    ];

    sheet.appendRow(row);

    return jsonResponse_({ status: "success", message: "Saved to sheet" });
  } catch (error) {
    return jsonResponse_({ status: "error", message: String(error) });
  }
}

function saveResume_(resume) {
  if (!resume || !resume.data) return "";
  try {
    const bytes = Utilities.base64Decode(resume.data);
    const blob = Utilities.newBlob(
      bytes,
      safeString_(resume.type || "application/octet-stream"),
      safeString_(resume.name || "resume")
    );
    const folder = getUploadFolder_();
    const file = folder.createFile(blob);
    return file.getUrl();
  } catch (error) {
    return "Upload failed: " + String(error);
  }
}

function getUploadFolder_() {
  const folderId = safeString_(DRIVE_FOLDER_ID);
  if (folderId && folderId.indexOf("PASTE_") !== 0) {
    return DriveApp.getFolderById(folderId);
  }
  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
}

function safeString_(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
