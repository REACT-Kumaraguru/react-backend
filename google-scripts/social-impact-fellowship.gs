/**
 * RIACT - Social Impact Fellowship application receiver.
 *
 * Deploy as a Google Apps Script Web app:
 * - Execute as: Me
 * - Who has access: Anyone
 *
 * Paste the deployed Web App URL into frontend/src/api/googleFormApi.js as SIF_WEBAPP_URL.
 * This script can be bound to the Google Sheet where submissions should be stored.
 */

const SPREADSHEET_ID = "1TxHhUf27YdQFGsON3ZsVTvaRr9xhdwmy19omrA8BxBA";
const SHEET_NAME = "Social Impact Fellowship";

// ── Per-document Drive folders ─────────────────────────────────────────────
// Each upload type is stored in its own folder for easier sorting.
// Paste the folder ID (the long string in the folder's URL after /folders/).
//   Identity Document folder  → identity uploads
//   Resume folder             → resume/CV uploads
const IDENTITY_FOLDER_ID = "PASTE_IDENTITY_DOCUMENT_FOLDER_ID_HERE";
const RESUME_FOLDER_ID = "PASTE_RESUME_FOLDER_ID_HERE";

// Maps each upload column to the folder it should be saved in.
const UPLOAD_FOLDER_BY_COLUMN = {
  "Personal Information - Upload identity document (PDF/JPG)": IDENTITY_FOLDER_ID,
  "Educational Background - Upload resume": RESUME_FOLDER_ID
};

// Fallback folder — used only if a per-document folder ID above is left blank,
// or for any upload not listed in UPLOAD_FOLDER_BY_COLUMN.
// Leave blank to let the script create/use a folder named DRIVE_FOLDER_NAME in My Drive.
const DRIVE_FOLDER_ID = "1bAe2wpVYdTGjKEJHlpd-aqeNpO3rtmoL";
const DRIVE_FOLDER_NAME = "Social Impact Fellowship Uploads";

const HEADERS = [
  "Submitted At",
  "Personal Information - First name",
  "Personal Information - Last name (as per official documents)",
  "Personal Information - Gender",
  "Personal Information - Date of birth",
  "Personal Information - Nationality",
  "Personal Information - Address",
  "Personal Information - Current city",
  "Personal Information - State/Province",
  "Personal Information - Country",
  "Personal Information - Email address",
  "Personal Information - Mobile number (with country code)",
  "Personal Information - LinkedIn profile URL",
  "Personal Information - Government ID type",
  "Personal Information - ID number",
  "Personal Information - Upload identity document (PDF/JPG)",
  "Educational Background - Applicant category",
  "Educational Background - Degree name",
  "Educational Background - Major/Specialization",
  "Educational Background - Institution/University name",
  "Educational Background - Country",
  "Educational Background - Year of graduation",
  "Educational Background - CGPA/GPA",
  "Educational Background - Maximum scale (4/5/10/etc.)",
  "Educational Background - Percentage equivalent",
  "Educational Background - Upload resume",
  "Educational Background - Organization/Workplace name",
  "Educational Background - Designation/Role",
  "Educational Background - Industry/Sector",
  "Educational Background - Years of experience",
  "Educational Background - Key responsibilities",
  "Social Impact Experience - Describe any experience working in NGOs, community projects, volunteering, social enterprises, or government initiatives",
  "Fellowship Motivation - Why are you applying for the Social Impact Fellowship?",
  "Fellowship Motivation - What social problem are you most passionate about solving?",
  "Fellowship Motivation - Which sectors interest you most? (Select up to 3)",
  "Fellowship Motivation - What do you hope to achieve by the end of the fellowship?",
  "Problem Statement - Describe a social issue you want to work on.",
  "Problem Statement - Who is affected by this issue?",
  "Problem Statement - What evidence or observations led you to identify this problem?",
  "Problem Statement - Proposed solution",
  "Problem Statement - Current stage",
  "Problem Statement - Have you previously worked on this problem?",
  "Problem Statement - Describe your work and outcomes",
  "Leadership - Have you led a team or initiative?",
  "Leadership - Project name",
  "Leadership - Team size",
  "Leadership - Your role",
  "Leadership - Outcome",
  "Leadership - Describe a time you created positive impact in your community.",
  "Leadership - Extracurricular activities",
  "Leadership - Extracurricular activities - Other detail",
  "Skills Assessment - Technical skills (select all that apply)",
  "Skills Assessment - Soft skills (select all that apply)",
  "Declaration - I certify that all information provided is accurate and complete.",
  "Declaration - I understand that providing false information may result in disqualification.",
  "Declaration - I agree to the fellowship terms and conditions.",
  "Declaration - I consent to the processing of my data for admission purposes.",
  "Declaration - Full name",
  "Declaration - Date",
  "Declaration - Place"
];

