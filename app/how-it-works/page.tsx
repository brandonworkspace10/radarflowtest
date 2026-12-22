import type { Metadata } from "next";
import { IndustryWalkthrough } from "../industry-walkthrough";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { trial } from "../site-data";

export const metadata: Metadata = {
  title: "How it works — Radarflow",
  description: `How a Radarflow trial runs, from sending up to ${trial.leads} past leads to seeing who replies over ${trial.days} days.`,
};

const steps = [
  {
    who: "You",
    title: "Request the trial",
    text: "Enter your work email. We’ll write back to set things up. No credit card.",
  },
  {
    who: "Both of us",
    title: "Go through your list",
    text: `Send up to ${trial.leads} past leads. We review the list with you and leave out anyone who has opted out.`,
  },
  {
    who: "You",
    title: "Approve the facts",
    text: "We put together what we’ve learned about your business. You confirm what we can say to a buyer and what we should check with you first.",
  },
  {
    who: "Radarflow",
    title: "The campaign launches",
    text: `Your ${trial.days} days start now, not when you signed up. Each lead gets up to ${trial.emailsPerLead} emails.`,
  },
  {
    who: "Radarflow",
    title: "Replies get sorted",
    text: "Follow-ups stop the moment someone replies. We answer the routine questions and flag the rest for you.",
  },
  {
    who: "You",
    title: "Decide what’s next",
    text: "The trial ends on its own and nothing is charged. If it worked for you, choose a plan and keep going.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <PageShell>
      <PageIntro light="From your old leads" strong="to real replies.">
        Here’s how a free trial runs, step by step, and who does the work at
        each point.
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
