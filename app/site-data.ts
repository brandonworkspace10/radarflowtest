export const contact =
  process.env.RADARFLOW_CONTACT_EMAIL || "hello@radarflow.com";
export const bookingUrl = process.env.RADARFLOW_BOOKING_URL;

const trialRequest = `Hi Radarflow,

I'd like to try the free 7-day lead revival campaign for my existing leads. Please contact me to arrange onboarding.

Company name: `;

export const trialLink = `mailto:${contact}?subject=Free%207-day%20lead%20revival%20trial&body=${encodeURIComponent(trialRequest)}`;

export const leadSources =
  "For the free trial, we review your existing list with you during onboarding. On paid plans, we can use your list, find new leads, or combine both.";

export const stopRules =
  "We exclude anyone who previously opted out. On every plan, automated follow-ups stop when a contact replies or opts out.";

export const serviceMenu = [
  {
    title: "Service",
    href: "/#service",
    items: [
      ["Lead sourcing", leadSources],
      [
        "Email outreach",
        "We write and send a personal message to reconnect with an existing lead or introduce your offer to a new buyer.",
      ],
      [
        "Reply handling",
        "We answer routine questions using information you’ve approved and flag anything else for your team.",
      ],
    ],
  },
] as { title: string; href: string; items: string[][] }[];

export const faq = [
  ["Do I need a lead list?", leadSources],
  [
    "How does the free trial work?",
    "Request the trial by email with your company name. We’ll arrange onboarding with you. Your 7 days start when the campaign launches. You get 70 credits in total, with a limit of 10 sends per day. Unused sends don’t increase the next day’s limit.",
  ],
  [
    "What counts as a credit?",
    "Each initial email and each automated follow-up costs one credit. A credit covers a send, not a unique contact or guaranteed delivery. Incoming replies and our individual answers don’t use credits.",
  ],
  [
    "How many follow-ups can I send?",
    "The trial includes up to two follow-ups per contact who hasn’t replied. Both count toward the daily and total limits. Paid plans allow unlimited follow-up steps within your monthly campaign email cap.",
  ],
  ["When do follow-ups stop?", stopRules],
  [
    "How much does managed outreach cost?",
    "Plans are priced by monthly email volume. See the pricing page for Starter, Growth, Pro, and Enterprise.",
  ],
  [
    "Which questions can Radarflow answer?",
    "We use the information you approve about your business. If a question needs your judgment, we flag it for you.",
  ],
  [
    "Are replies or bookings guaranteed?",
    "No. We manage the outreach, but each buyer decides whether to respond or move forward.",
  ],
] as const;
