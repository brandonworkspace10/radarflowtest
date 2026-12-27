import type { Metadata } from "next";
import { examples } from "../examples";
import { LeadSources } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Email outreach by industry",
  description:
    "Managed email outreach for IT services, marketing agencies, recruiting agencies and commercial insurance brokers. Read a sample email for each.",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageIntro light="We find business customers" strong="in your industry.">
        If your customers are other companies and nobody on your team has time
        to write every email and chase every follow-up, this is for you.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <div className={`${landing.inner} ${styles.pullUp}`}>
          <LeadSources />
        </div>
      </section>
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
    </PageShell>
  );
}
