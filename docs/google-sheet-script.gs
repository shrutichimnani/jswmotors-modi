// Google Sheet script (Extensions > Apps Script) that saves website leads.
// Every form on the website is the same form; the purpose the visitor picks decides the tab:
//   Test Drive -> "Test Drive Leads", Pre-Reservation -> "Pre-Reservation Leads", Contact Us -> "Contact Us".
// After pasting this in: Deploy > Manage deployments > Edit > New version > Deploy, so the web address stays the same.
const CONTACT_TAB_ID = 0;       // "Contact Us"
const TEST_DRIVE_TAB_ID = 1001; // "Test Drive Leads"
const PRE_RESERVATION_TAB_ID = 1002; // "Pre-Reservation Leads"

// Where each lead came from, added after the tab's other columns.
//   Page: the page the form was sent on ("/combat" is the landing page). Form Source says which form: nav-popup is the pop-up from the header button, side-panel-popup from the red side panel.
//   Referrer: the website that sent the visitor. The UTM columns come from the tags in your ad and post links.
const ORIGIN = [
  ["Page", "page"], ["Referrer", "referrer"], ["UTM Source", "utmSource"], ["UTM Medium", "utmMedium"],
  ["UTM Campaign", "utmCampaign"], ["UTM Term", "utmTerm"], ["UTM Content", "utmContent"]
];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    if (data.purpose === "pre-reservation") {
      addLead(tab(PRE_RESERVATION_TAB_ID), data, [
        now, text(data.fullName), text(data.mobileNumber), text(data.email), text(data.formSource)
      ]);
    } else if (data.showroom) {
      // the test drive date is a new last column, so older rows stay lined up
      const sheet = tab(TEST_DRIVE_TAB_ID);
      heading(sheet, 7, "Test Drive Date");
      addLead(sheet, data, [
        now, text(data.fullName), text(data.mobileNumber), text(data.email), text(data.showroom), text(data.formSource), text(data.testDriveDate)
      ]);
    } else {
      // the form no longer asks for a city; email and message are new last columns
      const sheet = tab(CONTACT_TAB_ID);
      heading(sheet, 6, "Email");
      heading(sheet, 7, "Message");
      addLead(sheet, data, [
        now, text(data.fullName), text(data.mobileNumber), text(data.city), text(data.formSource), text(data.email), text(data.message)
      ]);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Adds one row: the lead's own columns, then where it came from.
function addLead(sheet, data, columns) {
  ORIGIN.forEach(([title], i) => heading(sheet, columns.length + 1 + i, title));
  sheet.appendRow(columns.concat(ORIGIN.map(([, key]) => text(data[key]))));
}

// These tabs are found by their ID, so renaming or reordering them is safe.
function tab(id) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets().find(s => s.getSheetId() === id);
  if (!sheet) throw new Error("Tab not found: " + id);
  return sheet;
}

// Adds a column heading if that cell is still empty.
function heading(sheet, column, title) {
  if (sheet.getMaxColumns() < column) sheet.insertColumnsAfter(sheet.getMaxColumns(), column - sheet.getMaxColumns());
  const cell = sheet.getRange(1, column);
  if (!cell.getValue()) cell.setValue(title);
}

// Stops anything typed into a form from running as a formula in the Sheet.
function text(value) {
  const s = String(value || "");
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
