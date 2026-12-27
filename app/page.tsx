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
              <span>Your next customer</span> may already be{" "}
              <em>in your inbox.</em>
            </h1>
            <p className={styles.summary}>
              You worked hard for every quote, but following up takes time you
              don’t have. We follow up with your leads and find you new ones.
              First we get on a call and learn your business. Then we build your
              email engine, run it, and pass interested people to you.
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
