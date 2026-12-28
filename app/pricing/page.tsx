import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection, QuestionSection } from "../home-sections";
import landing from "../landing.module.css";
import { PageShell } from "../page-shell";
import styles from "../pages.module.css";
import {
  custom,
  emailsPerPerson,
  formatNumber,
  peopleReached,
  pricingDescription,
  pricingFaq,
  starter,
} from "../site-data";

export const metadata: Metadata = {
  title: `Pricing: plans from $${formatNumber(starter.price)} a month`,
  description: pricingDescription,
};

const volume = [
  {
    title: `${emailsPerPerson} emails to each person`,
    text: `A first email and two follow-ups. That’s how ${starter.emails} emails on Starter reach about ${peopleReached(starter.emails)} people, and ${formatNumber(custom.emails)} on Custom reach about ${peopleReached(custom.emails)}.`,
  },
  {
    title: "Written for the reader",
    text: "Each email is written for the person’s role and company, using facts you’ve approved.",
  },
  {
    title: "Unlimited replies",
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
            <span>What your emails</span> get you.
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
            Some agencies send 6,000 or more emails a month for the price of
            Custom. If volume matters most to you, see{" "}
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
