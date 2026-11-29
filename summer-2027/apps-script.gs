/**
 * Shared answers for the Big Family Holiday 2027 page.
 * Paste this into a Google Sheet: Extensions > Apps Script, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Answers land in a "Responses" tab you can read and tidy any time.
 */
const SHEET = "Responses";

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(["When", "Type", "Name", "Details (JSON)"]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const values = sheet_().getDataRange().getValues().slice(1);
  const rows = values.map(function (r) {
    let data = {};
    try { data = JSON.parse(r[3] || "{}"); } catch (e) {}
    return { ts: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), type: r[1], name: r[2], data: data };
  });
  return json_({ rows: rows });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    const type = body.type === "vote" ? "vote" : body.type === "dates" ? "dates" : null;
    const name = String(body.name || "").trim().slice(0, 40);
    if (!type || !name) return json_({ ok: false, error: "bad request" });
    const data = JSON.stringify(body.data || {}).slice(0, 2000);
    sheet_().appendRow([new Date(), type, name, data]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
