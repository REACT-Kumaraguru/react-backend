/**
 * REACT - Hostel Hackathon registration form.
 *
 * Setup:
 * 1. Copy the ID from the destination Google Sheet URL and paste it into
 *    SPREADSHEET_ID below. The ID is between /d/ and /edit in the URL.
 * 2. Paste this file's contents into Google Apps Script and save it.
 * 3. Run setupSheet once from the Apps Script editor and authorize access.
 * 4. Deploy -> New deployment -> Web app.
 * 5. Execute as: Me. Who has access: Anyone.
 * 6. Paste the deployment URL into WEB_APP_URL in
 *    frontend/public/hostel-hackathon.html.
 */

const SPREADSHEET_ID = "1yg_RlnrFS5VRSluXyJbh7IAVg_2PvkyLl2iKiCzscVM";
const SHEET_NAME = "Hostel Hackathon";
const MIN_TEAMMATES = 2;
const MAX_TEAMMATES = 4;
const SCHEMA_VERSION = "required-hostel-and-team-v3";

const HEADERS = [
  "Submitted At",
  "Lead's Name",
  "Lead's Role Number",
  "Department",
  "Stream",
  "Year of Study",
  "Hostel Block Name",
  "Room Number",
  "Phone",
  "Email",
  "Team Name",
  "Teammate 1 Name",
  "Teammate 1 Roll Number",
  "Teammate 1 Department",
  "Teammate 2 Name",
  "Teammate 2 Roll Number",
  "Teammate 2 Department",
  "Teammate 3 Name",
  "Teammate 3 Roll Number",
  "Teammate 3 Department",
  "Teammate 4 Name",
  "Teammate 4 Roll Number",
  "Teammate 4 Department",
  "Idea / Problem Area",
  "Hostel"
];

const REQUIRED_FIELDS = [
  "name",
  "roll",
  "dept",
  "stream",
  "year",
  "hostel",
  "hostelType",
  "room",
  "phone",
  "email",
  "team",
  "idea"
];

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(30000);

    const data = parseRequest_(e);
    validateRequiredFields_(data);
    if (["Boys hostel", "Girls hostel"].indexOf(safeString_(data.hostelType)) === -1) {
      throw new Error("Please select Boys hostel or Girls hostel.");
    }
    if (typeof data.email !== "string" || !/^[^\s@]+@(kct|kclas)\.ac\.in$/i.test(data.email.trim())) {
      throw new Error("Please use a valid @kct.ac.in or @kclas.ac.in email address.");
    }
    validateTeammates_(data.teammates);

    const sheet = getOrCreateSheet_();

    const teammateCells = teammateCells_(data.teammates);

    sheet.appendRow([
      new Date(),
      safeCell_(data.name),
      safeCell_(data.roll),
      safeCell_(data.dept),
      safeCell_(data.stream),
      safeCell_(data.year),
      safeCell_(data.hostel),
      safeCell_(data.room),
      safeCell_(data.phone),
      safeCell_(data.email),
      safeCell_(data.team),
      teammateCells[0],
      teammateCells[1],
      teammateCells[2],
      teammateCells[3],
      teammateCells[4],
      teammateCells[5],
      teammateCells[6],
      teammateCells[7],
      teammateCells[8],
      teammateCells[9],
      teammateCells[10],
      teammateCells[11],
      safeCell_(data.idea),
      safeCell_(data.hostelType)
    ]);

    return jsonResponse_({
      status: "success",
      message: "Registration saved successfully.",
      schemaVersion: SCHEMA_VERSION
    });
  } catch (error) {
    return jsonResponse_({
      status: "error",
      message: error && error.message ? error.message : String(error)
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function doGet() {
  try {
    const sheet = getOrCreateSheet_();
    return jsonResponse_({
      status: "ok",
      message: "Hostel Hackathon registration endpoint is running.",
      schemaVersion: SCHEMA_VERSION,
      spreadsheetUrl: sheet.getParent().getUrl(),
      sheetName: sheet.getName()
    });
  } catch (error) {
    return jsonResponse_({
      status: "error",
      message: error && error.message ? error.message : String(error),
      schemaVersion: SCHEMA_VERSION
    });
  }
}

/** Run this once from the Apps Script editor before deploying. */
function setupSheet() {
  const sheet = getOrCreateSheet_();
  Logger.log("Ready: " + sheet.getParent().getUrl() + "#gid=" + sheet.getSheetId());
}

function getOrCreateSheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID === "PASTE_YOUR_SPREADSHEET_ID_HERE") {
    throw new Error("Set SPREADSHEET_ID at the top of the script before using the form.");
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID.trim());
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  ensureHeaders_(sheet);
  return sheet;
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

function validateTeammates_(teammates) {
  if (!Array.isArray(teammates) || teammates.length < MIN_TEAMMATES || teammates.length > MAX_TEAMMATES) {
    throw new Error("A registration must include between 2 and 4 teammates.");
  }

  teammates.forEach(function (teammate, index) {
    if (!teammate || !safeString_(teammate.name) || !safeString_(teammate.roll) || !safeString_(teammate.dept)) {
      throw new Error("Teammate " + (index + 1) + " must include a name, roll number, and department.");
    }
  });
}

function ensureHeaders_(sheet) {
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function teammateCells_(teammates) {
  const cells = [];

  for (let index = 0; index < MAX_TEAMMATES; index++) {
    const teammate = teammates[index] || {};
    cells.push(
      safeCell_(teammate.name),
      safeCell_(teammate.roll),
      safeCell_(teammate.dept)
    );
  }

  return cells;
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
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
