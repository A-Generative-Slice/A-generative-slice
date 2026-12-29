/**
 * A Generative Slice — Free Form Mailer (Zoho Mail + PDF Attachments + Sheet/Drive Backup)
 *
 * Cost: $0/month (uses standard Google account quotas: 100 emails/day free on Gmail,
 * up to 25 MB total email attachments per submission).
 *
 * Setup (3 minutes):
 * 1. Open https://script.google.com and click "New project".
 * 2. Replace the default Code.gs contents with this entire file and save.
 * 3. Select "testMailer" in the top function dropdown and click "Run".
 *    Approve the Google permissions prompt (Gmail/MailApp, Drive, Sheets).
 *    Check smdhussain@agenerativeslice.com (Inbox and Spam) for the test email.
 * 4. Click "Deploy" -> "New deployment" -> gear icon -> "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Click "Deploy" and copy the https://script.google.com/macros/s/.../exec URL.
 * 5. In GitHub repo Settings -> Secrets and variables -> Actions, add:
 *    Name:  VITE_APPS_SCRIPT_URL
 *    Value: <your /exec URL>
 * 6. Trigger a redeploy of the "Deploy static content to Pages" workflow.
 *    All 5 site forms (including /careers/ PDF resumes) automatically switch to this mailer.
 */

const RECIPIENT_EMAIL = 'smdhussain@agenerativeslice.com';
const SENDER_DISPLAY_NAME = 'A Generative Slice Website';
const SHEET_FILE_NAME = 'AGS Website Leads';
const DRIVE_FOLDER_NAME = 'AGS Resume PDFs';
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB per file

