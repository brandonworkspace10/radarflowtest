"use server";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  callTimes,
  callWindowDays,
  demoAudiences,
  demoVolumes,
} from "./demo-options";
import { type Row, teamEmail, visitorEmail } from "./request-emails";
import { contact } from "./site-data";

const singleLine = z
  .string()
  .trim()
  .regex(/^[^\r\n]*$/);

const dayInMs = 86_400_000;

/** A weekday from today to the end of the booking window. */
const callDay = z.iso.date().refine((value) => {
  const day = new Date(`${value}T12:00:00Z`);
  const daysAway = (day.getTime() - Date.now()) / dayInMs;
  const weekday = day.getUTCDay();
  return (
    weekday !== 0 &&
    weekday !== 6 &&
    daysAway > -1 &&
    daysAway < callWindowDays + 2
  );
});

/** Where the visitor was. Nice to have, so a bad value never blocks a lead. */
const visitSchema = z.object({
  page: singleLine.max(200).catch(""),
  cameFrom: singleLine.max(200).catch(""),
});

const visitRows = (formData: FormData): Row[] => {
  const { page, cameFrom } = visitSchema.parse(Object.fromEntries(formData));
  const rows: Row[] = [
    ["Page they sent it from", page],
    ["How they reached the site", cameFrom],
  ];
  return rows.filter(([, value]) => value);
};

const contactFields = {
  audience: z.enum(demoAudiences),
  volume: z.enum(demoVolumes),
  name: singleLine.min(1).max(100),
  email: z.email().max(254),
  company: singleLine.min(1).max(120),
};

const requestSchema = z.discriminatedUnion("intent", [
  z.object({ intent: z.literal("quote"), ...contactFields }),
  z.object({
    intent: z.literal("demo"),
    ...contactFields,
    day: callDay,
    time: z.enum(callTimes),
  }),
]);

const mailConfig = z.object({
  apiKey: z.string().trim().min(1),
  from: z.email(),
  to: z.email(),
});

interface Email {
  to: string;
  subject: string;
  replyTo?: string;
  html: string;
  text: string;
}

interface RequestResult {
  status: "sent" | "duplicate" | "failed" | "unavailable" | "invalid";
  ticket?: string;
}

export type RequestForm = "signup" | "demo" | "quote";

const requestNames: Record<RequestForm, string> = {
  signup: "request for 3 free leads",
  demo: "call request",
  quote: "quote request",
};

const sentCookie = "radarflow_requests";
const rememberForSeconds = 60 * 60 * 24 * 180;

async function sendEmail(
  { apiKey, from }: z.infer<typeof mailConfig>,
  key: string,
  { replyTo, to, ...email }: Email
) {
  const lost = key.startsWith("visitor-")
    ? "Confirmation email not sent"
    : "LEAD MAY BE LOST";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // Resend refuses a second email with the same key for 24 hours.
        "Idempotency-Key": key,
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        ...email,
        from: `RadarFlow <${from}>`,
        to: [to],
        reply_to: replyTo,
      }),
    });
    if (response.ok && (await response.json()).id) {
      return "sent";
    }
    if (response.status === 409) {
      return "duplicate";
    }
    console.error(
      `${lost}: Resend refused a website email with status ${response.status}`
    );
  } catch {
    // Keep provider details and the visitor's personal information out of logs.
    console.error(`${lost}: could not reach Resend for a website email`);
  }
  return "failed";
}

// Never send visitor details to a placeholder address or a client-supplied inbox.
const readConfig = () =>
  mailConfig.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.RADARFLOW_DEMO_EMAIL,
  });

/** Without this line in the logs, a lost request would leave no trace. */
const reportMissingConfig = (form: RequestForm) =>
  console.error(
    `LEAD LOST: the ${form} form has no working email settings. Check RESEND_API_KEY, RESEND_FROM_EMAIL and RADARFLOW_DEMO_EMAIL.`
  );

const shortHash = (value: string) =>
  createHash("sha256").update(value).digest("hex").slice(0, 32);

const requestKey = (form: RequestForm, visitor: string) =>
  shortHash(`${form}:${visitor.toLowerCase()}`);

/** The same form and address always give the same ticket, so repeats and notes match. */
const ticketFor = (key: string) =>
  `RF-${String(Number.parseInt(key.slice(0, 12), 16) % 1_000_000).padStart(6, "0")}`;

