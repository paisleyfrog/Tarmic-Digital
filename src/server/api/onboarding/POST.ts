import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const RECIPIENT = 'welcome@tarmicdigital.com';

export default async function handler(req: Request, res: Response) {
  try {
    const {
      firstName, lastName, email, company, website, industry, plan,
      goals, timeline, budget, description, competitors, designNotes, referral,
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !company || !industry) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    // Create transporter using local SMTP relay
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

    // ── Internal notification to Tarmic team ─────────────────────────────────
    const internalHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #0a0a0a; color: #f5f5f5; margin: 0; padding: 0; }
    .wrapper { max-width: 620px; margin: 0 auto; padding: 40px 20px; }
    .header { border-bottom: 2px solid #ff5757; padding-bottom: 20px; margin-bottom: 32px; }
    .logo { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; color: #fff; }
    .logo span { color: #ff5757; }
    .badge { display: inline-block; background: #ff5757; color: #fff; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 4px 10px; margin-top: 8px; }
    h1 { font-size: 24px; font-weight: 700; color: #fff; margin: 0 0 6px; }
    .meta { font-size: 13px; color: #b4b4b4; margin-bottom: 32px; }
    .section { background: #111; border: 1px solid #2a2a2a; padding: 24px; margin-bottom: 20px; }
    .section-title { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #ff5757; margin-bottom: 16px; }
    .row { display: flex; gap: 12px; padding: 8px 0; border-bottom: 1px solid #1e1e1e; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 12px; color: #b4b4b4; width: 140px; flex-shrink: 0; padding-top: 1px; }
    .value { font-size: 13px; color: #f5f5f5; }
    .text-block { font-size: 13px; color: #f5f5f5; line-height: 1.6; white-space: pre-wrap; }
    .footer { font-size: 12px; color: #b4b4b4; text-align: center; margin-top: 32px; padding-top: 20px; border-top: 1px solid #2a2a2a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">TARMIC<span>.</span></div>
      <div class="badge">New Onboarding Submission</div>
    </div>

    <h1>New Client Application</h1>
    <p class="meta">Submitted ${submittedAt} (Pacific Time)</p>

    <div class="section">
      <div class="section-title">Contact & Business</div>
      <div class="row"><span class="label">Name</span><span class="value">${firstName} ${lastName}</span></div>
      <div class="row"><span class="label">Email</span><span class="value"><a href="mailto:${email}" style="color:#ff5757;">${email}</a></span></div>
      <div class="row"><span class="label">Company</span><span class="value">${company}</span></div>
      <div class="row"><span class="label">Website</span><span class="value">${website || '—'}</span></div>
      <div class="row"><span class="label">Industry</span><span class="value">${industry}</span></div>
      <div class="row"><span class="label">Interested Plan</span><span class="value">${plan || '—'}</span></div>
    </div>

    <div class="section">
      <div class="section-title">Goals & Timeline</div>
      <div class="row"><span class="label">Goals</span><span class="value">${Array.isArray(goals) ? goals.join(', ') : goals || '—'}</span></div>
      <div class="row"><span class="label">Timeline</span><span class="value">${timeline || '—'}</span></div>
      <div class="row"><span class="label">Budget</span><span class="value">${budget || '—'}</span></div>
      <div class="row"><span class="label">Referral</span><span class="value">${referral || '—'}</span></div>
    </div>

    ${description ? `
    <div class="section">
      <div class="section-title">About Their Business</div>
      <p class="text-block">${description}</p>
    </div>` : ''}

    ${competitors ? `
    <div class="section">
      <div class="section-title">Competitors / Inspiration</div>
      <p class="text-block">${competitors}</p>
    </div>` : ''}

    ${designNotes ? `
    <div class="section">
      <div class="section-title">Design Notes</div>
      <p class="text-block">${designNotes}</p>
    </div>` : ''}

    <div class="footer">Tarmic Digital Solutions &mdash; Client Onboarding System</div>
  </div>
</body>
</html>`;

    // ── Client confirmation email ─────────────────────────────────────────────
    const clientHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #0a0a0a; color: #f5f5f5; margin: 0; padding: 0; }
    .wrapper { max-width: 580px; margin: 0 auto; padding: 40px 20px; }
    .header { border-bottom: 2px solid #ff5757; padding-bottom: 20px; margin-bottom: 32px; }
    .logo { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; color: #fff; }
    .logo span { color: #ff5757; }
    h1 { font-size: 26px; font-weight: 700; color: #fff; margin: 0 0 12px; }
    p { font-size: 14px; color: #b4b4b4; line-height: 1.7; margin: 0 0 16px; }
    .highlight { color: #f5f5f5; }
    .steps { background: #111; border: 1px solid #2a2a2a; padding: 24px; margin: 28px 0; }
    .steps-title { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #ff5757; margin-bottom: 16px; }
    .step { display: flex; gap: 14px; padding: 10px 0; border-bottom: 1px solid #1e1e1e; align-items: flex-start; }
    .step:last-child { border-bottom: none; }
    .step-num { font-size: 12px; font-weight: 700; color: #ff5757; width: 24px; flex-shrink: 0; padding-top: 1px; }
    .step-text { font-size: 13px; color: #f5f5f5; }
    .cta { display: inline-block; background: #ff5757; color: #fff; font-size: 13px; font-weight: 600; padding: 14px 28px; text-decoration: none; letter-spacing: 0.5px; margin-top: 8px; }
    .footer { font-size: 12px; color: #b4b4b4; margin-top: 36px; padding-top: 20px; border-top: 1px solid #2a2a2a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">TARMIC<span>.</span></div>
    </div>

    <h1>We've received your application, ${firstName}.</h1>
    <p>Thanks for reaching out to <span class="highlight">Tarmic Digital Solutions</span>. Your onboarding form has been submitted successfully and our team will review it shortly.</p>
    <p>We'll be in touch within <span class="highlight">1 business day</span> to schedule a discovery call and discuss your project in detail.</p>

    <div class="steps">
      <div class="steps-title">What Happens Next</div>
      <div class="step"><span class="step-num">01</span><span class="step-text">Our team reviews your submission and prepares for your discovery call</span></div>
      <div class="step"><span class="step-num">02</span><span class="step-text">We reach out to schedule a 30-minute discovery call at your convenience</span></div>
      <div class="step"><span class="step-num">03</span><span class="step-text">You receive a detailed proposal and project scope within 48 hours of the call</span></div>
      <div class="step"><span class="step-num">04</span><span class="step-num"></span><span class="step-text">Kickoff — we get to work building your site</span></div>
    </div>

    <p>In the meantime, feel free to explore our work or log in to your client portal once your account is set up.</p>
    <a href="https://tarmicdigital.com/work" class="cta">View Our Portfolio &rarr;</a>

    <div class="footer">
      <p style="margin:0;">Questions? Reply to this email or reach us at <a href="mailto:welcome@tarmicdigital.com" style="color:#ff5757;">welcome@tarmicdigital.com</a></p>
      <p style="margin:8px 0 0;">Tarmic Digital Solutions &mdash; Subscription-Based Web Agency</p>
    </div>
  </div>
</body>
</html>`;

    // Send both emails in parallel
    await Promise.all([
      // Internal notification
      transporter.sendMail({
        from: '"Tarmic Onboarding" <noreply@tarmicdigital.com>',
        to: RECIPIENT,
        replyTo: email,
        subject: `New Onboarding: ${firstName} ${lastName} — ${company}`,
        html: internalHtml,
        text: `New onboarding submission from ${firstName} ${lastName} (${email}) at ${company}.\n\nIndustry: ${industry}\nPlan: ${plan || '—'}\nGoals: ${Array.isArray(goals) ? goals.join(', ') : goals || '—'}\nTimeline: ${timeline || '—'}\nBudget: ${budget || '—'}\n\nAbout: ${description || '—'}`,
      }),
      // Client confirmation
      transporter.sendMail({
        from: '"Tarmic Digital Solutions" <welcome@tarmicdigital.com>',
        to: email,
        subject: `We received your application, ${firstName} — Tarmic Digital Solutions`,
        html: clientHtml,
        text: `Hi ${firstName},\n\nThanks for submitting your onboarding form. We'll be in touch within 1 business day to schedule a discovery call.\n\nWhat happens next:\n1. Our team reviews your submission\n2. We schedule a 30-minute discovery call\n3. You receive a detailed proposal within 48 hours\n4. Kickoff — we get to work\n\nQuestions? Email us at welcome@tarmicdigital.com\n\nTarmic Digital Solutions`,
      }),
    ]);

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Onboarding email error:', error);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
}
