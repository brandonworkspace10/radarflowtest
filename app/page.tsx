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
              <span>We follow up on</span> your old quotes <em>for you.</em>
            </h1>
            <p className={styles.summary}>
              Radarflow is a service, not software. We write and send the
              emails, follow up, and answer routine questions. You take the
              calls with people who are interested.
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