const ARRAY_FALLBACKS = {
  "Fellowship Motivation - Which sectors interest you most? (Select up to 3)": "sectorInterests",
  "Leadership - Extracurricular activities": "extracurricularActivities",
  "Skills Assessment - Technical skills (select all that apply)": "technicalSkills",
  "Skills Assessment - Soft skills (select all that apply)": "softSkillRatings"
};

const DECLARATION_COLUMNS = {
  "Declaration - I certify that all information provided is accurate and complete.": "accurate",
  "Declaration - I understand that providing false information may result in disqualification.": "false_info",
  "Declaration - I agree to the fellowship terms and conditions.": "terms",
  "Declaration - I consent to the processing of my data for admission purposes.": "consent"
};

const SIGNATURE_COLUMNS = {
  "Declaration - Full name": "name",
  "Declaration - Date": "date",
  "Declaration - Place": "place"
};

function setup() {
  const sheet = getOrCreateSheet_();
  ensureHeaders_(sheet);
  // Resolve every configured folder so any bad ID / missing access fails loudly here.
  const cache = {};
  const identity = getFolderForColumn_("Personal Information - Upload identity document (PDF/JPG)", cache);
  const resume = getFolderForColumn_("Educational Background - Upload resume", cache);
  return "Setup complete. Identity → " + identity.getName() + " | Resume → " + resume.getName();
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);
    const cache = {};
    const identityFolder = getFolderForColumn_("Personal Information - Upload identity document (PDF/JPG)", cache);
    const resumeFolder = getFolderForColumn_("Educational Background - Upload resume", cache);

    return jsonResponse_({
      status: "ok",
      message: "Social Impact Fellowship Web App is connected",
      sheetName: SHEET_NAME,
      identityFolderName: identityFolder.getName(),
      resumeFolderName: resumeFolder.getName(),
      headerCount: HEADERS.length
    });
  } catch (error) {
    return jsonResponse_({ status: "error", message: String(error) });
  }
}

function doOptions() {
  return jsonResponse_({ status: "ok" });
}

function doPost(e) {
  try {
    const contents = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!contents) throw new Error("Missing POST body");

    const data = JSON.parse(contents);
    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    const documentLinks = saveDocuments_(data.documents || {}, data);
    const row = HEADERS.map(function (header) {
      return valueForHeader_(header, data, documentLinks);
    });

    sheet.appendRow(row);
    return jsonResponse_({ status: "success", message: "Saved to Google Sheet" });
  } catch (error) {
    return jsonResponse_({ status: "error", message: String(error) });
  }
}

