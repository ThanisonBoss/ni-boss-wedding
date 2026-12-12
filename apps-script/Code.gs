// Run once from the Apps Script editor. Keep these properties private.
function setup() {
  const props = PropertiesService.getScriptProperties();
  const existing = props.getProperty('SHEET_ID');
  if (existing) {
    console.log(SpreadsheetApp.openById(existing).getUrl());
    return;
  }
  const book = SpreadsheetApp.create('Ni & Boss · RSVP');
  book.setSpreadsheetTimeZone('Asia/Bangkok');
  const list = book.getSheets()[0].setName('RSVP');
  list.getRange('A1:F1').setValues([['เวลาตอบรับ (ไทย)','ชื่อ','ผู้ใหญ่','เด็ก','รวม','รหัสคำตอบ']])
    .setBackground('#52613f').setFontColor('#ffffff').setFontWeight('bold');
  list.setFrozenRows(1);
  list.setColumnWidth(1,185).setColumnWidth(2,250).setColumnWidths(3,3,90);
  list.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm:ss');
  list.getRange('B2:B').setNumberFormat('@').setWrap(true);
  list.hideColumns(6);
  const summary = book.insertSheet('สรุป',0);
  summary.setHiddenGridlines(true);
  summary.setColumnWidths(1,2,180);
  summary.getRange('A1:B5').setValues([
    ['Ni & Boss','17 Jan 2027'],
    ['จำนวนคำตอบ','=COUNT(RSVP!A2:A)'],
    ['ผู้ใหญ่ (คน)','=SUM(RSVP!C2:C)'],
    ['เด็ก (คน)','=SUM(RSVP!D2:D)'],
    ['รวมผู้ร่วมงาน (คน)','=B3+B4']
  ]).setVerticalAlignment('middle');
  summary.setRowHeights(1,5,40);
  summary.getRange('A1:B1').setBackground('#52613f').setFontColor('#ffffff').setFontWeight('bold');
  summary.getRange('A5:B5').setBackground('#e6ecd9').setFontWeight('bold');
  summary.getRange('B2:B5').setNumberFormat('#,##0').setFontSize(14);
  SpreadsheetApp.flush();
  props.setProperties({SHEET_ID:book.getId(), RSVP_SECRET:Utilities.getUuid()+Utilities.getUuid()});
  console.log(book.getUrl());
}

function doPost(e) {
  const json = obj => ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  try {
    const {secret,id,name,adults,children} = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    if (!secret || secret !== props.getProperty('RSVP_SECRET')) return json({ok:false});
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const list = SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getSheetByName('RSVP');
      const last = list.getLastRow();
      const found = last > 1 && list.getRange(2,6,last-1,1).createTextFinder(id).matchEntireCell(true).findNext();
      if (!found) {
        // Treat guest input as literal text even when it begins with '='.
        const literal = /^[=+@'-]/.test(name) ? "'" + name : name;
        list.getRange(last+1,1,1,6).setValues([[new Date(),literal,adults,children,adults+children,id]]);
        SpreadsheetApp.flush();
      }
      return json({ok:true,id});
    } finally {
      lock.releaseLock();
    }
  } catch {
    return json({ok:false});
  }
}
