/**
 * AEC order receiver: Google Apps Script web app.
 *
 * Every order submitted on the website is:
 *   1. appended as a row in the "Orders" tab of the Google Sheet this script is attached to
 *   2. emailed to NOTIFY_EMAIL
 *
 * Setup steps are in README.md ("Order form setup").
 */

// ===== Inbox that receives order alerts. =====
// Leave empty to send to the Google account that owns this script.
// Several addresses can be separated by commas: 'a@x.com,b@y.com'
const NOTIFY_EMAIL = '';

const SHEET_NAME = 'Orders';
const HEADERS = ['Received at', 'Product', 'Price', 'Name', 'Email', 'Phone', 'Page', 'Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json_({ ok: true }); // honeypot: bots fill hidden fields

    const order = {
      product: clean_(p.product) || 'Unknown product',
      price: clean_(p.price),
      name: clean_(p.name),
      email: clean_(p.email),
      phone: clean_(p.phone),
      page: clean_(p.page),
    };
    if (!order.name || !order.email || !order.phone) {
      return json_({ ok: false, error: 'Name, email and phone are required.' });
    }

    getSheet_().appendRow([
      new Date(), order.product, order.price, order.name, order.email, order.phone, order.page, 'New',
    ].map(safeCell_));

    sendNotification_(order);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Server error' });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the web app URL in a browser to check it is live.
function doGet() {
  return ContentService.createTextOutput('AEC order endpoint is running.');
}

/** Run this once from the Apps Script editor to grant permissions and check email + sheet. */
function testSetup() {
  doPost({
    parameter: {
      product: 'Test product', price: '₹0', name: 'Test Customer',
      email: 'test@example.com', phone: '+91 90000 00000', page: 'manual test',
    },
  });
}

// ---------- helpers ----------

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendNotification_(o) {
  const rows = [
    ['Product', o.product], ['Price', o.price], ['Name', o.name],
    ['Email', o.email], ['Phone', o.phone], ['Page', o.page],
  ].map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px"><b>${esc_(v)}</b></td></tr>`).join('');

  MailApp.sendEmail({
    to: NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(),
    replyTo: o.email,
    subject: `New order request: ${o.product} (${o.name})`,
    htmlBody: `<p>A new order request came in from the website.</p><table>${rows}</table>
      <p><a href="${SpreadsheetApp.getActiveSpreadsheet().getUrl()}">Open the orders sheet</a></p>`,
  });
}

function clean_(v) {
  return String(v == null ? '' : v).trim().slice(0, 500);
}

// Stop values like "=HYPERLINK(...)" or "+91..." being treated as formulas/numbers.
function safeCell_(v) {
  return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v;
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
