import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { examples } from "../examples";
import { More, QuestionSection } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import {
  formatNumber,
  monthly,
  peopleReached,
  pilot,
  serviceFaq,
} from "../site-data";
import { ServiceData } from "../structured-data";

export const metadata: Metadata = {
  title: "Cold email and lead follow-up service for B2B",
  description:
    "We write, send and answer outreach and follow-up emails for B2B companies. See what is included, who does what, and how replies are handled.",
};

const price = `$${formatNumber(monthly.price)}`;
const [sample] = examples;

const brief = [
  ["What you sell", "IT support for companies with several offices"],
  ["Who buys it", "Law firms with more than one location"],
  ["What we can say", "We support both Macs and PCs"],
  ["Ask me first", "Matching another provider’s contract terms"],
] as const;

const matches = [
  ["Director of operations", "Multi-location law firm"],
  ["Practice manager", "Group of medical offices"],
  ["Office manager", "Regional accounting firm"],
  ["Business manager", "Private school"],
] as const;

const jobs = [
  {
    title: "New prospects who fit",
    text: "We find companies that match your description, work out who can approve the purchase and write to that person. Your old leads can go in too.",
    panel: (
      <ul className={styles.matches}>
        {matches.map(([buyer, company]) => (
          <li key={company}>
            <Check aria-hidden size={18} />
            <span>
              <strong>{buyer}</strong>
              {company}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Emails that stick to your facts",
    text: "Before we write anything, we learn what you sell, who you serve and how you talk to customers. You approve the facts, and we only use what you’ve approved.",
    panel: (
      <dl className={styles.brief}>
        {brief.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "Cold emails written for one reader",
    text: "Each email is written for the person’s role and company. With an old lead, we pick up the original conversation instead of starting over.",
    panel: (
      <div className={styles.letter}>
        <span>To: {sample.buyer}</span>
        <strong>{sample.subject}</strong>
        <p>{sample.first}</p>
      </div>
    ),
  },
  {
    title: "Follow-up that knows when to stop",
    text: "People miss emails, so we follow up for you. The follow-ups stop as soon as someone replies or opts out.",
    panel: (
      <ol className={styles.schedule}>
        <li>First email</li>
        <li>First follow-up</li>
        <li>Second follow-up</li>
        <li data-stop="true">They reply, and the follow-ups stop</li>
      </ol>
    ),
  },
  {
    title: "Replies answered or flagged",
    text: "We answer routine questions using details you’ve approved. If a question needs your judgment, we flag it and wait for you.",
    panel: (
      <div className={styles.replies}>
        <p>{sample.question}</p>
        <p data-from="radarflow">{sample.answer}</p>
        <p>{sample.decision}</p>
        <p data-from="flag">Flagged for you</p>
      </div>
    ),
  },
] as const;

const facts = [
  ["Price", `${price} a month, billed monthly`],
  [
    "Emails",
    `Up to ${formatNumber(monthly.emails)} a month, follow-ups included`,
  ],
  [
    "People",
    `About ${peopleReached(monthly.emails)} a month, at three emails each`,
  ],
  ["Who we write to", "New prospects we find, your old leads, or both"],
  ["Replies", "Routine questions answered, the rest flagged for you"],
  ["Interested people", "Passed to you, so you take the conversation"],
] as const;

export default function ServicePage() {
  return (
    <PageShell>
      <ServiceData
        description="We find companies that fit, write to the person who decides, follow up and answer routine replies. Interested people are passed to the client."
        id="monthly"
      />
      <PageIntro
        action={
          <>
            <RequestButton place="Monthly service intro" />
            <Link className={landing.textLink} href="/pricing">
              See pricing
            </Link>
          </>
        }
        light="Managed cold email"
        strong="and lead follow-up for B2B companies."
      >
        This is our monthly service: outsourced lead generation by email, for{" "}
        {price} a month. We find companies that fit, write to the person who
        decides, follow up and answer the routine replies. You take over when
        someone is interested.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <ul className={`${landing.inner} ${styles.jobs}`}>
          {jobs.map(({ title, text, panel }) => (
            <li key={title}>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
              <div className={styles.panel}>{panel}</div>
            </li>
          ))}
        </ul>
        <p className={`${landing.inner} ${styles.note}`}>
          The example is an IT services company. The company, contacts and
          emails are samples, not customers.
        </p>
      </section>
      <section
        aria-labelledby="included-title"
        className={`${landing.band} ${landing.pale}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="included-title">
            <span>What you get</span> each month.
          </h2>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section
        aria-labelledby="start-title"
        className={`${landing.band} ${landing.oak}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="start-title">
            <span>Not ready for monthly?</span> Start with your old leads.
          </h2>
          <p className={landing.lead}>
            Old-lead recovery costs ${formatNumber(pilot.price)}, once. We
            follow up with up to {pilot.leads} people who asked about your work
            and went quiet. It ends after {pilot.days} days and nothing renews.
          </p>
          <More href="/old-lead-recovery">See old-lead recovery</More>
        </div>
      </section>
      <QuestionSection
        items={serviceFaq}
        light="Questions about"
        strong="the monthly service."
      />
    </PageShell>
  );
}
