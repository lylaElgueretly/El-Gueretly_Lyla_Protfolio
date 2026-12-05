/**
 * Visitor log for the portfolio.
 * Paste this whole file into Google Sheets: Extensions > Apps Script.
 * It fills three tabs by itself: Summary, Visitors (one row per device) and Log (one row per visit or click).
 * It never receives names or IP addresses.
 */
const TZ = 'Africa/Cairo';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = v => String(v == null ? '' : v).slice(0, 120).replace(/^[=+\-@]/, "'$&");
    const id = clean(d.id);
    if (!/^V-[A-Z0-9]{4,8}$/.test(id)) return done_();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    setUp_(ss);
    const now = new Date();
    const visit = Math.max(1, Math.min(9999, Number(d.visit) || 1));
    const visitors = ss.getSheetByName('Visitors');
    const log = ss.getSheetByName('Log');

    // One row per device in Visitors
    const found = visitors.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
    let row;
    if (found) {
      row = found.getRow();
    } else {
      visitors.appendRow([id, now, now, visit, 0, clean(d.device) + ', ' + clean(d.browser), clean(d.tag), '']);
      row = visitors.getLastRow();
    }
    const r = visitors.getRange(row, 1, 1, 8).getValues()[0];
    r[2] = now;
    r[3] = Math.max(Number(r[3]) || 0, visit);
    if (!r[6] && d.tag) r[6] = clean(d.tag);
    if (d.event === 'time') {
      const seconds = Math.min(Number(d.detail) || 0, 3600);
      r[4] = Math.round(((Number(r[4]) || 0) + seconds / 60) * 10) / 10;
    }
    if (d.event === 'click' && d.detail) {
      const opened = String(r[7]).split(', ').filter(Boolean);
      const item = clean(d.detail);
      if (opened.indexOf(item) < 0 && opened.join(', ').length < 400) opened.push(item);
      r[7] = opened.join(', ');
    }
    visitors.getRange(row, 1, 1, 8).setValues([r]);

    // One row per visit or click in Log (time on page only goes to Visitors)
    if (d.event !== 'time') {
      const what = d.event === 'visit' ? 'Opened the portfolio' : d.event === 'message' ? 'Sent a message' : 'Clicked';
      log.appendRow([now, id, visit === 1 ? 'New' : 'Returning (visit ' + visit + ')', what,
        d.event === 'visit' ? '' : clean(d.detail), clean(d.tag), clean(d.device), clean(d.browser), clean(d.screen), clean(d.from)]);
    }
  } catch (err) {
    // ignore bad requests
  } finally {
    lock.releaseLock();
  }
  return done_();
}

function doGet() {
  return ContentService.createTextOutput('The visitor log is working.');
}

function done_() {
  return ContentService.createTextOutput('ok');
}

function setUp_(ss) {
  if (ss.getSpreadsheetTimeZone() !== TZ) ss.setSpreadsheetTimeZone(TZ);
  if (!ss.getSheetByName('Visitors')) {
    const s = ss.insertSheet('Visitors');
    s.appendRow(['Visitor', 'First seen', 'Last seen', 'Visits', 'Minutes on site', 'Device', 'Link tag', 'Opened']);
    s.getRange('B:C').setNumberFormat('dd mmm yyyy, hh:mm');
    s.setFrozenRows(1);
    s.getRange('1:1').setFontWeight('bold');
  }
  if (!ss.getSheetByName('Log')) {
    const s = ss.insertSheet('Log');
    s.appendRow(['Time', 'Visitor', 'New or returning', 'What happened', 'Detail', 'Link tag', 'Device', 'Browser', 'Screen', 'Came from']);
    s.getRange('A:A').setNumberFormat('dd mmm yyyy, hh:mm');
    s.setFrozenRows(1);
    s.getRange('1:1').setFontWeight('bold');
  }
  if (!ss.getSheetByName('Summary')) {
    const s = ss.insertSheet('Summary', 0);
    s.getRange('A1:B6').setValues([
      ['Summary (your own devices are never counted)', ''],
      ['Different visitors (devices), all time', '=COUNTA(Visitors!A2:A)'],
      ['Visitors who came back at least once', '=COUNTIF(Visitors!D2:D,">1")'],
      ['New visitors in the last 7 days', '=COUNTIF(Visitors!B2:B,">="&(NOW()-7))'],
      ['Visits in the last 7 days', '=COUNTIFS(Log!D2:D,"Opened the portfolio",Log!A2:A,">="&(NOW()-7))'],
      ['Clicks in the last 7 days', '=COUNTIFS(Log!D2:D,"Clicked",Log!A2:A,">="&(NOW()-7))']
    ]);
    s.getRange('A1').setFontWeight('bold');
    s.setColumnWidth(1, 320);
    const first = ss.getSheetByName('Sheet1');
    if (first && first.getLastRow() === 0) ss.deleteSheet(first);
  }
}
