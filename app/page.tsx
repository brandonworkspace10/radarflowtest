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
              <span>Find More Customers.</span> Turn More Conversations{" "}
              <em>Into Business.</em>
            </h1>
            <p className={styles.summary}>
              RadarFlow researches potential buyers, reaches decision-makers,
              and manages your email conversations. From finding new prospects
              to handling incoming inquiries, we build and run the systems that
              keep opportunities moving toward your business.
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
