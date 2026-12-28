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
              <span>We find you new leads.</span> We revive your{" "}
              <em>old ones.</em>
            </h1>
            <p className={styles.summary}>
              RadarFlow is a done-for-you email service for companies that sell
              to other businesses. We find companies that may need you, write to
              the right person, follow up and answer the routine replies. Pick a
              bigger plan and we work your old leads too.
            </p>
            <CallSignup
              contactEmail={contact}
              pickTime={
                <RequestButton look="link" place="Homepage email box">
                  Pick a time now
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
