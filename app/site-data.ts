export const siteUrl = "https://www.radarflow.tech";
export const contact = process.env.RADARFLOW_CONTACT_EMAIL;
export const bookingUrl = process.env.RADARFLOW_BOOKING_URL;

/* The offer. Every page reads these, so change terms and prices here only. */
export const pilot = {
  price: 500,
  days: 30,
  leads: 100,
  emailsPerLead: 3,
} as const;

export const plans = [
  {
    id: "pilot",
    name: "Pilot",
    price: pilot.price,
    term: `for ${pilot.days} days`,
    billing: "One payment, no renewal",
    emails: pilot.leads * pilot.emailsPerLead,
    followUps: `Up to ${pilot.emailsPerLead - 1}`,
    newBuyers: false,
    summary: "We follow up with leads that went quiet",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: 1500,
    term: "a month",
    billing: "Billed monthly",
    emails: 2500,
    followUps: "No set limit",
    newBuyers: true,
    summary: "Past leads, plus new buyers we find for you",
  },
] as const;

const [, monthly] = plans;

const formatter = new Intl.NumberFormat("en-US");
export const formatNumber = (value: number) => formatter.format(value);

/** People reached when everyone gets a first email and two follow-ups. */
export const peopleReached = (emails: number) =>
  formatNumber(Math.floor(emails / 3 / 10) * 10);

export const pricingAnswer = `The pilot is $${formatNumber(pilot.price)} for ${pilot.days} days and covers up to ${pilot.leads} past leads. After that, it’s $${formatNumber(monthly.price)} a month for up to ${formatNumber(monthly.emails)} emails, including follow-ups and finding new buyers. Both are fully managed.`;

/** Shorter than pricingAnswer, so search results show all of it. */
export const pricingDescription = `Start with a $${formatNumber(pilot.price)}, ${pilot.days}-day pilot on up to ${pilot.leads} past leads. Then $${formatNumber(monthly.price)} a month for up to ${formatNumber(monthly.emails)} emails, new buyers included.`;

export const leadSources =
  "For the pilot, yes. It uses leads you already have, like old quotes and past inquiries. On the monthly plan we can also find new buyers for you, or do both.";

export const stopRules =
  "We exclude anyone who previously opted out. On every plan, automated follow-ups stop when a contact replies or opts out.";

export const pages = [
  ["Service", "/service"],
  ["How it works", "/how-it-works"],
  ["Solutions", "/solutions"],
  ["Why Radarflow", "/why-radarflow"],
  ["Pricing", "/pricing"],
  ["Resources", "/resources"],
] as const;

/** When each page's words last changed. Search engines read these dates, so
    change one only when that page's content really changes. */
export const updated: Record<"/" | (typeof pages)[number][1], string> = {
  "/": "2026-12-26",
  "/service": "2026-12-26",
  "/how-it-works": "2026-12-26",
  "/solutions": "2026-12-26",
  "/why-radarflow": "2026-12-26",
  "/pricing": "2026-12-26",
  "/resources": "2026-12-26",
};

export const faq = [
  [
    "Is this software?",
    "No. We build your email engine and run it for you, so there’s nothing to log in to or learn. We use AI to help write and send the emails. You approve the facts we can use, and we run the outreach for you.",
  ],
  [
    "How does the pilot work?",
    `Book a call first. If it’s a fit, the pilot is $${formatNumber(pilot.price)}. You send us up to ${pilot.leads} past leads, and we email each one up to ${pilot.emailsPerLead} times. The ${pilot.days} days start when your first email goes out, not when you pay.`,
  ],
  ["Do I need a lead list?", leadSources],
  [
    `What happens after the ${pilot.days} days?`,
    `The emails stop, and nothing renews on its own. If you want to keep going, it’s $${formatNumber(monthly.price)} a month.`,
  ],
  ["How much does it cost?", pricingAnswer],
  [
    "Are replies or bookings guaranteed?",
    "No. We manage the outreach, but each buyer decides whether to respond or move forward.",
  ],
  [
    "What counts toward my email limit?",
    "Each first email and each automatic follow-up counts as one email. The limit covers emails sent, not unique contacts or guaranteed delivery. Replies you receive and our answers to them don’t count.",
  ],
  ["When do follow-ups stop?", stopRules],
  [
    "Which questions can Radarflow answer?",
    "We use the information you approve about your business. If a question needs your judgment, we flag it for you.",
  ],
] as const;
