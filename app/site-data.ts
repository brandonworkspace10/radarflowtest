export const contact = process.env.RADARFLOW_CONTACT_EMAIL;
export const bookingUrl = process.env.RADARFLOW_BOOKING_URL;

/* The offer. Every page reads these, so change terms and prices here only. */
export const trial = { days: 14, leads: 50, emailsPerLead: 3 } as const;

export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 299,
    emails: 1000,
    newBuyers: false,
    summary: "Win back leads that went quiet",
  },
  {
    id: "growth",
    name: "Growth",
    price: 699,
    emails: 2500,
    newBuyers: true,
    summary: "Past leads, plus new buyers we find for you",
  },
  {
    id: "pro",
    name: "Pro",
    price: 1299,
    emails: 5000,
    newBuyers: true,
    summary: "Everything in Growth, with twice the reach",
  },
] as const;

const formatter = new Intl.NumberFormat("en-US");
export const formatNumber = (value: number) => formatter.format(value);

/** People reached when everyone gets a first email and two follow-ups. */
export const peopleReached = (emails: number) =>
  formatNumber(Math.floor(emails / 3 / 10) * 10);

export const pricingAnswer = `${plans
  .map(
    ({ name, price, emails }) =>
      `${name} is $${formatNumber(price)} a month for up to ${formatNumber(emails)} emails`
  )
  .join(
    ". "
  )}. Follow-ups count toward those limits. Growth and Pro include finding new buyers. Enterprise pricing depends on your monthly volume.`;

export const leadSources =
  "The free trial and Starter use your existing leads. On Growth and Pro we can also find new buyers for you, or combine both.";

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
  [
    "How does the free trial work?",
    `Enter your work email and we’ll contact you to set it up. You send us up to ${trial.leads} past leads, and we email each one up to ${trial.emailsPerLead} times over ${trial.days} days. The ${trial.days} days start when your campaign launches, not when you sign up.`,
  ],
  [
    "What happens when the trial ends?",
    "The emails stop. We never ask for a card, so nothing is charged. If you want to keep going, you choose a plan.",
  ],
  ["Do I need a lead list?", leadSources],
  ["How much does it cost?", pricingAnswer],
  [
    "What counts toward my email limit?",
    "Each first email and each automatic follow-up counts as one email. The limit covers emails sent, not unique contacts or guaranteed delivery. Replies you receive and our answers to them don’t count.",
  ],
  ["When do follow-ups stop?", stopRules],
  [
    "Which questions can Radarflow answer?",
    "We use the information you approve about your business. If a question needs your judgment, we flag it for you.",
  ],
  [
    "Are replies or bookings guaranteed?",
    "No. We manage the outreach, but each buyer decides whether to respond or move forward.",
  ],
] as const;
