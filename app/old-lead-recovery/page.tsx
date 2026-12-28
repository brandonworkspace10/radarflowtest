import type { Metadata } from "next";
import Link from "next/link";
import { QuestionSection, WhenTheyReply } from "../home-sections";
import { IndustryWalkthrough } from "../industry-walkthrough";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import {
  custom,
  emailsPerPerson,
  formatNumber,
  growth,
  recoveryFaq,
  starter,
} from "../site-data";
import { ServiceData } from "../structured-data";
import { QuoteCalculator } from "./quote-calculator";

const price = `$${formatNumber(growth.price)}`;

export const metadata: Metadata = {
  title: `Old lead and quote follow-up service from ${price} a month`,
  description: `Send us your old quotes and leads. We email each one up to ${emailsPerPerson} times and pass interested people to you. Part of Growth, from ${price} a month.`,
};

const facts = [
  ["Who we email", "The old quotes, inquiries and past customers you send us"],
  [
    "Emails",
    `Up to ${emailsPerPerson} to each person: a first email and ${emailsPerPerson - 1} follow-ups`,
  ],
  ["Replies", "Routine questions answered, using facts you’ve approved"],
  ["Interested people", "Passed to you, so you take the conversation"],
  [
    "Volume",
    `Part of your ${formatNumber(growth.emails)} emails a month on Growth, or ${formatNumber(custom.emails)} on Custom`,
  ],
  [
    "Price",
    `Included in Growth, at ${price} a month, and Custom, at $${formatNumber(custom.price)}`,
  ],
] as const;

const steps = [
  {
    title: "We get on a call",
    text: "You tell us what you sell and what happened with your old leads. If it isn’t a fit, we’ll say so.",
  },
  {
    title: "You send the list",
    text: "Names, email addresses and what each person asked about. We leave out anyone who has opted out.",
  },
  {
    title: "You approve the facts",
    text: "You confirm what we can say, and what we should check with you first.",
  },
  {
    title: "We write and follow up",
    text: `Each person gets up to ${emailsPerPerson} emails. The emails stop when they reply or opt out.`,
  },
  {
    title: "You talk to the interested ones",
    text: "We pass them to you. Meanwhile, we use the rest of your emails to find new leads.",
  },
] as const;

const goodFit = [
  "You sell to other businesses",
  "You have old quotes or inquiries that nobody chased",
  "One sale is worth a good deal more than a month’s price",
] as const;

const badFit = [
  "You sell to homeowners or shoppers",
  "Your only list is one you bought",
  "You need a guaranteed number of replies or meetings",
] as const;

export default function OldLeadRecoveryPage() {
  return (
    <PageShell>
      <ServiceData
        description={`We email old leads up to ${emailsPerPerson} times each, answer routine questions and pass interested people to the client.`}
        id="old-leads"
      />
      <PageIntro
        action={
          <>
            <RequestButton place="Old-lead recovery intro" />
            <Link className={landing.textLink} href="#calculator">
              See if it’s worth it
            </Link>
          </>
        }
        light="Old-lead recovery"
        strong="for quotes and inquiries that went quiet."
      >
        Send us the people who asked about your work and never bought. We email
        each one up to {emailsPerPerson} times, answer the routine questions and
        pass interested people to you. It’s part of Growth, at {price} a month,
        and Custom.
      </PageIntro>

      <section
        aria-labelledby="included-title"
        className={`${landing.band} ${styles.flush}`}
      >
        <div className={landing.inner}>
          <h2 className={styles.subhead} id="included-title">
            What’s included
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
        aria-labelledby="sample-title"
        className={`${landing.band} ${landing.blue}`}
        id="sample"
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="sample-title">
            <span>Four old leads,</span> and what we’d send each one.
          </h2>
          <p className={landing.lead}>
            One went silent, one thought it cost too much, one had bad timing
            and one chose someone else. Each gets a different email.
          </p>
          <IndustryWalkthrough only="An old lead" />
        </div>
      </section>

      <section aria-labelledby="steps-title" className={landing.band}>
        <div className={landing.inner}>
          <h2 className={landing.title} id="steps-title">
            <span>How it runs,</span> from the first call to a reply.
          </h2>
          <ol className={styles.shortSteps}>
            {steps.map(({ title, text }, index) => (
              <li key={title}>
                <span className={styles.number}>{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.note}>
            Not sure who to include? Read{" "}
            <Link href="/resources#lead-list">
              how to pick which old leads to send
            </Link>
            .
          </p>
        </div>
      </section>

      <WhenTheyReply />

      <section
        aria-labelledby="calculator-title"
        className={`${landing.band} ${landing.pale}`}
        id="calculator"
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="calculator-title">
            <span>Is {price} a month worth it?</span> Try your own numbers.
          </h2>
          <p className={landing.lead}>
            Every number below is a guess you can change. We’ve started with
            cautious ones, and the low end is nothing at all.
          </p>
          <QuoteCalculator />
          <p className={styles.note}>
            This is an estimate, not a forecast. It counts sales, not profit.
            Nobody can promise how many old leads will buy, and we don’t. For
            scale, about 3 in every 100 people reply to the average cold email,
            according to{" "}
            <a
              href="https://instantly.ai/report-page"
              rel="noopener"
              target="_blank"
            >
              Instantly’s benchmark report
            </a>
            . Your old leads know who you are, but a reply still isn’t a sale.
          </p>
        </div>
      </section>

      <section aria-labelledby="fit-title" className={landing.band}>
        <div className={landing.inner}>
          <h2 className={landing.title} id="fit-title">
            <span>Who it suits,</span> and who it doesn’t.
          </h2>
          <div className={styles.fit}>
            <div>
              <h3>A good fit</h3>
              <ul>
                {goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Not a fit</h3>
              <ul>
                {badFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.note}>
            No old leads yet?{" "}
            <Link href="/pricing">
              Starter, at ${formatNumber(starter.price)} a month
            </Link>
            , finds new ones for you.
          </p>
        </div>
      </section>

      <QuestionSection
        items={recoveryFaq}
        light="Questions about"
        more={
          <p className={landing.more}>
            <Link
              className={landing.textLink}
              href="/resources/how-to-follow-up-on-a-quote"
            >
              Rather do it yourself? Read the guide
            </Link>
          </p>
        }
        strong="old-lead recovery."
        tone={landing.pale}
      />
    </PageShell>
  );
}
