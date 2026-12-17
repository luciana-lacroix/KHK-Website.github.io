/* Runs inside your Google Sheet. Needs a second file, Content.gs, holding a copy of js/content.js.
   Run setup() once, then deploy as a web app. See README.md. */
var BASE = ["Submitted", "Name", "Email", "Year", "Major", "Graduation", "Link"];

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(CONTENT).forEach(function (tab) {
    if (ss.getSheetByName(tab)) return; // never overwrite existing content
    var sh = ss.insertSheet(tab), heads = Object.keys(CONTENT[tab][0]);
    var rows = [heads].concat(CONTENT[tab].map(function (r) { return heads.map(function (h) { return r[h] === undefined ? "" : r[h]; }); }));
    sh.getRange(1, 1, sh.getMaxRows(), heads.length).setNumberFormat("@");
    sh.getRange(1, 1, rows.length, heads.length).setValues(rows).setWrap(true);
    sh.getRange(1, 1, 1, heads.length).setFontWeight("bold").setBackground("#FFC72C");
    sh.setFrozenRows(1);
  });
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("APPLICATIONS_ID")) {
    var apps = SpreadsheetApp.create("KHK Applications (private)");
    apps.getSheets()[0].appendRow(BASE);
    props.setProperty("APPLICATIONS_ID", apps.getId());
    Logger.log("Private applications sheet: " + apps.getUrl());
  }
  props.setProperty("CONTENT_ID", ss.getId());
}

function readContent_() {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("CONTENT_ID"));
  var out = {};
  Object.keys(CONTENT).forEach(function (tab) {
    var sh = ss.getSheetByName(tab);
    if (!sh || sh.getLastRow() < 1) return;
    var v = sh.getDataRange().getDisplayValues(), heads = v.shift();
    out[tab] = v.filter(function (r) { return r.join("").trim(); }).map(function (r) {
      var o = {};
      heads.forEach(function (h, i) { if (h) o[h.trim()] = r[i].trim(); });
      return o;
    });
  });
  return out;
}

function doGet() { return json_(readContent_()); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    if (!e || !e.postData || e.postData.contents.length > 60000) throw new Error("That application is too long.");
    var d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: true }); // hidden field: only bots fill it in
    if (d.type === "mailing") return mailing_(d, lock);
    var content = readContent_(), settings = {};
    (content.Settings || []).forEach(function (r) { settings[r.key] = r.value; });
    if (String(settings.applications_open).toLowerCase() !== "yes") throw new Error("Applications are closed.");
    ["name", "email", "year", "major", "graduation"].forEach(function (k) {
      if (!String(d[k] || "").trim()) throw new Error("Please fill in every required field.");
    });
    if (!/^[a-z0-9._+-]+@umich\.edu$/i.test(String(d.email).trim())) throw new Error("Please use your @umich.edu email.");
    var record = {
      Submitted: new Date(), Name: clean_(d.name), Email: clean_(d.email), Year: clean_(d.year),
      Major: clean_(d.major), Graduation: clean_(d.graduation), Link: clean_(d.link)
    };
    var answers = d.answers || {};
    (content.Questions || []).forEach(function (q) {
      if (!q.question) return;
      var a = clean_(answers[q.question]);
      if (String(q.required).toLowerCase() === "yes" && !a) throw new Error("Please answer every required question.");
      record["Q: " + q.question] = a;
    });
    lock.waitLock(20000);
    var sh = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("APPLICATIONS_ID")).getSheets()[0];
    var heads = sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
    var extra = Object.keys(record).filter(function (k) { return heads.indexOf(k) < 0; });
    if (extra.length) {
      var need = heads.length + extra.length - sh.getMaxColumns();
      if (need > 0) sh.insertColumnsAfter(sh.getMaxColumns(), need);
      extra.forEach(function (k) { heads.push(k); sh.getRange(1, heads.length).setValue(k); });
    }
    sh.appendRow(heads.map(function (h) { return record[h] === undefined ? "" : record[h]; }));
    SpreadsheetApp.flush();
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

// Mailing list sign-ups go to a "Mailing list" tab in the private applications spreadsheet.
function mailing_(d, lock) {
  var email = String(d.email || "").trim();
  if (!String(d.first || "").trim() || !String(d.last || "").trim()) throw new Error("Please add your first and last name.");
  if (!/^[^s@]+@[^s@]+.[^s@]+$/.test(email) || email.length > 200) throw new Error("Please enter a valid email address.");
  lock.waitLock(20000);
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("APPLICATIONS_ID"));
  var sh = ss.getSheetByName("Mailing list") || ss.insertSheet("Mailing list");
  if (sh.getLastRow() === 0) sh.appendRow(["Signed up", "First name", "Last name", "Email"]);
  sh.appendRow([new Date(), clean_(d.first), clean_(d.last), clean_(email)]);
  SpreadsheetApp.flush();
  return json_({ ok: true });
}

// The leading apostrophe stops submitted text from running as a spreadsheet formula.
function clean_(v) {
  var s = String(v === undefined || v === null ? "" : v).trim().slice(0, 5000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
