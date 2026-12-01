// The enquiry email, dressed like the website: ink, paper and the orange
// accent; heavy uppercase display type; mono-style uppercase labels with wide
// tracking; hairline rules; pill tags like the form's choices.
//
// Email clients ignore most modern CSS (Gmail strips <style> in places and
// all web fonts), so this is table layout with inline styles only, and the
// site's fonts fall back to the closest system faces.

export const LOGO_CID = "plated-stories-logo";
export const SITE = "platedstories.in";

const INK = "#1a1614";
const PAPER = "#ffffff";
const ACCENT = "#e74f38"; // the logo's own orange, so the header band is seamless
const MUTED = "#6b6461";
const RULE = "#e6e1de";

const DISPLAY = `'Arial Black','Helvetica Neue',Helvetica,Arial,sans-serif`;
const BODY = `'Helvetica Neue',Helvetica,Arial,sans-serif`;

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);

const label = (text, color = MUTED) =>
  `<div style="font-family:${BODY};font-size:11px;line-height:14px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${color};">${escapeHtml(text)}</div>`;

const pill = (text, filled) =>
  `<span style="display:inline-block;margin:0 6px 8px 0;padding:7px 13px;border:1px solid ${filled ? ACCENT : INK};border-radius:20px;background:${filled ? ACCENT : PAPER};color:${filled ? PAPER : INK};font-family:${BODY};font-size:11px;line-height:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;">${escapeHtml(text)}</span>`;

const detailRow = (name, valueHtml) => `
  <tr>
    <td style="padding:14px 0;border-bottom:1px solid ${RULE};width:150px;vertical-align:top;">${label(name)}</td>
    <td style="padding:12px 0;border-bottom:1px solid ${RULE};font-family:${BODY};font-size:16px;line-height:22px;color:${INK};">${valueHtml}</td>
  </tr>`;

const link = (href, text) =>
  `<a href="${escapeHtml(href)}" style="color:${INK};text-decoration:none;border-bottom:1px solid ${ACCENT};">${escapeHtml(text)}</a>`;

// The site's text-and-bolt button, as a bulletproof email button.
const button = (href, text, dark) => `
  <td style="padding:0 10px 10px 0;">
    <a href="${escapeHtml(href)}" style="display:inline-block;padding:14px 22px;border-radius:40px;border:1px solid ${INK};background:${dark ? INK : PAPER};color:${dark ? PAPER : INK};font-family:${BODY};font-size:13px;line-height:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;text-decoration:none;">${escapeHtml(text)}&nbsp;&nbsp;<span style="color:${ACCENT};">&#9889;</span></a>
  </td>`;

const formatWhen = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date) + " IST";

// Digits only, with India's 91 assumed for a bare 10-digit mobile.
const whatsappNumber = (phone) => {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits.length >= 11 ? digits : "";
};

