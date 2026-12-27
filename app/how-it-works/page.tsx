import type { Metadata } from "next";
import { IndustryWalkthrough } from "../industry-walkthrough";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { formatNumber, pilot, plans } from "../site-data";

export const metadata: Metadata = {
  title: "How we find you new customers",
  description: 
    "How Radarflow works, step by step: a call, prospect research, email outreach, replies, and interested prospects passed to you.",
};

const steps = [
  {
    who: "Both of us",
    title: "Get on a call",
    text: "We learn your business: who you want as customers, how you get them now, and how a lead becomes one.",
  },
  {
    who: "Radarflow",
    title: "Research your prospects",
    text: "We find companies that fit and work out who makes the decision. Anyone who has opted out stays off the list.",
  },
  {
    who: "You",
    title: "Approve the facts",
    text: "We put together what we’ve learned about your business. You confirm what we can say to a buyer and what we should check with you first.",
  },
  {
    who: "Radarflow",
    title: "Start the outreach",
    text: "We write and send the first emails, then follow up with people who don’t answer.",
  },
  {
    who: "Radarflow",
    title: "Handle the replies",
    text: "Automatic follow-ups stop the moment someone replies. We answer the routine questions and flag the rest for you.",
  },
  {
    who: "You",
    title: "Take the conversation",
    text: "We pass interested prospects to you. You take the call and close the deal.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <PageShell>
      <PageIntro light="From prospect research" strong="to interested leads.">
        Here’s how we find you new customers, step by step, and who does the
        work at each point.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <ol className={`${landing.inner} ${styles.steps}`}>
          {steps.map(({ who, title, text }, index) => (
            <li data-who={who} key={title}>
              <span className={styles.number}>{index + 1}</span>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
              <span className={styles.who}>{who}</span>
            </li>
          ))}
        </ol>
        <p className={`${landing.inner} ${styles.note}`}>
          This is the monthly plan, at ${formatNumber(plans[1].price)} a month.
          The ${formatNumber(pilot.price)} pilot follows up with up to{" "}
          {pilot.leads} past leads you send us instead of new prospects. It runs
          for {pilot.days} days, ends on its own and nothing renews.
        </p>
      </section>
      <section
        aria-labelledby="sample-title"
        className={`${landing.band} ${landing.blue}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="sample-title">
            <span>See who we’d find</span> and what we’d send.
          </h2>
          <IndustryWalkthrough />
        </div>
      </section>
    </PageShell>
  );
}
