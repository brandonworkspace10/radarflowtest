export const siteUrl = "https://www.radarflow.tech";
export const contact = process.env.RADARFLOW_CONTACT_EMAIL;
export const bookingUrl = process.env.RADARFLOW_BOOKING_URL;

/** The one sentence that says what RadarFlow is. Use it word for word on
    profiles and listings too, so everyone sees the same description. */
export const definition =
  "RadarFlow is a done-for-you email service that follows up with old leads and finds new prospects for companies that sell to other businesses.";

/** Facts about the company behind the site. Fill in each one once it's
    confirmed. The footer and the search engine data show only what's here. */
export const company: {
  legalName?: string;
  address?: string;
  email?: string;
  profiles?: readonly string[];
} = {};

/* The offer. Every page reads these, so change terms and prices here only.
   Old-lead recovery is the way in. The monthly service is the larger job. */
export const pilot = {
  price: 500,
  days: 30,
  leads: 100,
  emailsPerLead: 3,
} as const;

const monthlyEmails = 2500;

const formatter = new Intl.NumberFormat("en-US");
export const formatNumber = (value: number) => formatter.format(value);

export const plans = [
  {
    id: "pilot",
    name: "Old-lead recovery",
    href: "/old-lead-recovery",
    price: pilot.price,
    term: `for ${pilot.days} days`,
    billing: "One payment, no renewal",
    emails: pilot.leads * pilot.emailsPerLead,
    followUps: `Up to ${pilot.emailsPerLead - 1} each`,
    newProspects: false,
    summary: "We follow up with leads that went quiet",
  },
  {
    id: "monthly",
    name: "Monthly service",
    href: "/service",
    price: 1500,
    term: "a month",
    billing: "Billed monthly",
    emails: monthlyEmails,
    followUps: `Part of your ${formatNumber(monthlyEmails)} emails`,
    newProspects: true,
    summary: "New prospects, plus ongoing follow-up",
  },
] as const;

export const [, monthly] = plans;

/** People reached when everyone gets a first email and two follow-ups. */
export const peopleReached = (emails: number) =>
  formatNumber(Math.floor(emails / 3 / 10) * 10);

export const pricingAnswer = `Old-lead recovery is $${formatNumber(pilot.price)} for ${pilot.days} days and covers up to ${pilot.leads} old leads. The monthly service is $${formatNumber(monthly.price)} a month for up to ${formatNumber(monthly.emails)} emails, including follow-ups and finding new prospects. We do the work on both.`;

/** Shorter than pricingAnswer, so search results show all of it. */
export const pricingDescription = `Old-lead recovery is $${formatNumber(pilot.price)} for ${pilot.days} days and up to ${pilot.leads} old leads. The monthly service is $${formatNumber(monthly.price)} a month and finds new prospects too.`;

export const stopRules =
  "As soon as someone replies or opts out. We also leave out anyone who has opted out before.";

/** The main menu, in order. */
export const pages = [
  ["Old-lead recovery", "/old-lead-recovery"],
  ["Monthly service", "/service"],
  ["How it works", "/how-it-works"],
  ["Industries", "/solutions"],
  ["Why RadarFlow", "/why-radarflow"],
  ["Pricing", "/pricing"],
  ["Guides", "/resources"],
] as const;

/** Pages that sit under one of the menu pages. */
export const subpages = [
  ["IT services", "/solutions/it-services"],
  ["How to follow up on a quote", "/resources/how-to-follow-up-on-a-quote"],
  ["Cold email agency pricing", "/resources/cold-email-agency-pricing"],
] as const;

export type Path =
  | "/"
  | (typeof pages)[number][1]
  | (typeof subpages)[number][1];

/** When each page's words last changed. Search engines read these dates, so
    change one only when that page's content really changes. */
