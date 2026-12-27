import { CallSignup } from "./call-signup";
import {
  HomeQuestions,
  LearnFirst,
  Meeting,
  PilotOffer,
  SampleCampaigns,
  ServicesSection,
  WhenTheyReply,
  WorkSplit,
} from "./home-sections";
import { OutreachDemo } from "./outreach-demo";
import styles from "./page.module.css";
import { PageShell } from "./page-shell";
import { RequestButton } from "./request-button";
import { contact, pilot } from "./site-data";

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
              <span>We follow up with your old leads.</span> Then we find you{" "}
              <em>new ones.</em>
            </h1>
            <p className={styles.summary}>
              RadarFlow is a done-for-you email service for companies that sell
              to other businesses. Start with old-lead recovery: we email up to{" "}
              {pilot.leads} people who asked about your work and went quiet.
              Then move to the monthly service, which finds new prospects and
              keeps following up.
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
      <PilotOffer />
      <HomeQuestions />
    </PageShell>
  );
}