async function readSentKeys() {
  const jar = await cookies();
  return jar.get(sentCookie)?.value.split(".") ?? [];
}

/** Emails the team, then the visitor. One request per form and address. */
async function sendRequest(
  form: RequestForm,
  visitor: string,
  team: { heading: string; from: string; rows: Row[] },
  slot?: string
): Promise<RequestResult> {
  const config = readConfig();
  if (!config.success) {
    reportMissingConfig(form);
    return { status: "unavailable" };
  }

  const key = requestKey(form, visitor);
  const ticket = ticketFor(key);
  const alreadySent = await readSentKeys();
  if (alreadySent.includes(key)) {
    return { status: "duplicate", ticket };
  }

  const status = await sendEmail(config.data, `team-${key}`, {
    ...teamEmail(team.heading, [["Ticket", ticket], ...team.rows]),
    to: config.data.to,
    replyTo: visitor,
    subject: `[${ticket}] ${team.heading}: ${team.from}`,
  });
  if (status === "failed") {
    return { status };
  }

  const jar = await cookies();
  jar.set(sentCookie, [...alreadySent, key].slice(-20).join("."), {
    httpOnly: true,
    maxAge: rememberForSeconds,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  if (status === "sent") {
    // The request already reached the team, so a failed confirmation is not an error.
    await sendEmail(config.data, `visitor-${key}`, {
      ...visitorEmail(form, ticket, slot),
      to: visitor,
      // The sending domain can't receive mail, so point replies somewhere that can.
      replyTo: z.email().safeParse(contact).data,
      subject: `[${ticket}] We got your ${requestNames[form]}`,
    });
  }
  return { status, ticket };
}

export async function submitDemo(formData: FormData): Promise<RequestResult> {
  const parsed = requestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "invalid" };
  }

  const request = parsed.data;
  const quote = request.intent === "quote";
  const slot =
    request.intent === "demo"
      ? `${new Date(`${request.day}T12:00:00Z`).toLocaleDateString("en-US", {
          dateStyle: "full",
          timeZone: "UTC",
        })} at ${request.time} ET`
      : undefined;
  const heading = quote ? "New quote request" : "New call request";

  return await sendRequest(
    request.intent,
    request.email,
    {
      heading,
      from: request.company,
      rows: [
        ...(slot ? [["Time they picked", slot] as const] : []),
        ["Name", request.name],
        ["Work email", request.email],
        ["Company", request.company],
        ["Who they want to reach", request.audience],
        ["Emails a month", request.volume],
        ...visitRows(formData),
      ],
    },
    slot
  );
}

export async function submitCall(
  _previous: unknown,
  formData: FormData
): Promise<RequestResult & { email: string }> {
  const entry = formData.get("email");
  const email = typeof entry === "string" ? entry.trim() : "";
  if (!z.email().max(254).safeParse(email).success) {
    return { email, status: "invalid" };
  }
  const result = await sendRequest("signup", email, {
    heading: "New request for 3 free leads",
    from: email,
    rows: [
      ["Work email", email],
      ["Sent with", "The homepage email box"],
      ...visitRows(formData),
    ],
  });
  return { email, ...result };
}

const noteSchema = z.object({
  form: z.enum(["signup", "demo", "quote"]),
  email: z.email().max(254),
  note: z.string().trim().min(1).max(1000),
});

/** Sends the team an extra note from someone whose request we already have. */
export async function submitNote(
  form: RequestForm,
  email: string,
  note: string
) {
  const parsed = noteSchema.safeParse({ form, email, note });
  if (!parsed.success) {
    return "invalid";
  }
  const request = parsed.data;
  const key = requestKey(request.form, request.email);
  // Only a browser that already sent this request can add to it.
  if (!(await readSentKeys()).includes(key)) {
    return "failed";
  }
  const config = readConfig();
  if (!config.success) {
    reportMissingConfig(request.form);
    return "unavailable";
  }

  const result = await sendEmail(
    config.data,
    `note-${key}-${shortHash(request.note)}`,
    {
      to: config.data.to,
      replyTo: request.email,
      subject: `[${ticketFor(key)}] Extra note from ${request.email}`,
      ...teamEmail("Extra note on a request", [
        ["Ticket", ticketFor(key)],
        ["Work email", request.email],
        ["Added to", `Their ${requestNames[request.form]}`],
        ["Note", request.note],
      ]),
    }
  );
  return result === "duplicate" ? "sent" : result;
}
