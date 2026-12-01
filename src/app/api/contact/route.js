import nodemailer from "nodemailer";
import { renderEnquiryEmail, LOGO_CID } from "./emailTemplate";
import { LOGO_PNG_BASE64 } from "./logo";

// Contact form -> email, over the studio's own SMTP account.
//
// Configure in .env.local (and in the host's environment settings when
// deployed):
//   SMTP_HOST     e.g. smtp.gmail.com, smtp.hostinger.com, smtp.zoho.in
//   SMTP_PORT     465 (SSL) or 587 (STARTTLS)            default 465
//   SMTP_USER     the mailbox that sends - and, by default, receives
//   SMTP_PASS     its password (for Gmail: an App Password, not the login)
//   CONTACT_TO    optional - deliver somewhere other than SMTP_USER
//   CONTACT_FROM  optional - sender address, if SMTP_USER is not an email
//                 (e.g. SendGrid, where the user is "apikey")
//
// Mail goes out *from* SMTP_USER (providers reject mail "from" an address
// they don't own) with Reply-To set to the visitor, so hitting Reply in the
// inbox answers them directly.

export const runtime = "nodejs";

const CATEGORIES = [
  "Food & Beverages",
  "Luxury & Fashion",
  "Real Estate & Architecture",
  "Something else",
];

const SERVICES = ["Content Curation", "Creative Direction", "Shooting & Editing"];

const LIMITS = { name: 120, brand: 160, email: 254, phone: 40, message: 5000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A light per-IP brake against someone hammering the endpoint: 5 sends per
// 10 minutes. In memory, so it resets on restart and is per-instance on
// serverless hosts - a speed bump, not a wall.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

const rateLimited = (ip) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
};

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";


// Header values must never carry a line break (header injection).
const oneLine = (s) => s.replace(/[\r\n]+/g, " ");

const json = (body, status = 200) => Response.json(body, { status });

let transporter;
const getTransporter = () => {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
};

export async function POST(request) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP_HOST / SMTP_USER / SMTP_PASS not set");
    return json({ error: "The form isn't set up to send yet." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: a field real visitors never see. Bots fill everything in -
  // pretend it worked so they don't retry.
  if (body.website) return json({ ok: true });

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json({ error: "Too many messages - please try again in a few minutes." }, 429);
  }

  const data = {
    name: clean(body.name, LIMITS.name),
    brand: clean(body.brand, LIMITS.brand),
    email: clean(body.email, LIMITS.email),
    phone: clean(body.phone, LIMITS.phone),
    category: CATEGORIES.includes(body.category) ? body.category : "",
    services: Array.isArray(body.services)
      ? body.services.filter((s) => SERVICES.includes(s))
      : [],
    message: clean(body.message, LIMITS.message),
  };

  const missing = [];
  if (!data.name) missing.push("name");
  if (!EMAIL_RE.test(data.email)) missing.push("email");
  if (!data.category) missing.push("category");
  if (!data.message) missing.push("message");
  if (missing.length) {
    return json({ error: `Please check: ${missing.join(", ")}.`, fields: missing }, 400);
  }

  const { html, text } = renderEnquiryEmail(data);

  try {
    await getTransporter().sendMail({
      from: { name: "Plated Stories Website", address: CONTACT_FROM || SMTP_USER },
      to: CONTACT_TO || CONTACT_FROM || SMTP_USER,
      replyTo: { name: oneLine(data.name), address: data.email },
      subject: oneLine(`New enquiry - ${data.brand || data.name} (${data.category})`),
      text,
      html,
      // The logo rides along inside the email (cid:) rather than as a link,
      // so it shows without the site being live and without "load images".
      attachments: [
        {
          filename: "plated-stories.png",
          content: Buffer.from(LOGO_PNG_BASE64, "base64"),
          contentType: "image/png",
          cid: LOGO_CID,
        },
      ],
    });
  } catch (err) {
    console.error("[contact] send failed:", err?.message || err);
    return json({ error: "We couldn't send that just now." }, 502);
  }

  return json({ ok: true });
}
