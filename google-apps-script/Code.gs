/**
 * The Future Stack: website enquiry form -> Google Sheet + emails.
 *
 * Paste this into Extensions > Apps Script of the Google Sheet (signed in as
 * thefuturestacks@gmail.com), then Deploy > New deployment > Web app,
 * Execute as: Me, Who has access: Anyone. Put the /exec URL in lib/site.ts
 * (site.formEndpoint) on the website.
 */

const OWNER_EMAIL = "thefuturestacks@gmail.com";
const BRAND = "The Future Stack";
const SITE = "https://thefuturestack.in";
const SHEET_NAME = "Enquiries";
const HEADERS = ["Date", "Name", "Email", "Phone", "Business type", "Need", "Message", "Page"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  // Honeypot: real people never fill the hidden "website" field.
  if (p.website) return json({ ok: true });

  const clean = (v, max) => String(v || "").trim().slice(0, max || 500);
  const d = {
    name: clean(p.name, 120),
    email: clean(p.email, 200),
    phone: clean(p.phone, 30),
    type: clean(p.type, 120),
    need: clean(p.need, 200),
    message: clean(p.message, 3000),
    page: clean(p.page, 300),
  };
  if (!d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || d.phone.replace(/\D/g, "").length < 10) {
    return json({ ok: false, error: "Please fill in your name, a valid email and phone number." });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
    // Leading apostrophe keeps phone numbers and "=..." text from becoming formulas.
    const safe = (v) => (/^[=+\-@0-9]/.test(v) ? "'" + v : v);
    sh.appendRow([new Date(), safe(d.name), d.email, safe(d.phone), d.type, d.need, safe(d.message), d.page]);
  } finally {
    lock.releaseLock();
  }

  const rows = [
    ["Name", d.name], ["Email", d.email], ["Phone", d.phone],
    ["Business type", d.type || "-"], ["Needs", d.need || "-"], ["Message", d.message || "-"],
  ];
  const table = '<table cellpadding="6" style="border-collapse:collapse;font:14px Arial">' +
    rows.map((r) => '<tr><td style="color:#4e6157"><b>' + r[0] + '</b></td><td>' + esc(r[1]).replace(/\n/g, "<br>") + "</td></tr>").join("") +
    "</table>";
  const waLink = "https://wa.me/" + d.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1");

  // 1) Alert to you. Hitting Reply goes straight to the customer.
  MailApp.sendEmail({
    to: OWNER_EMAIL,
    replyTo: d.email,
    name: BRAND + " website",
    subject: "New enquiry: " + d.name + (d.need ? " (" + d.need + ")" : ""),
    htmlBody: "<p>New enquiry from the website.</p>" + table +
      '<p><a href="mailto:' + esc(d.email) + '">Reply by email</a> &nbsp;|&nbsp; <a href="' + waLink + '">Message on WhatsApp</a></p>',
  });

  // 2) Thank-you to the customer. Their reply comes to you.
  MailApp.sendEmail({
    to: d.email,
    replyTo: OWNER_EMAIL,
    name: BRAND,
    subject: "Thanks for contacting " + BRAND,
    htmlBody:
      '<div style="font:15px/1.6 Arial;color:#1d2b24">' +
      "<p>Hi " + esc(d.name.split(" ")[0]) + ",</p>" +
      "<p>Thanks for reaching out to " + BRAND + ". We have received your enquiry" +
      (d.need ? " about <b>" + esc(d.need) + "</b>" : "") + " and will get back to you within 24 hours.</p>" +
      "<p>Here is a copy of what you sent:</p>" + table +
      "<p>If you want to add anything, just reply to this email.</p>" +
      "<p>Regards,<br>" + BRAND + '<br><a href="' + SITE + '">' + SITE.replace("https://", "") + "</a></p></div>",
  });

  return json({ ok: true });
}

/** Opening the /exec URL in a browser shows this, so you can check it is live. */
function doGet() {
  return json({ ok: true, service: BRAND + " enquiry form" });
}

/** Run this once from the editor to grant permissions and send yourself a test. */
function testSubmit() {
  const r = doPost({ parameter: { name: "Test User", email: OWNER_EMAIL, phone: "9876543210", need: "CRM", type: "Shop", message: "Test enquiry" } });
  Logger.log(r.getContent());
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
