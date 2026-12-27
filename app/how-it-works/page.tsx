import type { Metadata } from "next";
import { IndustryWalkthrough } from "../industry-walkthrough";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { formatNumber, pilot, plans } from "../site-data";

export const metadata: Metadata = {
  title: `How the ${pilot.days}-day follow-up pilot works`,
  description: `How a Radarflow pilot runs, from sending up to ${pilot.leads} past leads to seeing who replies over ${pilot.days} days.`,
};

const steps = [
  {
    who: "Both of us",
    title: "Book a call",
    text: `We look at what you sell and who went quiet. If it’s a fit, the pilot is $${formatNumber(pilot.price)}.`,
  },
  {
    who: "Both of us",
    title: "Go through your list",
    text: `Send up to ${pilot.leads} past leads. We review the list with you and leave out anyone who has opted out.`,
  },
  {
    who: "You",
    title: "Approve the facts",
    text: "We put together what we’ve learned about your business. You confirm what we can say to a buyer and what we should check with you first.",
  },
  {
    who: "Radarflow",
    title: "The campaign launches",
    text: `Your ${pilot.days} days start with the first email, not when you pay. Each lead gets up to ${pilot.emailsPerLead} emails.`,
  },
  {
    who: "Radarflow",
    title: "Replies get sorted",
    text: "Follow-ups stop the moment someone replies. We answer the routine questions and flag the rest for you.",
  },
  {
    who: "You",
    title: "Decide what’s next",
    text: `The pilot ends on its own and nothing renews. If it worked for you, keep going for $${formatNumber(plans[1].price)} a month, and we’ll find new buyers for you too.`,
  },
] as const;

export default function HowItWorksPage() {
  return (
    <PageShell>
      <PageIntro light="From your old leads" strong="to real replies.">
        Here’s how a pilot runs, step by step, and who does the work at each
        point.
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
      </section>
      <section
        aria-labelledby="sample-title"
        className={`${landing.band} ${landing.blue}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="sample-title">
            <span>Pick your industry.</span> Read the emails we’d send.
          </h2>
          <IndustryWalkthrough />
        </div>
      </section>
    </PageShell>
  );
}
