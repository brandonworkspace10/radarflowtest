import Link from "next/link";
import type { ReactNode } from "react";
import { Questions } from "../../home-sections";
import landing from "../../landing.module.css";
import styles from "../../pages.module.css";
import {
  formatNumber,
  monthly,
  peopleReached,
  pilot,
  type Question,
} from "../../site-data";
import { Guide, type GuideFacts, guideMetadata, Source } from "../guide";

const facts: GuideFacts = {
  path: "/resources/cold-email-agency-pricing",
  headline: "Cold email agency pricing: what 9 agencies charge",
  description:
    "Nine cold email agencies publish prices from $500 to $3,500 a month. See what each one sends, who answers the replies and what costs extra.",
  published: "2026-12-26",
};

export const metadata = guideMetadata(facts);

const sections = [
  ["What nine agencies charge", "prices"],
  ["What changes the price", "drivers"],
  ["Other ways to pay", "models"],
  ["One campaign to old leads", "one-off"],
  ["What to ask before you pay", "ask"],
  ["Is it worth it?", "worth"],
  ["Common questions", "questions"],
] as const;

interface Row {
  name: string;
  /** The page the price was read on. */
  href: string;
  cells: readonly string[];
  ours?: boolean;
}

/* Other companies’ prices, as their own sites showed them on the date the
   guide gives. Read the pages again before you change that date. */
const agencyColumns = [
  "Agency",
  "Per month",
  "What it sends",
  "Who answers replies",
  "Terms",
] as const;

const agencies: readonly Row[] = [
  {
    name: "ProspectOut",
    href: "https://prospectout.com/pricing/",
    cells: [
      "$500",
      "Emails to 5,000 people",
      "They do on the $1,000 plan",
      "Month to month, no setup fee",
    ],
  },
  {
    name: "DoReach",
    href: "https://www.doreach.io/dfy/",
    cells: [
      "$625",
      "3,000 emails every working day",
      "You. They do on the $1,249 plan",
      "Nothing to pay on top",
    ],
  },
  {
    name: "One/Zero",
    href: "https://onezeromarketing.com/cold-email-agency",
    cells: ["$1,250", "Not priced by volume", "They do", "Month to month"],
  },
  {
    name: "Outbound System",
    href: "https://outboundsystem.com/pricing",
    cells: [
      "$1,499",
      "15,000 emails",
      "Not stated with the price",
      "Month to month, no setup fee",
    ],
  },
  {
    name: "ColdVanta",
    href: "https://www.coldvanta.com/pricing/",
    cells: [
      "$1,500",
      "About 6,000 emails to 1,500 people",
      "They do, or you can",
      "3-month minimum, $750 setup",
    ],
  },
  {
    name: "Sales.co",
    href: "https://sales.co/cold-email-services",
    cells: [
      "$1,500",
      "Up to 10,000 emails",
      "They do",
      "90 days paid up front, no setup fee",
    ],
  },
  {
    name: "RadarFlow (us)",
    href: monthly.href,
    ours: true,
    cells: [
      `$${formatNumber(monthly.price)}`,
      `Up to ${formatNumber(monthly.emails)} emails to about ${peopleReached(monthly.emails)} people`,
      "We answer the routine ones",
      monthly.billing,
    ],
  },
  {
    name: "OutreachBloom",
    href: "https://outreachbloom.com/pricing/",
    cells: [
      "$2,400",
      "Emails to 10,000 people or more",
      "They do",
      "Month to month",
    ],
  },
  {
    name: "OneAway",
    href: "https://oneaway.io/services/done-for-you",
    cells: [
      "$3,250",
      "Up to 20,000 emails to 10,000 people, plus LinkedIn",
      "They do",
      "3-month minimum, no setup fee",
    ],
  },
  {
    name: "DFY Automation",
    href: "https://dfyautomation.io/blog/cold-email-agency-pricing/",
    cells: [
      "$3,500",
      "1,000 to 5,000 emails a day, depending on the setup",
      "Interested ones come to you",
      "$1,100 to $5,000 setup",
    ],
  },
];