export const renderEnquiryEmail = (data, sentAt = new Date()) => {
  const when = formatWhen(sentAt);
  const headline = data.brand || data.name;
  const firstName = data.name.split(/\s+/)[0];
  const wa = data.phone ? whatsappNumber(data.phone) : "";

  const replyHref = `mailto:${data.email}?subject=${encodeURIComponent(
    `Re: Your enquiry with Plated Stories`
  )}`;

  const preheader = `${data.name} · ${data.category} - ${data.message.slice(0, 110)}`;

  const details = [
    detailRow("Name", escapeHtml(data.name)),
    data.brand ? detailRow("Brand / Business", escapeHtml(data.brand)) : "",
    detailRow("Email", link(`mailto:${data.email}`, data.email)),
    data.phone
      ? detailRow(
          "Phone / WhatsApp",
          link(`tel:${data.phone.replace(/[^\d+]/g, "")}`, data.phone)
        )
      : "",
  ].join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>New enquiry - ${escapeHtml(headline)}</title>
</head>
<body style="margin:0;padding:0;background:${INK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${INK};">${escapeHtml(preheader)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${INK};">
<tr><td align="center" style="padding:32px 12px;">

  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${PAPER};border-radius:10px;overflow:hidden;">

    <!-- header: the logo on its own orange -->
    <tr>
      <td align="center" style="background:${ACCENT};padding:28px 24px 24px;">
        <img src="cid:${LOGO_CID}" width="220" height="106" alt="Plated Stories" style="display:block;width:220px;height:auto;border:0;outline:none;color:${PAPER};font-family:${DISPLAY};font-size:28px;">
      </td>
    </tr>

    <!-- eyebrow -->
    <tr>
      <td style="padding:22px 36px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="padding-bottom:14px;border-bottom:1px solid ${INK};">${label("● New enquiry", ACCENT)}</td>
            <td align="right" style="padding-bottom:14px;border-bottom:1px solid ${INK};">${label(when)}</td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- headline -->
    <tr>
      <td style="padding:30px 36px 6px;">
        ${label("A new story from")}
        <div style="margin-top:10px;font-family:${DISPLAY};font-size:44px;line-height:42px;font-weight:900;letter-spacing:-1px;text-transform:uppercase;color:${INK};">${escapeHtml(headline)}<span style="color:${ACCENT};">.</span></div>
      </td>
    </tr>

    <!-- tags: their world in orange, the services outlined -->
    <tr>
      <td style="padding:18px 36px 8px;">
        ${pill(data.category, true)}${data.services.map((s) => pill(s, false)).join("")}
      </td>
    </tr>

    <!-- the brief -->
    <tr>
      <td style="padding:22px 36px 0;">
        ${label("The brief")}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
          <tr>
            <td style="width:3px;background:${ACCENT};"></td>
            <td style="padding:4px 0 4px 18px;font-family:${BODY};font-size:17px;line-height:27px;color:${INK};white-space:pre-wrap;">${escapeHtml(data.message)}</td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- details -->
    <tr>
      <td style="padding:34px 36px 0;">
        ${label("Contact details")}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-top:1px solid ${INK};">
          ${details}
        </table>
      </td>
    </tr>

    <!-- actions -->
    <tr>
      <td style="padding:30px 36px 36px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          <tr>
            ${button(replyHref, `Reply to ${firstName}`, true)}
            ${wa ? button(`https://wa.me/${wa}`, "WhatsApp", false) : ""}
          </tr>
        </table>
      </td>
    </tr>

    <!-- footer -->
    <tr>
      <td style="background:${INK};padding:22px 36px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="font-family:${BODY};font-size:11px;line-height:16px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${PAPER};">Crafted with care</td>
            <td align="right" style="font-family:${BODY};font-size:11px;line-height:16px;font-weight:600;letter-spacing:2px;text-transform:uppercase;"><a href="https://${SITE}" style="color:${ACCENT};text-decoration:none;">${SITE}</a></td>
          </tr>
        </table>
      </td>
    </tr>
  </table>

  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
    <tr>
      <td align="center" style="padding:18px 12px 0;font-family:${BODY};font-size:12px;line-height:18px;color:#8f8885;">
        Sent from the contact form at ${SITE}/contact. Hit reply to answer ${escapeHtml(firstName)} directly.
      </td>
    </tr>
  </table>

</td></tr>
</table>
</body>
</html>`;

  const text = [
    `NEW ENQUIRY - ${SITE}`,
    when,
    "",
    `A new story from ${headline}`,
    `${data.category}${data.services.length ? ` / ${data.services.join(", ")}` : ""}`,
    "",
    "THE BRIEF",
    data.message,
    "",
    "CONTACT DETAILS",
    `Name: ${data.name}`,
    data.brand ? `Brand / Business: ${data.brand}` : null,
    `Email: ${data.email}`,
    data.phone ? `Phone / WhatsApp: ${data.phone}` : null,
    wa ? `WhatsApp: https://wa.me/${wa}` : null,
    "",
    `Hit reply to answer ${firstName} directly.`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return { html, text };
};
