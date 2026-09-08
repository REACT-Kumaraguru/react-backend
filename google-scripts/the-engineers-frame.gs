/**
 * REACT - The Engineer's Frame photography contest receiver.
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "The Engineer's Frame — Responses").
 * 2. Open it -> Extensions -> Apps Script, delete any starter code and paste
 *    this whole file in, save.
 * 3. Create (or pick) the Google Drive folder that should hold the uploaded
 *    photos, copy its ID from the folder's URL (the string after /folders/),
 *    and paste it into DRIVE_FOLDER_ID below. Leave it as-is (starting with
 *    "PASTE_") to instead auto-create/reuse a folder named DRIVE_FOLDER_NAME
 *    in "My Drive".
 * 4. Run setupSheet once from the Apps Script editor (select it in the
 *    function dropdown, click Run) and authorize access.
 * 5. Deploy -> New deployment -> Web app.
 *      Execute as: Me
 *      Who has access: Anyone
 * 6. Copy the deployed /exec URL and paste it into WEB_APP_URL in
 *    frontend/public/the-engineers-frame.html.
 *
 * This script must be BOUND to the Sheet (created via Extensions -> Apps
 * Script, not script.google.com -> New project), so it can use
 * getActiveSpreadsheet(). Each submitted photo is uploaded to the Drive
 * folder above and its link is written into the "Photo Drive Link" column.
 */

const SHEET_NAME = "Submissions";
const DRIVE_FOLDER_ID = "PASTE_YOUR_DRIVE_FOLDER_ID_HERE";
const DRIVE_FOLDER_NAME = "The Engineer's Frame — Photos";
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

const HEADERS = [
  "Submitted At",
  "Full Name",
  "Roll Number",
  "Institution",
  "Department / Program",
  "Year of Study",
  "Mobile Number",
  "Email Address",
  "Photograph Title",
  "Description / Story",
  "Declarations Confirmed",
  "Photo File Name",
  "Photo Drive Link"
];

const REQUIRED_FIELDS = ["name", "roll", "inst", "dept", "mobile", "email", "title", "story"];

function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    return jsonResponse_({
      status: "ok",
      message: "The Engineer's Frame submission endpoint is running.",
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

    const data = parseRequest_(e);
    validateRequiredFields_(data);
    if (!data.declarations) {
      throw new Error("All declarations must be confirmed before submitting.");
    }

    const photoLink = savePhoto_(data.photo, data.name, data.roll);

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      safeCell_(data.name),
      safeCell_(data.roll),
      safeCell_(data.inst),
      safeCell_(data.dept),
      safeCell_(data.year),
      safeCell_(data.mobile),
      safeCell_(data.email),
      safeCell_(data.title),
      safeCell_(data.story),
      data.declarations ? "Yes" : "No",
      safeCell_(data.photo && data.photo.name),
      photoLink
    ]);

    return jsonResponse_({ status: "success", message: "Entry saved successfully.", photoUrl: photoLink });
  } catch (error) {
    return jsonResponse_({ status: "error", message: error && error.message ? error.message : String(error) });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

/** Run this once from the Apps Script editor before deploying. */
function setupSheet() {
  const sheet = getOrCreateSheet_();
  Logger.log("Ready: " + sheet.getParent().getUrl() + "#gid=" + sheet.getSheetId());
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

function savePhoto_(photo, name, roll) {
  if (!photo || !photo.data) return "";

  const bytes = Utilities.base64Decode(photo.data);
  if (bytes.length > MAX_PHOTO_BYTES) {
    throw new Error("Photo exceeds the 8 MB upload limit.");
  }

  const contentType = safeString_(photo.type) || "image/jpeg";
  const originalName = safeString_(photo.name) || "photo.jpg";
  const fileName = [safeString_(name), safeString_(roll), originalName]
    .filter(Boolean)
    .join(" - ")
    .replace(/[\\/:*?"<>|]/g, "_");

  const blob = Utilities.newBlob(bytes, contentType, fileName);
  const folder = getUploadFolder_();
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return file.getUrl();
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

function parseRequest_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("Missing POST body.");
  }
  try {
    return JSON.parse(e.postData.contents);
  } catch (error) {
    throw new Error("The request body must contain valid JSON.");
  }
}

function validateRequiredFields_(data) {
  const missing = REQUIRED_FIELDS.filter(function (field) {
    return !safeString_(data[field]);
  });
  if (missing.length) {
    throw new Error("Missing required fields: " + missing.join(", "));
  }
  if (!data.photo || !data.photo.data) {
    throw new Error("A photograph is required.");
  }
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
