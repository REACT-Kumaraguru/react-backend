const APP_PIN = 'React@PBL'; // Only requests with this PIN will be processed

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Authentication Check
    if (data.pin !== APP_PIN) {
      return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": "Unauthorized: Invalid PIN" }))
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
      sheet.appendRow(['Timestamp', 'Date', 'Day', 'Period', 'Cluster', 'Roll Number', 'Name', 'Department', 'Status']);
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
      record.dept,
      record.status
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
    // Authentication Check
    if (e.parameter.pin !== APP_PIN) {
      return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": "Unauthorized: Invalid PIN" }))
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
