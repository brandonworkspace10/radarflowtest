import type { Metadata } from "next";
import Link from "next/link";
import { examples } from "../examples";
import { ServicesSection } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";

export const metadata: Metadata = {
  title: "Lead follow-up and outreach by industry",
  description:
    "Sample emails and typical buyers for IT services, marketing agencies, recruiting agencies and commercial insurance brokers.",
};

/** Industries with a page of their own. Add one only when there’s something
    specific to say about it. */
const industryPages: Record<string, string> = {
  "it-services": "/solutions/it-services",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageIntro
        action={<RequestButton place="Industries intro" />}
        light="Email follow-up and outreach"
        strong="for B2B service companies."
      >
        This is for companies whose customers are other companies, and whose
        team has no time to write every email and chase every follow-up. Here’s
        who we’d write to in four industries.
      </PageIntro>
      <section
        aria-labelledby="industries-title"
        className={`${landing.band} ${landing.pale}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="industries-title">
            <span>Who we’d write to</span> in your industry.
          </h2>
          <div className={styles.industries}>
            {examples.map(
              ({ id, industry, company, buyer, reason, subject, first }) => (
                <article id={id} key={id}>
                  <div>
                    <h3>{industry}</h3>
                    <p>{reason}</p>
                    <dl>
                      <div>
                        <dt>Company</dt>
                        <dd>{company}</dd>
                      </div>
                      <div>
                        <dt>Buyer</dt>
                        <dd>{buyer}</dd>
                      </div>
                    </dl>
                    {industryPages[id] && (
                      <Link
                        className={landing.textLink}
                        href={industryPages[id]}
                      >
                        Read more for {industry} companies
                      </Link>
                    )}
                  </div>
                  <div className={styles.letter}>
                    <span>Sample first email</span>
                    <strong>{subject}</strong>
                    <p>{first}</p>
                  </div>
                </article>
              )
            )}
          </div>
          <p className={styles.note}>
            Don’t see yours? These are examples, not a limit. Book a call and
            tell us who you sell to.
          </p>
        </div>
      </section>
      <ServicesSection />
    </PageShell>
  );
}