function doGet() {
  return jsonResponse_({
    success: true,
    service: 'AGS Form Mailer',
    recipient: RECIPIENT_EMAIL
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    // Silent honeypot drop for basic spam bots
    if (data.botcheck && String(data.botcheck).trim() !== '') {
      return jsonResponse_({ success: true });
    }

    const formType = String(data.formType || 'Website Inquiry').trim();
    const subject = String(data.subject || ('[' + formType + '] New Submission')).trim();
    const submittedAt = String(data.submittedAt || new Date().toISOString());
    const sourceUrl = String(data.sourceUrl || '');
    const fields = data.fields && typeof data.fields === 'object' ? data.fields : {};
    const incomingFiles = Array.isArray(data.files) ? data.files : [];

    const attachments = [];
    const savedFileLinks = [];

    if (incomingFiles.length > 0) {
      const folder = getOrCreateFolder_();
      for (let i = 0; i < incomingFiles.length; i++) {
        const f = incomingFiles[i];
        if (!f || !f.base64) continue;

        const cleanBase64 = String(f.base64).includes(',')
          ? String(f.base64).split(',')[1]
          : String(f.base64);

        const bytes = Utilities.base64Decode(cleanBase64);
        if (!bytes || bytes.length === 0) continue;
        if (bytes.length > MAX_FILE_BYTES) {
          return jsonResponse_({
            success: false,
            error: 'Attached file exceeds the 10 MB limit.'
          });
        }

        const safeName = sanitizeFilename_(String(f.filename || ('attachment-' + (i + 1) + '.pdf')));
        const mimeType = String(f.mimeType || 'application/pdf');
        const blob = Utilities.newBlob(bytes, mimeType, safeName);
        attachments.push(blob);

        try {
          const driveFile = folder.createFile(blob);
          savedFileLinks.push(safeName + ': ' + driveFile.getUrl());
        } catch (driveErr) {
          savedFileLinks.push(safeName + ' (Drive backup failed: ' + driveErr.message + ')');
        }
      }
    }

    const senderEmail = extractValidEmail_(fields.email);
    const lines = [
      'New submission received from agenerativeslice.com',
      '================================================',
      'Form Type: ' + formType,
      'Submitted: ' + submittedAt,
      sourceUrl ? 'Page URL: ' + sourceUrl : '',
      ''
    ].filter(function (v) { return v !== null; });

    const fieldKeys = Object.keys(fields);
    for (let i = 0; i < fieldKeys.length; i++) {
      const key = fieldKeys[i];
      if (key === 'subject' || key === 'formType' || key === 'submittedAt' || key === 'sourceUrl' || key === 'botcheck') {
        continue;
      }
      const val = fields[key];
      if (val === null || val === undefined || String(val).trim() === '') continue;
      lines.push(formatLabel_(key) + ': ' + String(val));
    }

    if (savedFileLinks.length > 0) {
      lines.push('');
      lines.push('Attachments (also attached directly to this email):');
      for (let i = 0; i < savedFileLinks.length; i++) {
        lines.push('- ' + savedFileLinks[i]);
      }
    }

    const mailOptions = {
      to: RECIPIENT_EMAIL,
      subject: subject,
      body: lines.join('\n'),
      name: SENDER_DISPLAY_NAME
    };

    if (senderEmail) {
      mailOptions.replyTo = senderEmail;
    }

    if (attachments.length > 0) {
      mailOptions.attachments = attachments;
    }

    MailApp.sendEmail(mailOptions);

    // Log lead into Google Sheet (non-blocking if Sheets hiccups)
    try {
      appendLeadRow_({
        submittedAt: submittedAt,
        formType: formType,
        subject: subject,
        name: fields.name || fields.fullName || '',
        email: fields.email || '',
        phone: fields.phone || fields.contact || '',
        company: fields.company || '',
        files: savedFileLinks.join(' | '),
        sourceUrl: sourceUrl,
        details: JSON.stringify(fields)
      });
    } catch (sheetErr) {
      Logger.log('Sheet logging error: ' + sheetErr.message);
    }

    return jsonResponse_({ success: true });
  } catch (err) {
    return jsonResponse_({
      success: false,
      error: err && err.message ? err.message : 'Server error while sending email.'
    });
  }
}

/**
 * Run this once inside the Apps Script editor to authorize Gmail, Drive, and Sheets
 * and verify email delivery to smdhussain@agenerativeslice.com.
 */
function testMailer() {
  const folder = getOrCreateFolder_();
  const sheet = getOrCreateSheet_();
  MailApp.sendEmail({
    to: RECIPIENT_EMAIL,
    subject: 'AGS Form Mailer Test Successful',
    name: SENDER_DISPLAY_NAME,
    body: [
      'Your free Google Apps Script form mailer is authorized and working.',
      '',
      'Google Sheet backup: ' + sheet.getUrl(),
      'Drive PDF folder: ' + folder.getUrl()
    ].join('\n')
  });
}

function getOrCreateFolder_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('AGS_DRIVE_FOLDER_ID');
  if (existingId) {
    try {
      return DriveApp.getFolderById(existingId);
    } catch (_) {
      // Recreate if deleted
    }
  }
  const folder = DriveApp.createFolder(DRIVE_FOLDER_NAME);
  props.setProperty('AGS_DRIVE_FOLDER_ID', folder.getId());
  return folder;
}

function getOrCreateSheet_() {
  const props = PropertiesService.getScriptProperties();
  const existingId = props.getProperty('AGS_SHEET_ID');
  if (existingId) {
    try {
      return SpreadsheetApp.openById(existingId);
    } catch (_) {
      // Recreate if deleted
    }
  }
  const ss = SpreadsheetApp.create(SHEET_FILE_NAME);
  const sheet = ss.getActiveSheet();
  sheet.setName('Leads');
  sheet.appendRow([
    'Submitted At',
    'Form Type',
    'Subject',
    'Name',
    'Email',
    'Phone / Contact',
    'Company',
    'Files (Drive Backup)',
    'Source URL',
    'All Fields (JSON)'
  ]);
  sheet.setFrozenRows(1);
  props.setProperty('AGS_SHEET_ID', ss.getId());
  return ss;
}

function appendLeadRow_(row) {
  const ss = getOrCreateSheet_();
  const sheet = ss.getSheetByName('Leads') || ss.getActiveSheet();
  sheet.appendRow([
    row.submittedAt,
    row.formType,
    row.subject,
    row.name,
    row.email,
    row.phone,
    row.company,
    row.files,
    row.sourceUrl,
    row.details
  ]);
}

function sanitizeFilename_(name) {
  return name.replace(/[\\/:*?"<>|\r\n]+/g, '_').slice(0, 120) || 'attachment.pdf';
}

function extractValidEmail_(value) {
  const s = String(value || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : '';
}

function formatLabel_(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, function (c) { return c.toUpperCase(); })
    .trim();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
