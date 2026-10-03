const APP_PIN = 'React@PBL'; // Only requests with this PIN or authorized emails will be processed

const ALLOWED_EMAILS = [
  'brathikan@kct.ac.in',
  'krisnan.k.react@kct.ac.in',
  'krishnan.k.react@kct.ac.in',
  'suganya.r.react@kct.ac.in',
  'mohanraj.sg.sci@kct.ac.in',
  'mahalakshmi.r.sci@kct.ac.in',
  'rathina.k.sci@kct.ac.in',
  'anitha.n.sci@kct.ac.in',
  'react@kct.ac.in'
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const submittedEmail = (data.submittedBy || data.facultyEmail || '').trim().toLowerCase();
    const isPinValid = (data.pin === APP_PIN);
    const isEmailValid = ALLOWED_EMAILS.includes(submittedEmail);
    
    // Authentication Check
    if (!isPinValid && !isEmailValid) {
      return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": "Unauthorized: Access denied" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const date = data.date;
    const period = data.period;
    const cluster = data.cluster || '';
    const records = data.records;
    
    const sheetName = 'Attendance_Logs';
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(sheetName);
    
    if (!sheet) {
      sheet = spreadsheet.insertSheet(sheetName);
      sheet.appendRow(['Timestamp', 'Date', 'Day', 'Period', 'Cluster', 'Roll Number', 'Name', 'Department', 'Status', 'Submitted By']);
    }
    
    const timestamp = new Date();
    const day = getDayName(date);
    
    // Prepare rows for bulk insert
    const rows = records.map(record => [
      timestamp,
      date,
      day,
      period,
      cluster,
      record.rollNo,
      record.name,
      record.dept || record.department || '',
      record.status,
      submittedEmail || 'Faculty'
    ]);
    
    // Append all rows at once for better performance
    if (rows.length > 0) {
      sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ "status": "success", "message": "Attendance saved successfully" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const pin = e.parameter.pin;
    const email = (e.parameter.email || '').trim().toLowerCase();
    const isPinValid = (pin === APP_PIN);
    const isEmailValid = ALLOWED_EMAILS.includes(email);

    // Authentication Check
    if (!isPinValid && !isEmailValid) {
      return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": "Unauthorized: Access denied" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheetName = 'Attendance_Logs';
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = sheet.getDataRange().getValues();
    
    return ContentService.createTextOutput(JSON.stringify(data))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getDayName(dateString) {
  const date = new Date(dateString);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()];
}
