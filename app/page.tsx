import { HomeFooter, Offers, ServiceStory } from "./home-sections";
import { OutreachDemo } from "./outreach-demo";
import styles from "./page.module.css";
import { RequestButton } from "./request-button";
import { faq, serviceMenu, trialLink } from "./site-data";
import { SiteHeader } from "./site-header";
import { TrialSignup } from "./trial-signup";

export default function Page() {
  return (
    <div className={styles.page} id="top">
      <SiteHeader demoAction={<RequestButton />} services={serviceMenu} />
      <main>
        <section aria-labelledby="hero-title" className={styles.hero}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Fully managed outbound</p>
            <h1 id="hero-title">
              <span>Your AI employee</span> for B2B <em>outreach.</em>
            </h1>
            <p className={styles.summary}>
              Radarflow learns what you sell, then finds new buyers or
              reconnects with leads you already have. We write and send the
              emails, follow up, and answer routine questions.
            </p>
            <TrialSignup trialLink={trialLink} />
          </div>
          <OutreachDemo />
        </section>
        <ServiceStory />
        <Offers demoAction={<RequestButton />} faq={faq} />
      </main>
      <HomeFooter />
    </div>
  );
}
