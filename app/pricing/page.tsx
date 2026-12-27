import type { Metadata } from "next";
import { PricingSection, Questions } from "../home-sections";
import landing from "../landing.module.css";
import { PageShell } from "../page-shell";
import { RequestButton } from "../request-button";
import { faq, formatNumber, pilot, plans, pricingDescription } from "../site-data";

export const metadata: Metadata = {
  title: `Pricing: $${formatNumber(pilot.price)} pilot, then $${formatNumber(plans[1].price)} a month`,
  description: pricingDescription,
};

const billingQuestions: readonly string[] = [
  "Is this software?",
  `What happens after the ${pilot.days} days?`,
  "What counts toward my email limit?",
  "Do I need a lead list?",
];

export default function PricingPage() {
  return (
    <PageShell>
      <PricingSection
        demoAction={<RequestButton />}
        quoteAction={<RequestButton quote />}
      />
      <section aria-labelledby="pricing-questions" className={landing.band}>
        <div className={`${landing.inner} ${landing.faq}`}>
          <h2 className={landing.title} id="pricing-questions">
            <span>Questions</span> about pricing.
          </h2>
          <Questions
            items={faq.filter(([question]) =>
              billingQuestions.includes(question)
            )}
          />
        </div>
      </section>
    </PageShell>
  );
}
