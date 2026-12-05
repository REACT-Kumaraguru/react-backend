/**
 * RIACT - The Engineer's Frame '26 photography contest receiver.
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "The Engineer's Frame '26 — Responses").
 * 2. Open it -> Extensions -> Apps Script, delete any starter code and paste
 *    this whole file in, save.
 * 3. Create (or pick) the Google Drive folder that should hold the uploaded
 *    photos, copy its ID from the folder's URL (the string after /folders/),
 *    and paste it into DRIVE_FOLDER_ID below. Leave it as-is (starting with
 *    "PASTE_") to instead auto-create/reuse a folder named DRIVE_FOLDER_NAME
 *    in "My Drive". Both the final JPEG and the original RAW file for each
 *    entry are uploaded into this same folder.
 * 4. Run setupSheet once from the Apps Script editor (select it in the
 *    function dropdown, click Run) and authorize access. Re-running/
 *    redeploying after this update will prompt you to re-authorize, since
 *    the script now also calls Drive's REST API directly (UrlFetchApp) to
 *    relay chunked uploads — this is expected, click Allow.
 * 5. Deploy -> New deployment -> Web app.
 *      Execute as: Me
 *      Who has access: Anyone
 * 6. Copy the deployed /exec URL and paste it into WEB_APP_URL in
 *    frontend/public/the-engineers-frame.html.
 *
 * This script must be BOUND to the Sheet (created via Extensions -> Apps
 * Script, not script.google.com -> New project), so it can use
 * getActiveSpreadsheet().
 *
 * Upload architecture: large files (especially camera RAW files, which can
 * run to 50-100MB+) are NOT sent to this script in one request — a single
 * base64 JSON body that big can silently hang against Apps Script's
 * undocumented request-size ceiling, with no error ever returned. Instead,
 * the browser sends each file in small chunks (~6-8MB) via repeated
 * doPost calls, and this script relays each chunk into a Google Drive
 * "resumable upload" session using its own OAuth token (ScriptApp.
 * getOAuthToken()). That token never leaves the server — the browser only
 * ever talks to this Apps Script endpoint, never directly to Drive's API —
 * which keeps a broad-scope Drive token from ever being exposed to public
 * participants. See handleStartUpload_ / handleUploadChunk_ /
 * handleFinalize_ below for the three-step flow.
 */

const SHEET_NAME = "Submissions";
const DRIVE_FOLDER_ID = "PASTE_YOUR_DRIVE_FOLDER_ID_HERE";
const DRIVE_FOLDER_NAME = "The Engineer's Frame '26 — Photos";
const MAX_JPEG_BYTES = 15 * 1024 * 1024;
const MAX_RAW_BYTES = 100 * 1024 * 1024;
const RAW_EXTS = ["jpg", "jpeg", "png", "cr2", "cr3", "nef", "nrw", "arw", "srf", "sr2", "dng", "orf", "rw2", "raf", "pef", "srw", "x3f"];
const NAMED_INSTITUTIONS = ["KCT", "KCLAS", "KCTBS", "KIA"];
const UPLOAD_SESSION_TTL_SECONDS = 3600;

const HEADERS = [
  "Submitted At",
  "Full Name",
  "Mobile Number",
  "Email Address",
  "Institution",
  "Roll Number",
  "Photograph Title",
  "Description / Story",
  "Declarations Confirmed",
  "JPEG File Name",
  "JPEG Drive Link",
  "RAW File Name",
  "RAW Drive Link"
];

const REQUIRED_FIELDS = ["name", "mobile", "email", "institution", "title", "story"];

function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    return jsonResponse_({
      status: "ok",
      message: "The Engineer's Frame '26 submission endpoint is running.",
      spreadsheetUrl: sheet.getParent().getUrl(),
      sheetName: sheet.getName()
    });
  } catch (error) {
    return jsonResponse_({ status: "error", message: error && error.message ? error.message : String(error) });
  }
}

function doPost(e) {
  try {
    const data = parseRequest_(e);
    switch (data.action) {
      case "startUpload":
        return handleStartUpload_(data);
      case "uploadChunk":
        return handleUploadChunk_(data);
      case "finalize":
        return handleFinalize_(data);
      default:
        throw new Error("Unknown or missing action.");
    }
  } catch (error) {
    return jsonResponse_({ status: "error", message: error && error.message ? error.message : String(error) });
  }
}

/**
 * Step 1: validate the entry, open a Drive resumable-upload session per
 * file, and stash both sessions + the form fields in a short-lived cache
 * entry keyed by a fresh uploadId. Nothing but metadata is transferred yet.
 */
