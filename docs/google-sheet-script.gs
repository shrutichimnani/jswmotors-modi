// Google Sheet script (Extensions > Apps Script) that saves website leads.
// Test drive leads (Combat and The Vision forms) go to their own tab; Contact Us leads go to the original tab.
const CONTACT_TAB_ID = 0;       // "Sheet1"
const TEST_DRIVE_TAB_ID = 1001; // "Test Drive Leads"

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (data.showroom) {
      tab(TEST_DRIVE_TAB_ID).appendRow([
        new Date(), text(data.fullName), text(data.mobileNumber), text(data.email), text(data.showroom), text(data.formSource)
      ]);
    } else {
      tab(CONTACT_TAB_ID).appendRow([
        new Date(), text(data.fullName), text(data.mobileNumber), text(data.city), text(data.formSource)
      ]);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Tabs are found by their ID, so renaming or reordering them is safe.
function tab(id) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets().find(s => s.getSheetId() === id);
  if (!sheet) throw new Error("Tab not found: " + id);
  return sheet;
}

// Stops anything typed into a form from running as a formula in the Sheet.
function text(value) {
  const s = String(value || "");
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
