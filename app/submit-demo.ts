"use server";

import { z } from "zod";
import { demoAudiences, demoVolumes } from "./demo-options";

const singleLine = z
  .string()
  .trim()
  .regex(/^[^\r\n]*$/);

const requestSchema = z.object({
  intent: z.enum(["demo", "quote"]),
  audience: z.enum(demoAudiences),
  volume: z.enum(demoVolumes),
  name: singleLine.min(1).max(100),
  email: z.email().max(254),
  company: singleLine.min(1).max(120),
  availability: singleLine.max(200).optional(),
});

const mailConfig = z.object({
  apiKey: z.string().trim().min(1),
  from: z.email(),
  to: z.email(),
});

/** Emails a request to the team. Visitors never see provider details. */
async function sendRequest(subject: string, replyTo: string, lines: string[]) {
  // Never send visitor details to a placeholder address or a client-supplied inbox.
  const config = mailConfig.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.RADARFLOW_DEMO_EMAIL,
  });
  if (!config.success) {
    return "unavailable";
  }

  const { apiKey, from, to } = config.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject,
        text: lines.join("\n"),
      }),
    });
    if (response.ok && (await response.json()).id) {
      return "sent";
    }
  } catch {
    // Keep provider details and the visitor's personal information off the client.
  }
  return "failed";
}

export async function submitDemo(formData: FormData) {
  const request = requestSchema.safeParse(Object.fromEntries(formData));
  if (!request.success) {
    return "invalid";
  }

  const { intent, audience, volume, name, email, company, availability } =
    request.data;
  return await sendRequest(
    `New Radarflow ${intent === "quote" ? "quote" : "call"} request`,
    email,
    [
      intent === "quote" ? "Custom quote request" : "Call request",
      "",
      `Name: ${name}`,
      `Work email: ${email}`,
      `Company: ${company}`,
      ...(intent === "demo"
        ? [`Availability: ${availability || "Please suggest a few times."}`]
        : []),
      "",
      `Audience: ${audience}`,
      `Monthly outreach emails: ${volume}`,
    ]
  );
}

export async function submitCall(_previous: unknown, formData: FormData) {
  const entry = formData.get("email");
  const email = typeof entry === "string" ? entry.trim() : "";
  if (!z.email().max(254).safeParse(email).success) {
    return { email, result: "invalid" };
  }
  const result = await sendRequest("New Radarflow call request", email, [
    "Call request (homepage form)",
    "",
    `Work email: ${email}`,
  ]);
  return { email, result };
}
