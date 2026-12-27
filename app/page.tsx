import { CallSignup } from "./call-signup";
import { Meeting, Offers, ServiceStory } from "./home-sections";
import { OutreachDemo } from "./outreach-demo";
import styles from "./page.module.css";
import { PageShell } from "./page-shell";
import { contact } from "./site-data";

export default function Page() {
  return (
    <PageShell>
      <div className={styles.opening}>
        <section aria-labelledby="hero-title" className={styles.hero}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Fully managed, done for you</p>
            <h1 id="hero-title">
              <span>We follow up with</span> your leads,{" "}
              <em>or find you new ones.</em>
            </h1>
            <p className={styles.summary}>
              We build a custom email engine for your business and run it for
              you. It follows up with leads that went quiet, and on the monthly
              plan it also writes to new buyers we find. You take the calls with
              people who are interested.
            </p>
            <CallSignup contactEmail={contact} />
          </div>
          <OutreachDemo />
        </section>
        <Meeting />
      </div>
      <ServiceStory />
      <Offers />
    </PageShell>
  );
}
