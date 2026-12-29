import { siteUrl } from "./site-data";
import type { RequestForm } from "./submit-demo";

export type Row = readonly [label: string, value: string];

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => entities[character]);

const font =
  "font-family:'DM Sans',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

/** One branded layout for every email the site sends, with a plain-text twin. */
function brandedEmail({
  heading,
  intro,
  rows,
  outro,
}: {
  heading: string;
  intro: string[];
  rows: Row[];
  outro: string[];
}) {
  const paragraphs = (lines: string[]) =>
    lines
      .map(
        (line) =>
          `<p style="margin:0 0 16px;color:#475569;font-size:16px;line-height:1.6">${escapeHtml(line)}</p>`
      )
      .join("");
  const table = rows.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border-radius:12px;background:#f2f6ff"><tr><td style="padding:10px 20px">${rows
        .map(
          ([label, value]) =>
            `<p style="margin:10px 0;color:#101728;font-size:16px;line-height:1.45;word-break:break-word;white-space:pre-line"><span style="display:block;color:#5b6880;font-size:13px">${escapeHtml(label)}</span><strong style="font-weight:600">${escapeHtml(value)}</strong></p>`
        )
        .join("")}</td></tr></table>`
    : "";

  return {
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;padding:0;background:#e9f0ff;${font}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9f0ff"><tr><td align="center" style="padding:32px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border-radius:20px;background:#ffffff"><tr><td style="padding:32px 32px 16px;${font}"><table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:28px"><tr><td><img src="${siteUrl}/icon-192.png" width="32" height="32" alt="" style="display:block"></td><td style="padding-left:10px;color:#101728;font-size:20px;font-weight:700;letter-spacing:-0.03em;${font}">RadarFlow</td></tr></table><h1 style="margin:0 0 16px;color:#101728;font-size:28px;line-height:1.15;letter-spacing:-0.04em">${escapeHtml(heading)}</h1>${paragraphs(intro)}${table}${paragraphs(outro)}</td></tr></table><p style="margin:20px 0 0;font-size:13px;${font}"><a href="${siteUrl}" style="color:#275df5;text-decoration:none">radarflow.tech</a></p></td></tr></table></body></html>`,
    text: [
      heading,
      "",
      ...intro,
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      ...outro,
      "",
      siteUrl,
    ].join("\n"),
  };
}

/** The email the team gets for every request. */
export const teamEmail = (heading: string, rows: Row[]) =>
  brandedEmail({ heading, intro: [], rows, outro: [] });

/**
 * The email the visitor gets. It repeats only choices we control, never free
 * text, so the form can't be used to send someone else a custom message.
 */
export function visitorEmail(form: RequestForm, ticket: string, slot?: string) {
  const ticketRow: Row = ["Your ticket number", ticket];
  if (form === "signup") {
    return brandedEmail({
      heading: "We got your request for 3 free leads",
      intro: [
        "Thanks for trying RadarFlow. We’ll look for three businesses that may need you and email them to you.",
        "If we need to know more about what you sell or where you work, we’ll ask you first.",
      ],
      rows: [ticketRow],
      outro: ["Didn’t ask for this? You can ignore this email."],
    });
  }
  if (form === "quote") {
    return brandedEmail({
      heading: "We got your quote request",
      intro: [
        "Thanks for asking about RadarFlow. We’ll look at who you want to reach and how many emails you need, then email you about pricing.",
      ],
      rows: [ticketRow],
      outro: ["Didn’t ask for this? You can ignore this email."],
    });
  }
  return brandedEmail({
    heading: "We got your call request",
    intro: [
      slot
        ? "Thanks for asking for a call with RadarFlow. We’ll email you to confirm the time."
        : "Thanks for asking for a call with RadarFlow. We’ll email you to set up a time.",
    ],
    rows: slot
      ? [ticketRow, ["The time you picked, not confirmed yet", slot]]
      : [ticketRow],
    outro: [
      "On the call we’ll talk about who you want to reach and tell you which plan fits, or if none do.",
      "Didn’t ask for this? You can ignore this email.",
    ],
  });
}