function handleStartUpload_(data) {
  validateRequiredFields_(data);
  if (!data.declarations) {
    throw new Error("All declarations must be confirmed before submitting.");
  }

  const institution = safeString_(data.institution);
  const isNamedInstitution = NAMED_INSTITUTIONS.indexOf(institution) > -1;
  let institutionValue, rollValue;
  if (institution === "Others") {
    institutionValue = safeString_(data.institutionOther);
    if (!institutionValue) throw new Error("Enter your college or organisation name.");
    rollValue = "";
  } else if (isNamedInstitution) {
    institutionValue = institution;
    rollValue = safeString_(data.roll);
    if (!rollValue) throw new Error("Enter your roll number.");
  } else {
    throw new Error("Select a valid institution.");
  }

  const jpegMeta = data.jpeg;
  const rawMeta = data.raw;
  if (!jpegMeta || !safeString_(jpegMeta.name) || !jpegMeta.size) {
    throw new Error("Missing final photo file metadata.");
  }
  if (!rawMeta || !safeString_(rawMeta.name) || !rawMeta.size) {
    throw new Error("Missing original file metadata.");
  }
  if (!isJpegFileName_(jpegMeta.name)) {
    throw new Error("The final photo must be a JPG, JPEG or PNG file.");
  }
  if (jpegMeta.size > MAX_JPEG_BYTES) {
    throw new Error("The final photo is " + mbLabel_(jpegMeta.size) + ", which is over the " + mbLabel_(MAX_JPEG_BYTES) + " limit.");
  }
  if (!isRawFileName_(rawMeta.name)) {
    throw new Error("The original file must be a JPEG, JPG, PNG, or recognized camera RAW format (CR2, CR3, NEF, ARW, DNG, etc.).");
  }
  if (rawMeta.size > MAX_RAW_BYTES) {
    throw new Error("The original file is " + mbLabel_(rawMeta.size) + ", which is over the " + mbLabel_(MAX_RAW_BYTES) + " limit.");
  }

  const baseName = fileBaseName_(data.name, data.title);
  const jpegFileName = baseName + ".jpg";
  const rawFileName = baseName + "_RAW" + rawExtension_(rawMeta);

  const jpegSessionUri = initiateDriveSession_(jpegFileName, safeString_(jpegMeta.type) || "image/jpeg", jpegMeta.size);
  const rawSessionUri = initiateDriveSession_(rawFileName, safeString_(rawMeta.type) || "application/octet-stream", rawMeta.size);

  const uploadId = Utilities.getUuid();
  saveUploadState_(uploadId, {
    form: {
      name: data.name,
      mobile: data.mobile,
      email: data.email,
      institution: institutionValue,
      roll: rollValue,
      title: data.title,
      story: data.story,
      declarations: !!data.declarations
    },
    files: {
      jpeg: { sessionUri: jpegSessionUri, bytesUploaded: 0, totalBytes: jpegMeta.size, fileName: jpegFileName, driveFileId: null },
      raw: { sessionUri: rawSessionUri, bytesUploaded: 0, totalBytes: rawMeta.size, fileName: rawFileName, driveFileId: null }
    }
  });

  return jsonResponse_({ status: "success", uploadId: uploadId });
}

/**
 * Step 2 (called repeatedly, once per chunk): decode one base64 chunk and
 * relay it to the Drive session's Content-Range endpoint. Returns whether
 * the file is complete yet, and — once it is — the finished Drive file id.
 */
function handleUploadChunk_(data) {
  if (!safeString_(data.uploadId) || !safeString_(data.fileKey) || !safeString_(data.chunk)) {
    throw new Error("Malformed chunk request.");
  }
  if (data.fileKey !== "jpeg" && data.fileKey !== "raw") {
    throw new Error("Unknown fileKey: " + data.fileKey);
  }

  const state = loadUploadState_(data.uploadId);
  if (!state) {
    throw new Error("Upload session not found or expired. Please start the submission again.");
  }

  const fileState = state.files[data.fileKey];
  if (fileState.driveFileId) {
    return jsonResponse_({ status: "success", done: true, bytesUploaded: fileState.bytesUploaded, fileId: fileState.driveFileId });
  }

  const bytes = Utilities.base64Decode(data.chunk);
  const start = fileState.bytesUploaded;
  const end = start + bytes.length - 1;
  const total = fileState.totalBytes;

  const response = UrlFetchApp.fetch(fileState.sessionUri, {
    method: "put",
    headers: { "Content-Range": "bytes " + start + "-" + end + "/" + total },
    payload: bytes,
    muteHttpExceptions: true
  });
  const code = response.getResponseCode();

  if (code === 308) {
    fileState.bytesUploaded = end + 1;
    saveUploadState_(data.uploadId, state);
    return jsonResponse_({ status: "success", done: false, bytesUploaded: fileState.bytesUploaded });
  }

  if (code === 200 || code === 201) {
    const fileResource = JSON.parse(response.getContentText());
    fileState.bytesUploaded = total;
    fileState.driveFileId = fileResource.id;
    saveUploadState_(data.uploadId, state);
    return jsonResponse_({ status: "success", done: true, bytesUploaded: total, fileId: fileResource.id });
  }

  throw new Error("Drive rejected part of the " + data.fileKey.toUpperCase() + " upload (HTTP " + code + "): " + response.getContentText());
}

