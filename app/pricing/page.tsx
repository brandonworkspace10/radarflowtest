import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection, QuestionSection } from "../home-sections";
import landing from "../landing.module.css";
import { PageShell } from "../page-shell";
import styles from "../pages.module.css";
import {
  formatNumber,
  monthly,
  peopleReached,
  pilot,
  pricingDescription,
  pricingFaq,
} from "../site-data";

export const metadata: Metadata = {
  title: `Pricing: $${formatNumber(pilot.price)} to start, then $${formatNumber(monthly.price)} a month`,
  description: pricingDescription,
};

const emails = formatNumber(monthly.emails);

const volume = [
  {
    title: `About ${peopleReached(monthly.emails)} people a month`,
    text: `If each person gets a first email and two follow-ups, ${emails} emails reach about ${peopleReached(monthly.emails)} people.`,
  },
  {
    title: "Written for the reader",
    text: "Each email is written for the person’s role and company, using facts you’ve approved.",
  },
  {
    title: "Replies don’t count",
    text: "We answer routine replies as part of the price. Those answers don’t use up your emails.",
  },
] as const;

export default function PricingPage() {
  return (
    <PageShell>
      <PricingSection />
      <section aria-labelledby="volume-title" className={landing.band}>
        <div className={landing.inner}>
          <h2 className={landing.title} id="volume-title">
            <span>What {emails} emails</span> gets you.
          </h2>
          <div className={styles.promises}>
            {volume.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            Some agencies send 6,000 or more emails a month for a similar price.
            If volume matters most to you, see{" "}
            <Link href="/resources/cold-email-agency-pricing">
              what nine agencies charge
            </Link>{" "}
            first.
          </p>
        </div>
      </section>
      <QuestionSection
        id="pricing-questions"
        items={pricingFaq}
        light="Questions"
        strong="about pricing."
        tone={landing.pale}
      />
    </PageShell>
  );
}
