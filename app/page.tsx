import { CallSignup } from "./call-signup";
import {
  HomeQuestions,
  LearnFirst,
  Meeting,
  OldLeadOffer,
  SampleCampaigns,
  ServicesSection,
  WhenTheyReply,
  WorkSplit,
} from "./home-sections";
import { OutreachDemo } from "./outreach-demo";
import styles from "./page.module.css";
import { PageShell } from "./page-shell";
import { RequestButton } from "./request-button";
import { contact } from "./site-data";

export default function Page() {
  return (
    <PageShell>
      <div className={styles.opening}>
        <section aria-labelledby="hero-title" className={styles.hero}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              Done-for-you email for B2B companies
            </p>
            <h1 id="hero-title">
              <span>Your team</span> for email <em>outreach.</em>
            </h1>
            <p className={styles.summary}>
              We reach the right people, follow up for you, and send them your
              way the moment they’re ready.
            </p>
            <CallSignup
              contactEmail={contact}
              pickTime={
                <RequestButton look="link" place="Homepage email box">
                  Rather talk first? Book a call
                </RequestButton>
              }
            />
          </div>
          <OutreachDemo />
        </section>
        <Meeting />
      </div>
      <ServicesSection more />
      <SampleCampaigns />
      <LearnFirst />
      <WorkSplit />
      <WhenTheyReply tone="" />
      <OldLeadOffer />
      <HomeQuestions />
    </PageShell>
  );
}
