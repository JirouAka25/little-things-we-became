/**
 * The Little Things We Became — Google Sheets response inbox
 * Setup: create a Google Sheet, open Extensions > Apps Script, paste this file.
 * Deploy as a Web app, Execute as: Me, Who has access: Anyone.
 * Copy the Web app URL into index.html as window.RESPONSE_ENDPOINT.
 */
const SHEET_NAME = 'Crisilu Responses';
const ADMIN_KEY = 'CHANGE-THIS-TO-A-LONG-PRIVATE-PASSWORD';

function doPost(e) {
  const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  const keys = Object.keys(payload);
  if (sheet.getLastRow() === 0) sheet.appendRow(keys);
  const headers = sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(headers.map(h => payload[h] == null ? '' : String(payload[h])));
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const key = (e && e.parameter && e.parameter.key) || '';
  if (key !== ADMIN_KEY) {
    return ContentService.createTextOutput('Unauthorized').setMimeType(ContentService.MimeType.TEXT);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sheet ? sheet.getDataRange().getDisplayValues() : [];
  return ContentService.createTextOutput(JSON.stringify(values)).setMimeType(ContentService.MimeType.JSON);
}