/**
 * Step 3: both files are fully uploaded to Drive — share them and write the
 * sheet row. This is the only part that needs the lock, and it's fast.
 */
function handleFinalize_(data) {
  if (!safeString_(data.uploadId)) {
    throw new Error("Missing uploadId.");
  }
  const state = loadUploadState_(data.uploadId);
  if (!state) {
    throw new Error("Upload session not found or expired. Please start the submission again.");
  }

  const jpegFile = state.files.jpeg;
  const rawFile = state.files.raw;
  if (!jpegFile.driveFileId) throw new Error("The JPEG upload did not finish.");
  if (!rawFile.driveFileId) throw new Error("The RAW upload did not finish.");

  const jpegLink = finalizeDriveFile_(jpegFile.driveFileId);
  const rawLink = finalizeDriveFile_(rawFile.driveFileId);

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      safeCell_(state.form.name),
      safeCell_(state.form.mobile),
      safeCell_(state.form.email),
      safeCell_(state.form.institution),
      safeCell_(state.form.roll),
      safeCell_(state.form.title),
      safeCell_(state.form.story),
      state.form.declarations ? "Yes" : "No",
      safeCell_(jpegFile.fileName),
      jpegLink,
      safeCell_(rawFile.fileName),
      rawLink
    ]);
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }

  clearUploadState_(data.uploadId);

  return jsonResponse_({ status: "success", message: "Entry saved successfully.", jpegUrl: jpegLink, rawUrl: rawLink });
}

function finalizeDriveFile_(fileId) {
  const file = DriveApp.getFileById(fileId);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return file.getUrl();
}

/** Opens a Drive v3 resumable-upload session and returns its session URI. */
function initiateDriveSession_(fileName, mimeType, totalBytes) {
  const folder = getUploadFolder_();
  const token = ScriptApp.getOAuthToken();
  const response = UrlFetchApp.fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable", {
    method: "post",
    contentType: "application/json; charset=UTF-8",
    headers: {
      Authorization: "Bearer " + token,
      "X-Upload-Content-Type": mimeType,
      "X-Upload-Content-Length": String(totalBytes)
    },
    payload: JSON.stringify({ name: fileName, parents: [folder.getId()] }),
    muteHttpExceptions: true
  });

  const code = response.getResponseCode();
  if (code !== 200) {
    throw new Error("Could not start a Drive upload session (HTTP " + code + "): " + response.getContentText());
  }
  const headers = response.getHeaders();
  const location = headers["Location"] || headers["location"];
  if (!location) {
    throw new Error("Drive did not return an upload session URL.");
  }
  return location;
}

/** Run this once from the Apps Script editor before deploying. */
function setupSheet() {
  const sheet = getOrCreateSheet_();
  Logger.log("Ready: " + sheet.getParent().getUrl() + "#gid=" + sheet.getSheetId());
}

/**
 * Run this once from the editor (select it in the function dropdown, click
 * Run) to trigger the permission prompt for UrlFetchApp/external requests.
 * setupSheet alone won't do it — Apps Script only asks for a scope the
 * first time a function actually calls that API, and setupSheet never
 * touches UrlFetchApp. This makes a single harmless, read-only Drive API
 * call purely to force that consent screen to appear.
 */
function authorizeExternalRequests() {
  const token = ScriptApp.getOAuthToken();
  const response = UrlFetchApp.fetch("https://www.googleapis.com/drive/v3/about?fields=user", {
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true
  });
  Logger.log("Status: " + response.getResponseCode());
  Logger.log(response.getContentText());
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

/** EF26_[ParticipantName]_[Title] — sanitized, ready for a file extension to be appended. */
function fileBaseName_(name, title) {
  const slug = function (value) {
    return safeString_(value).replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "_");
  };
  return "EF26_" + slug(name) + "_" + slug(title);
}

function rawExtension_(photo) {
  const originalName = safeString_(photo && photo.name);
  const match = originalName.match(/\.[^.]+$/);
  return match ? match[0].toLowerCase() : "";
}

function isJpegFileName_(name) {
  return /\.(jpe?g|png)$/i.test(safeString_(name));
}

function isRawFileName_(name) {
  const ext = safeString_(name).split(".").pop().toLowerCase();
  return RAW_EXTS.indexOf(ext) > -1;
}

function mbLabel_(bytes) {
  return Math.round(bytes / (1024 * 1024)) + " MB";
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

function saveUploadState_(uploadId, state) {
  CacheService.getScriptCache().put("upload_" + uploadId, JSON.stringify(state), UPLOAD_SESSION_TTL_SECONDS);
}

function loadUploadState_(uploadId) {
  const raw = CacheService.getScriptCache().get("upload_" + uploadId);
  return raw ? JSON.parse(raw) : null;
}

function clearUploadState_(uploadId) {
  CacheService.getScriptCache().remove("upload_" + uploadId);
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
