import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const RECIPIENT = 'welcome@tarmicdigital.com';

export default async function handler(req: Request, res: Response) {
  try {
    const { name, email, company, service, budget, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const transporter = nodemailer.createTransport({
      host: 'localhost',
      port: 25,
      secure: false,
      tls: { rejectUnauthorized: false },
    });

    const submittedAt = new Date().toLocaleString('en-US', {
      timeZone: 'America/Los_Angeles',
      dateStyle: 'full',
      timeStyle: 'short',
    });

    // ── Internal notification ─────────────────────────────────────────────────
    const internalHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #0a0a0a; color: #f5f5f5; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .header { border-bottom: 2px solid #ff5757; padding-bottom: 20px; margin-bottom: 28px; }
    .logo { font-size: 22px; font-weight: 700; color: #fff; }
    .logo span { color: #ff5757; }
    .badge { display: inline-block; background: #ff5757; color: #fff; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 4px 10px; margin-top: 8px; }
    h1 { font-size: 22px; font-weight: 700; color: #fff; margin: 0 0 6px; }
    .meta { font-size: 13px; color: #b4b4b4; margin-bottom: 28px; }
    .section { background: #111; border: 1px solid #2a2a2a; padding: 20px; margin-bottom: 16px; }
    .section-title { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #ff5757; margin-bottom: 14px; }
    .row { display: flex; gap: 12px; padding: 7px 0; border-bottom: 1px solid #1e1e1e; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 12px; color: #b4b4b4; width: 120px; flex-shrink: 0; }
    .value { font-size: 13px; color: #f5f5f5; }
    .message-block { font-size: 13px; color: #f5f5f5; line-height: 1.7; white-space: pre-wrap; }
    .footer { font-size: 12px; color: #b4b4b4; text-align: center; margin-top: 28px; padding-top: 16px; border-top: 1px solid #2a2a2a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">TARMIC<span>.</span></div>
      <div class="badge">New Contact Inquiry</div>
    </div>
    <h1>New Lead — Contact Form</h1>
    <p class="meta">Submitted ${submittedAt} (Pacific Time)</p>

    <div class="section">
      <div class="section-title">Contact Details</div>
      <div class="row"><span class="label">Name</span><span class="value">${name}</span></div>
      <div class="row"><span class="label">Email</span><span class="value"><a href="mailto:${email}" style="color:#ff5757;">${email}</a></span></div>
      <div class="row"><span class="label">Company</span><span class="value">${company || '—'}</span></div>
      <div class="row"><span class="label">Service</span><span class="value">${service || '—'}</span></div>
      <div class="row"><span class="label">Budget</span><span class="value">${budget || '—'}</span></div>
    </div>

    <div class="section">
      <div class="section-title">Their Message</div>
      <p class="message-block">${message}</p>
    </div>

    <div class="footer">Tarmic Digital Solutions &mdash; Contact Form</div>
  </div>
</body>
</html>`;

    // ── Client auto-reply ─────────────────────────────────────────────────────
    const clientHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #0a0a0a; color: #f5f5f5; margin: 0; padding: 0; }
    .wrapper { max-width: 560px; margin: 0 auto; padding: 40px 20px; }
    .header { border-bottom: 2px solid #ff5757; padding-bottom: 20px; margin-bottom: 28px; }
    .logo { font-size: 22px; font-weight: 700; color: #fff; }
    .logo span { color: #ff5757; }
    h1 { font-size: 24px; font-weight: 700; color: #fff; margin: 0 0 12px; }
    p { font-size: 14px; color: #b4b4b4; line-height: 1.7; margin: 0 0 14px; }
    .highlight { color: #f5f5f5; }
    .quote { background: #111; border-left: 3px solid #ff5757; padding: 16px 20px; margin: 20px 0; font-size: 13px; color: #b4b4b4; line-height: 1.6; font-style: italic; }
    .cta { display: inline-block; background: #ff5757; color: #fff; font-size: 13px; font-weight: 600; padding: 13px 26px; text-decoration: none; margin-top: 8px; }
    .footer { font-size: 12px; color: #b4b4b4; margin-top: 32px; padding-top: 16px; border-top: 1px solid #2a2a2a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">TARMIC<span>.</span></div>
    </div>
    <h1>Got your message, ${name.split(' ')[0]}.</h1>
    <p>Thanks for reaching out to <span class="highlight">Tarmic Digital Solutions</span>. We've received your inquiry and will be in touch within <span class="highlight">1 business day</span>.</p>
    <p>Here's what you sent us:</p>
    <div class="quote">${message}</div>
    <p>In the meantime, feel free to browse our portfolio to see the kind of work we do.</p>
    <a href="https://tarmicdigital.com/work" class="cta">View Our Work &rarr;</a>
    <div class="footer">
      <p style="margin:0;">Questions? Reply to this email or reach us at <a href="mailto:welcome@tarmicdigital.com" style="color:#ff5757;">welcome@tarmicdigital.com</a></p>
      <p style="margin:8px 0 0;">Tarmic Digital Solutions</p>
    </div>
  </div>
</body>
</html>`;

    await Promise.all([
      transporter.sendMail({
        from: '"Tarmic Contact Form" <noreply@tarmicdigital.com>',
        to: RECIPIENT,
        replyTo: email,
        subject: `New Inquiry: ${name}${company ? ` — ${company}` : ''}`,
        html: internalHtml,
        text: `New contact form submission from ${name} (${email}).\n\nCompany: ${company || '—'}\nService: ${service || '—'}\nBudget: ${budget || '—'}\n\nMessage:\n${message}`,
      }),
      transporter.sendMail({
        from: '"Tarmic Digital Solutions" <welcome@tarmicdigital.com>',
        to: email,
        subject: `We got your message — Tarmic Digital Solutions`,
        html: clientHtml,
        text: `Hi ${name.split(' ')[0]},\n\nThanks for reaching out! We've received your message and will be in touch within 1 business day.\n\nYour message:\n"${message}"\n\nTarmic Digital Solutions\nwelcome@tarmicdigital.com`,
      }),
    ]);

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact email error:', error);
    return res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
}