export const updated: Record<Path, string> = {
  "/": "2026-12-26",
  "/old-lead-recovery": "2026-12-26",
  "/service": "2026-12-26",
  "/how-it-works": "2026-12-26",
  "/solutions": "2026-12-26",
  "/solutions/it-services": "2026-12-26",
  "/why-radarflow": "2026-12-26",
  "/pricing": "2026-12-26",
  "/resources": "2026-12-26",
  "/resources/how-to-follow-up-on-a-quote": "2026-12-26",
  "/resources/cold-email-agency-pricing": "2026-12-26",
};

export type Question = readonly [question: string, answer: string];

/** Answers used on more than one page. */
const answers = {
  whatIsIt: [
    "What is RadarFlow?",
    `${definition} It isn’t software, so there’s nothing to log in to or learn. We use AI to help write and send the emails, and we only use facts you’ve approved.`,
  ],
  recovery: [
    "How does old-lead recovery work?",
    `Book a call first. If it’s a fit, it costs $${formatNumber(pilot.price)}. You send us up to ${pilot.leads} old leads, and we email each one up to ${pilot.emailsPerLead} times. The ${pilot.days} days start when your first email goes out, not when you pay.`,
  ],
  monthly: [
    "What does the monthly service add?",
    `New prospects. We find companies that fit your description, work out who makes the decision and write to that person. We keep following up with your old leads too. It’s $${formatNumber(monthly.price)} a month for up to ${formatNumber(monthly.emails)} emails.`,
  ],
  list: [
    "Do I need a lead list?",
    "For old-lead recovery, yes. It uses leads you already have, like old quotes and past inquiries. For the monthly service, no. We can find new prospects for you, work your old leads, or do both.",
  ],
  after: [
    `What happens after the ${pilot.days} days?`,
    `The emails stop, and nothing renews on its own. If you want to keep going, the monthly service is $${formatNumber(monthly.price)} a month.`,
  ],
  cost: ["How much does it cost?", pricingAnswer],
  guarantee: [
    "Are replies or bookings guaranteed?",
    "No. We manage the outreach, but each person decides whether to reply or buy.",
  ],
  limit: [
    "What counts toward my email limit?",
    "Each first email and each automatic follow-up counts as one email. The limit covers emails sent, not unique contacts or guaranteed delivery. Replies you receive and our answers to them don’t count.",
  ],
  stop: ["When do follow-ups stop?", stopRules],
  questions: [
    "Which questions can RadarFlow answer?",
    "Anything covered by the facts you’ve approved about your business. If a question needs your judgment, we flag it for you.",
  ],
} as const satisfies Record<string, Question>;

export const faq: readonly Question[] = Object.values(answers);

/** The questions a first-time visitor asks, for the homepage. */
export const homeFaq: readonly Question[] = [
  answers.whatIsIt,
  answers.recovery,
  answers.monthly,
  answers.list,
  answers.after,
  answers.cost,
  answers.guarantee,
];

export const pricingFaq: readonly Question[] = [
  answers.list,
  answers.after,
  answers.limit,
  answers.guarantee,
];

export const recoveryFaq: readonly Question[] = [
  [
    "What is old-lead recovery?",
    "Following up with people who once asked about your work and never bought: old quotes, missed inquiries and anyone who said “not right now.” Some companies call it database reactivation or lead reactivation. We do it by email.",
  ],
  [
    "What do I need to send you?",
    "A name, an email address and what the person asked about. When you last spoke and what happened help too, but a few gaps are fine.",
  ],
  [
    `Can I send fewer than ${pilot.leads} old leads?`,
    `Yes. The $${formatNumber(pilot.price)} covers any number up to ${pilot.leads}.`,
  ],
  [
    "Can I use a list I bought?",
    "No. This is for people who contacted you first. Leave off bought or scraped contacts, and anyone who asked you to stop emailing.",
  ],
  answers.after,
  answers.stop,
  answers.guarantee,
];

export const serviceFaq: readonly Question[] = [
  answers.list,
  [
    "Do you use AI?",
    "Yes. We use AI to help write and send the emails. You approve the facts we can use, and any question that needs your judgment goes to you.",
  ],
  answers.questions,
  answers.stop,
  answers.limit,
  answers.guarantee,
];
