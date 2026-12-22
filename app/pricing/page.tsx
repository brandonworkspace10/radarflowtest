import type { Metadata } from "next";
import { PricingSection, Questions } from "../home-sections";
import landing from "../landing.module.css";
import { PageShell } from "../page-shell";
import { RequestButton } from "../request-button";
import { faq, pricingAnswer } from "../site-data";

export const metadata: Metadata = {
  title: "Pricing — Radarflow",
  description: pricingAnswer,
};

const billingQuestions = [
  "What happens when the trial ends?",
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
            <span>Questions</span> about plans.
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