function valueForHeader_(header, data, documentLinks) {
  if (header === "Submitted At") return new Date();
  if (documentLinks[header]) return documentLinks[header];

  const fields = data.fields || {};
  const radioGroups = data.radioGroups || {};
  const checkboxGroups = data.checkboxGroups || {};
  const fileNames = data.fileNames || {};

  if (Object.prototype.hasOwnProperty.call(fields, header)) return safeString_(fields[header]);
  if (Object.prototype.hasOwnProperty.call(radioGroups, header)) return safeString_(radioGroups[header]);
  if (Object.prototype.hasOwnProperty.call(checkboxGroups, header)) return joinArray_(checkboxGroups[header]);
  if (Object.prototype.hasOwnProperty.call(fileNames, header)) return safeString_(fileNames[header]);

  if (ARRAY_FALLBACKS[header]) return joinArray_(data[ARRAY_FALLBACKS[header]]);
  if (DECLARATION_COLUMNS[header]) return data.declarations && data.declarations[DECLARATION_COLUMNS[header]] ? "Yes" : "No";
  if (SIGNATURE_COLUMNS[header]) return data.signature ? safeString_(data.signature[SIGNATURE_COLUMNS[header]]) : "";

  return "";
}

function saveDocuments_(documents, data) {
  const documentLinks = {};
  const folderCache = {};

  Object.keys(documents).forEach(function (columnName) {
    try {
      const upload = documents[columnName];
      if (!upload || !upload.data) return;

      const folder = getFolderForColumn_(columnName, folderCache);
      const bytes = Utilities.base64Decode(upload.data);
      const blob = Utilities.newBlob(
        bytes,
        safeString_(upload.mimeType || upload.type || "application/octet-stream"),
        buildUploadFileName_(upload.name, data)
      );
      const file = folder.createFile(blob);
      documentLinks[columnName] = file.getUrl();
    } catch (error) {
      documentLinks[columnName] = "Upload failed: " + String(error);
    }
  });

  return documentLinks;
}

// Resolves the destination folder for a given upload column.
// Uses the per-document folder when its ID is set, otherwise the fallback folder.
// Folders are cached per request so the same folder is fetched only once.
function getFolderForColumn_(columnName, cache) {
  const targetId = safeString_(UPLOAD_FOLDER_BY_COLUMN[columnName]);
  const isValidId = targetId && targetId.indexOf("PASTE_") !== 0;
  const cacheKey = isValidId ? targetId : "__default__";

  if (cache[cacheKey]) return cache[cacheKey];

  const folder = isValidId ? DriveApp.getFolderById(targetId) : getUploadFolder_();
  cache[cacheKey] = folder;
  return folder;
}

function buildUploadFileName_(originalName, data) {
  const timeZone = Session.getScriptTimeZone() || "Asia/Kolkata";
  const stamp = Utilities.formatDate(new Date(), timeZone, "yyyyMMdd-HHmmss");
  const applicantName = safeFileName_(getApplicantName_(data) || "Applicant");
  const fileName = safeFileName_(originalName || "upload");
  return stamp + " - " + applicantName + " - " + fileName;
}

function getApplicantName_(data) {
  const fields = data.fields || {};
  const firstName = safeString_(fields["Personal Information - First name"]);
  const lastName = safeString_(fields["Personal Information - Last name (as per official documents)"]);
  const signatureName = data.signature ? safeString_(data.signature.name) : "";
  return safeString_((firstName + " " + lastName).trim() || signatureName);
}

function getUploadFolder_() {
  const folderId = safeString_(DRIVE_FOLDER_ID);
  if (folderId) return DriveApp.getFolderById(folderId);

  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getMaxColumns() < HEADERS.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), HEADERS.length - sheet.getMaxColumns());
  }

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  if (sheet.getMaxColumns() > HEADERS.length) {
    sheet.getRange(1, HEADERS.length + 1, 1, sheet.getMaxColumns() - HEADERS.length).clearContent();
  }
  sheet.setFrozenRows(1);
}

function joinArray_(value) {
  return Array.isArray(value) ? value.map(function (item) { return safeString_(item); }).filter(Boolean).join(", ") : safeString_(value);
}

function safeFileName_(value) {
  return safeString_(value)
    .replace(/[\\/:*?"<>|#%{}~&]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 150);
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
