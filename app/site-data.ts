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

/* The offer. Every page reads these, so change plans and prices here only.
   Emails a month are emails a workday times 22 workdays. */
const workdays = 22;
export const emailsPerPerson = 3;

const formatter = new Intl.NumberFormat("en-US");
export const formatNumber = (value: number) => formatter.format(value);

export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 200,
    perDay: 20,
    emails: 20 * workdays,
    customLeads: false,
    flag: "Public records",
    summary: "New leads from public records",
  },
  {
    id: "growth",
    name: "Growth",
    price: 500,
    perDay: 50,
    emails: 50 * workdays,
    customLeads: true,
    flag: "Custom lead generation",
    summary: "Adds custom lead generation and your old leads",
  },
  {
    id: "custom",
    name: "Custom",
    price: 1500,
    perDay: 150,
    emails: 150 * workdays,
    customLeads: true,
    flag: "Most outreach",
    summary: "Everything in Growth, at three times the volume",
  },
] as const;

export const [starter, growth, custom] = plans;

/** People reached when everyone gets a first email and two follow-ups. */
export const peopleReached = (emails: number) =>
  formatNumber(Math.floor(emails / emailsPerPerson / 10) * 10);

const planPrices = plans.map(
  ({ name, price }) => `${name} is $${formatNumber(price)}`
);

export const pricingAnswer = `${planPrices[0]} a month for up to ${formatNumber(starter.emails)} emails. ${planPrices[1]} for up to ${formatNumber(growth.emails)}, and ${planPrices[2]} for up to ${formatNumber(custom.emails)}. Follow-ups are included in those numbers, and we do the work on every plan.`;

/** Shorter than pricingAnswer, so search results show all of it. */
export const pricingDescription = `Three done-for-you email plans: ${plans.map(({ name, price }) => `${name} at $${formatNumber(price)}`).join(", ")} a month. Compare lead sources and emails sent.`;

export const stopRules =
  "As soon as someone replies or opts out. We also leave out anyone who has opted out before.";

/** The main menu, in order. */
export const pages = [
  ["What we do", "/service"],
  ["Old-lead recovery", "/old-lead-recovery"],
  ["How it works", "/how-it-works"],
  ["Industries", "/solutions"],
  ["Why RadarFlow", "/why-radarflow"],
  ["Pricing", "/pricing"],
  ["Guides", "/resources"],
] as const;

/** The tabs on a computer. The phone menu and the footer list every page. */
export const tabs: readonly string[] = [
  "/how-it-works",
  "/solutions",
  "/why-radarflow",
  "/pricing",
];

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
  "/": "2026-12-28",
  "/old-lead-recovery": "2026-12-28",
  "/service": "2026-12-28",
  "/how-it-works": "2026-12-28",
  "/solutions": "2026-12-28",
  "/solutions/it-services": "2026-12-28",
  "/why-radarflow": "2026-12-28",
  "/pricing": "2026-12-28",
  "/resources": "2026-12-28",
  "/resources/how-to-follow-up-on-a-quote": "2026-12-28",
  "/resources/cold-email-agency-pricing": "2026-12-28",
};

export type Question = readonly [question: string, answer: string];

/** Answers used on more than one page. */
const answers = {
  whatIsIt: [
    "What is RadarFlow?",
    `${definition} It isn’t software, so there’s nothing to log in to or learn. We use AI to help write and send the emails, and we only use facts you’ve approved.`,
  ],
  plans: [
    "What’s the difference between the plans?",
    `Where the leads come from and how many emails we send. Starter uses public records and sends up to ${starter.perDay} emails a workday. Growth adds custom lead generation and your old leads, and sends up to ${growth.perDay}. Custom has everything in Growth and sends up to ${custom.perDay}.`,
  ],
  sources: [
    "Where do the leads come from?",
    "Starter uses public records, such as city inspections and violations, to find businesses that may need what you sell. Growth and Custom add custom lead generation, where we look for the kind of customers you describe.",
  ],
  list: [
    "Do I need a lead list?",
    "No. We find new leads on every plan. If you have old quotes or past inquiries, Growth and Custom follow up with those too.",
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
  answers.plans,
  answers.sources,
  answers.list,
  answers.cost,
  answers.guarantee,
];

export const pricingFaq: readonly Question[] = [
  answers.plans,
  answers.sources,
  answers.list,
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
    "Which plans include it?",
    `Growth, at $${formatNumber(growth.price)} a month, and Custom, at $${formatNumber(custom.price)} a month. Starter only covers new leads from public records.`,
  ],
  [
    "Can I use a list I bought?",
    "No. This is for people who contacted you first. Leave off bought or scraped contacts, and anyone who asked you to stop emailing.",
  ],
  answers.stop,
  answers.guarantee,
];

export const serviceFaq: readonly Question[] = [
  answers.plans,
  answers.sources,
  [
    "Do you use AI?",
    "Yes. We use AI to help write and send the emails. You approve the facts we can use, and any question that needs your judgment goes to you.",
  ],
  answers.questions,
  answers.stop,
  answers.limit,
  answers.guarantee,
];