const drivers = [
  [
    "How many emails",
    "Outbound System charges $1,499 for 15,000 emails a month and $2,499 for 30,000. ColdVanta adds $500 for every extra 6,000.",
  ],
  [
    "Who answers the replies",
    "DoReach’s plan for 10,000 emails a day costs $999 a month if you answer the replies, or $1,249 if they do.",
  ],
  [
    "How long you commit",
    "Sales.co costs $2,500 a month with no commitment, or $1,500 a month if you pay for 90 days at once.",
  ],
  [
    "Setup",
    "ColdVanta charges $750, and DFY Automation charges $1,100 to $5,000. ProspectOut, Outbound System, Sales.co and OneAway say they charge nothing.",
  ],
  [
    "Other channels",
    "Outbound System’s plan with email, LinkedIn and AI phone calls starts at $2,999 a month.",
  ],
] as const;

const models: readonly (readonly [name: string, detail: ReactNode])[] = [
  [
    "Per meeting",
    <>
      Belkins{" "}
      <Source href="https://belkins.io/pay-per-appointment">
        starts at $750 a meeting
      </Source>
      , in packages of 10, plus $1,500 for setup. ProspectOut charges $100 a
      meeting plus $300 a month for tools, but only for medium and large
      companies.
    </>,
  ],
  [
    "A share of your sales",
    "One/Zero charges $2,000 for three months, plus 3% of sales from the meetings it books. ProspectOut has a plan at $300 a month plus 10% of each deal.",
  ],
];

const campaignColumns = [
  "Company",
  "Price",
  "What you get",
  "Who sends and answers",
] as const;

const campaigns: readonly Row[] = [
  {
    name: "RadarFlow (us)",
    href: "/old-lead-recovery",
    ours: true,
    cells: [
      `$${formatNumber(pilot.price)}`,
      `Up to ${pilot.leads} old leads, emailed up to ${pilot.emailsPerLead} times each over ${pilot.days} days`,
      "We send, and answer routine replies",
    ],
  },
  {
    name: "Flamcom",
    href: "https://flamcom.com/services/database-reactivation/",
    cells: [
      "From $1,000",
      "Your list cleaned, sending set up and a 3-email campaign",
      "They send in your name. Replies go to you",
    ],
  },
  {
    name: "Quote Revival",
    href: "https://quoterevival.com/",
    cells: [
      "$1,250",
      "Up to 500 old quotes sorted, four emails and reply templates. $750 for its first three clients",
      "You send and answer",
    ],
  },
];

const ask = [
  "How many people will you email each month, and how many times each?",
  "Where do the contacts come from?",
  "Which address and domain will the emails come from? For cold email it shouldn’t be your main one, because spam complaints could hurt your everyday mail.",
  "Who answers the replies, and how fast?",
  "What will I pay on top of the monthly price?",
  "What’s the shortest term, and how do I cancel?",
  "What counts as an interested person, or as a meeting?",
  "What do I keep if I leave: the list, the domains, the replies?",
] as const;

const questions: readonly Question[] = [
  [
    "How much does a cold email agency cost?",
    "The nine we checked start between $500 and $3,500 a month, and six of them start at $1,500 or less. Two say they add a setup fee, from $750 to $5,000.",
  ],
  [
    "How much should you pay for lead generation?",
    "Less than the profit it brings in. Take the profit from one typical customer, multiply it by the new customers you can realistically expect each month, and stay well under that number.",
  ],
  [
    "Is it cheaper to do it yourself?",
    "In money, yes. Software such as Instantly starts at about $47 a month. You’d also have to find the contacts, set up the sending addresses, write the emails and answer every reply.",
  ],
  [
    "Does cold email still work in 2026?",
    "It can, at low rates. Most people won’t reply, so it pays off when one customer is worth a lot to you. Nobody can promise you a number of replies or meetings.",
  ],
];

