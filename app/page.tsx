import { CallSignup } from "./call-signup";
import { LearnFirst, Meeting, Offers, ServiceStory } from "./home-sections";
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
              <span>We find your next customers.</span> You close{" "}
              <em>the deals.</em>
            </h1>
            <p className={styles.summary}>
              We research potential customers, contact decision-makers, and
              build a custom email engine that answers questions and follows up.
              You get the interested prospects.
            </p>
            <CallSignup contactEmail={contact} />
          </div>
          <OutreachDemo />
        </section>
        <Meeting />
      </div>
      <LearnFirst />
      <ServiceStory />
      <Offers />
    </PageShell>
  );
}
