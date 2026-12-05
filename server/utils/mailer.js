import nodemailer from 'nodemailer';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

let cachedTransporter = null;

const getTransporter = () => {
  if (cachedTransporter) return cachedTransporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  cachedTransporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  return cachedTransporter;
};

export const sendLeadAlert = async ({ type, record }) => {
  const recipient = process.env.LEAD_ALERT_EMAIL;
  const transporter = getTransporter();

  if (!transporter || !recipient) {
    return;
  }

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
  const isQuote = type === 'quote';
  const subject = isQuote
    ? `[Preksha Engtech] New Quote Request — ${record.service} (${record.name})`
    : `[Preksha Engtech] New Contact Inquiry — ${record.subject} (${record.name})`;

  const rows = isQuote
    ? [
        ['Name', record.name],
        ['Company', record.company || '-'],
        ['Email', record.email],
        ['Phone', record.phone],
        ['Service', record.service],
        ['Component', record.componentName || '-'],
        ['Quantity', record.quantity || '-'],
        ['Material', record.material || '-'],
        ['Preferred Contact', record.preferredContact || '-'],
        ['Drawing Attached', record.drawing?.originalName || 'None'],
        ['Notes', record.message || '-'],
      ]
    : [
        ['Name', record.name],
        ['Email', record.email],
        ['Phone', record.phone || '-'],
        ['Subject', record.subject],
        ['Message', record.message],
      ];

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; color: #20272D;">
      <h2 style="color: #087FC4;">Preksha Engtech — New ${isQuote ? 'Job Work Quote' : 'Contact Inquiry'}</h2>
      <table style="width: 100%; border-collapse: collapse;">
        ${rows
          .map(
            ([label, val]) => `
          <tr>
            <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold; width: 35%; background: #f9fafb;">${escapeHtml(label)}</td>
            <td style="padding: 8px; border: 1px solid #e5e7eb;">${escapeHtml(val)}</td>
          </tr>`
          )
          .join('')}
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      replyTo: record.email,
      subject,
      html,
    });
  } catch (error) {
    console.error('Lead alert email error:', error.message);
  }
};