function PriceTable({
  columns,
  rows,
}: {
  columns: readonly string[];
  rows: readonly Row[];
}) {
  const [, ...labels] = columns;
  return (
    <table className={styles.prices}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, href, cells, ours }) => (
          <tr data-ours={ours} key={name}>
            <th scope="row">
              {ours ? (
                <Link href={href}>{name}</Link>
              ) : (
                <Source href={href}>{name}</Source>
              )}
            </th>
            {cells.map((cell, index) => (
              <td data-label={labels[index]} key={labels[index]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PricingGuidePage() {
  return (
    <Guide
      facts={facts}
      intro="Nine agencies that publish their prices start between $500 and $3,500 a month, and six of them start at $1,500 or less. What you pay depends mostly on how many emails go out and who answers the replies. We sell this service too, so our own price is in the table."
      light="Cold email agency pricing:"
      name="Cold email agency pricing"
      sections={sections}
      strong="what nine agencies charge."
    >
      <h2 id="prices">What nine agencies charge</h2>
      <p>
        This is the cheapest cold email plan each agency publishes, in order of
        price. We read every price on the agency’s own site on December 26,
        2026.
      </p>
      <PriceTable columns={agencyColumns} rows={agencies} />
      <p>
        Ours sends the fewest emails of any plan here that gives a number. Each
        one is written for the person’s role and company. If volume is what you
        want, pick one of the others.
      </p>
      <p>
        Agencies that publish a price may well be cheaper than the ones that
        don’t. LeadHaste, which sells a similar service, says{" "}
        <Source href="https://leadhaste.com/blog/cold-email-agency-pricing-2026">
          most charge $2,500 to $5,000 a month
        </Source>
        . Others, such as SalesHive,{" "}
        <Source href="https://saleshive.com/pricing">
          quote each client on a call
        </Source>
        .
      </p>

      <h2 id="drivers">What changes the price</h2>
      <dl className={styles.facts}>
        {drivers.map(([name, detail]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>

      <h2 id="models">Other ways to pay</h2>
      <p>
        Both of these sound safer than a monthly fee. They depend on the small
        print, so get it in writing: what counts as a meeting, and what happens
        when someone doesn’t show up.
      </p>
      <dl className={styles.facts}>
        {models.map(([name, detail]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>

      <h2 id="one-off">One campaign to old leads</h2>
      <p>
        If you already have a list of old quotes or inquiries, you don’t need a
        monthly plan to find out whether email works for you. We found three
        companies, including us, that publish a price for a single campaign.
      </p>
      <PriceTable columns={campaignColumns} rows={campaigns} />
      <aside className={styles.aside}>
        <p>
          <strong>Have quotes that nobody chased?</strong> Old-lead recovery
          follows up with up to {pilot.leads} old leads for $
          {formatNumber(pilot.price)}, once. It’s a small way to see whether
          email works for you.
        </p>
        <Link className={landing.textLink} href="/old-lead-recovery">
          See old-lead recovery
        </Link>
      </aside>

      <h2 id="ask">What to ask before you pay</h2>
      <p>Send every agency the same questions, including us.</p>
      <ol className={styles.numbered}>
        {ask.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>

      <h2 id="worth">Is it worth it?</h2>
      <p>
        Work back from what one new customer is worth to you. At $1,500 a month,
        a customer who brings in $3,000 of profit pays for two months. If a
        customer brings in $300, you’d need five new ones every month just to
        break even.
      </p>
      <p>
        Some agencies say the same. DoReach looks for deals worth $2,000 or
        more, and One/Zero turns away offers under about $3,000.
      </p>
      <p>
        Expect few replies, whoever you hire.{" "}
        <Source href="https://instantly.ai/cold-email-benchmark-report-2026">
          Instantly’s 2026 benchmark
        </Source>{" "}
        puts the average reply rate at 3.43%. Sales.co measured 2.66% across 1.3
        million emails, and says{" "}
        <Source href="https://sales.co/cold-email-services">
          more than half of those replies were automatic
        </Source>
        .
      </p>

      <h2 id="questions">Common questions</h2>
      <Questions items={questions} />

      <h2 id="sources">How we checked</h2>
      <p>
        We read each price on the company’s own site on December 26, 2026, and
        each name in the tables links to the page. This isn’t every agency, and
        we left out any that only quote on a call. We sell a competing service,
        so check the pages yourself before you decide.
      </p>
    </Guide>
  );
}
