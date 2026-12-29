import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT = process.env.CONTACT_RECIPIENT || 'techstakd@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000;

const rateLimitStore = new Map<string, number[]>();
const duplicateStore = new Map<string, number>();

interface ContactPayload {
  name: string;
  email: string;
  businessName: string;
  service: string;
  budget: string;
  description: string;
  website: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateContact(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data: ContactPayload;
} {
  const input = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const data: ContactPayload = {
    name: typeof input.name === 'string' ? input.name.trim() : '',
    email: typeof input.email === 'string' ? input.email.trim() : '',
    businessName: typeof input.businessName === 'string' ? input.businessName.trim() : '',
    service: typeof input.service === 'string' ? input.service.trim() : '',
    budget: typeof input.budget === 'string' ? input.budget.trim() : '',
    description: typeof input.description === 'string' ? input.description.trim() : '',
    website: typeof input.website === 'string' ? input.website.trim() : '',
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 2 || data.name.length > 120) {
    errors.name = 'Please enter a valid name (2–120 characters).';
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (data.businessName.length > 140) {
    errors.businessName = 'Business name must be 140 characters or fewer.';
  }
  if (!data.service || data.service.length > 100) {
    errors.service = 'Please select a service.';
  }
  if (data.description.length < 15 || data.description.length > 2500) {
    errors.description = 'Please enter a project overview (15–2,500 characters).';
  }

  return { valid: Object.keys(errors).length === 0, errors, data };
}

function isRateLimited(ip: string, now: number): boolean {
  const recent = (rateLimitStore.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const alive = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (alive.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, alive);
    }
  }

  return false;
}

function getSubmissionDigest(data: ContactPayload): string {
  return crypto
    .createHash('sha256')
    .update(`${data.email.toLowerCase()}|${data.service.toLowerCase()}|${data.description}`)
    .digest('hex');
}

function hasRecentSubmission(data: ContactPayload, now: number): boolean {
  const digest = getSubmissionDigest(data);
  const lastSeen = duplicateStore.get(digest);
  return Boolean(lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS);
}

function recordSubmission(data: ContactPayload, now: number): void {
  const digest = getSubmissionDigest(data);
  duplicateStore.set(digest, now);
  if (duplicateStore.size > 500) {
    for (const [key, ts] of duplicateStore.entries()) {
      if (now - ts >= DUPLICATE_WINDOW_MS) duplicateStore.delete(key);
    }
  }
}

function buildMailto(data: ContactPayload): string {
  const subject = `New STAKD Project Inquiry — ${data.name || 'Client'}`;
  const body = [
    `Client Name: ${data.name}`,
    `Client Email: ${data.email}`,
    `Business Name: ${data.businessName || 'Not specified'}`,
    `Service Required: ${data.service}`,
    `Estimated Budget: ${data.budget || 'Not specified'}`,
    '',
    'Project Description:',
    data.description,
  ].join('\n');
  return `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildEmailHtml(data: ContactPayload, submittedAt: string): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeBusiness = escapeHtml(data.businessName || 'Not specified');
  const safeService = escapeHtml(data.service);
  const safeBudget = escapeHtml(data.budget || 'Not specified');
  const safeDescription = escapeHtml(data.description).replace(/\n/g, '<br />');
  const safeTimestamp = escapeHtml(submittedAt);

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background-color:#0B0D10;color:#B8C2CC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#1C222B;border:1px solid #303740;">
      <tr>
        <td style="background-color:#0B0D10;padding:24px 28px;border-bottom:2px solid #3D5A80;color:#B8C2CC;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#8895A5;">STAKD Project Inquiry</p>
          <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;letter-spacing:-0.02em;color:#B8C2CC;">${safeName}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;width:36%;">Client Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;font-weight:500;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;">Client Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;"><a href="mailto:${safeEmail}" style="color:#B8C2CC;text-decoration:underline;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;">Business Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;">${safeBusiness}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;">Service Required</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;font-weight:500;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;">Estimated Budget</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;">${safeBudget}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#8895A5;">Submitted (UTC)</td>
              <td style="padding:10px 0;border-bottom:1px solid #303740;color:#B8C2CC;">${safeTimestamp}</td>
            </tr>
          </table>
          <div style="margin-top:24px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#8895A5;">Project Description</p>
            <p style="margin:0;padding:16px;background-color:#0B0D10;border:1px solid #303740;font-size:14px;line-height:1.65;color:#B8C2CC;">${safeDescription}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #303740;font-size:12px;color:#8895A5;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}).
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText(data: ContactPayload, submittedAt: string): string {
  return [
    `New STAKD Project Inquiry — ${data.name}`,
    '',
    `Client Name: ${data.name}`,
    `Client Email: ${data.email}`,
    `Business Name: ${data.businessName || 'Not specified'}`,
    `Service Required: ${data.service}`,
    `Estimated Budget: ${data.budget || 'Not specified'}`,
    `Submitted (UTC): ${submittedAt}`,
    '',
    'Project Description:',
    data.description,
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'stakd-web' });
  });

  app.post('/api/contact', async (req, res) => {
    const rawBody = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const honeypot = typeof rawBody.website === 'string' ? rawBody.website.trim() : '';

    // Silently absorb automated honeypot submissions without sending email
    if (honeypot.length > 0) {
      res.status(200).json({
        sent: true,
        mode: 'sent',
        message: 'Thank you for reaching out.',
      });
      return;
    }

    const result = validateContact(req.body);
    if (!result.valid) {
      res.status(400).json({ sent: false, errors: result.errors });
      return;
    }

    const { data } = result;
    const mailtoUrl = buildMailto(data);
    const now = Date.now();
    const clientIp = req.ip || 'unknown';

    if (isRateLimited(clientIp, now)) {
      res.status(429).json({
        sent: false,
        mode: 'error',
        retryable: true,
        mailtoUrl,
        message: `Too many inquiries received from this address. Please wait a few minutes or email ${RECIPIENT} directly.`,
      });
      return;
    }

    if (hasRecentSubmission(data, now)) {
      res.status(409).json({
        sent: false,
        mode: 'error',
        retryable: false,
        mailtoUrl,
        message: 'This inquiry was just submitted. Please wait a moment before sending again.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromAddress = process.env.CONTACT_FROM_EMAIL;

    // Only report `sent: true` if Resend accepts delivery
    if (resendKey && fromAddress) {
      const submittedAt = new Date(now).toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      const subject = `New STAKD Project Inquiry — ${data.name}`;

      try {
        const providerRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [RECIPIENT],
            reply_to: data.email,
            subject,
            text: buildEmailText(data, submittedAt),
            html: buildEmailHtml(data, submittedAt),
          }),
        });

        if (providerRes.ok) {
          recordSubmission(data, now);
          res.json({
            sent: true,
            mode: 'sent',
            message: `Your inquiry has been delivered to ${RECIPIENT}.`,
          });
          return;
        }

        console.error(`STAKD contact email delivery rejected by provider (HTTP ${providerRes.status}).`);
        res.status(502).json({
          sent: false,
          mode: 'error',
          retryable: true,
          mailtoUrl,
          message: `The email delivery service could not accept this message right now. Please retry or email ${RECIPIENT} directly.`,
        });
        return;
      } catch {
        console.error('STAKD contact email delivery request failed.');
        res.status(502).json({
          sent: false,
          mode: 'error',
          retryable: true,
          mailtoUrl,
          message: `Could not reach the email delivery service right now. Please retry or email ${RECIPIENT} directly.`,
        });
        return;
      }
    }

    recordSubmission(data, now);
    res.json({
      sent: false,
      mode: 'mailto',
      mailtoUrl,
      message: `Automated email delivery is not configured yet on this server. Open the prefilled email below to send your inquiry directly to ${RECIPIENT}.`,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd && !process.env.STAKD_SERVE_DIST) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders: (res, filePath) => {
          if (/\.(webp|png|jpg|jpeg|svg|woff2|js|css)$/.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`STAKD server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
