import type { Metadata } from "next";
import Link from "next/link";
import { SampleCampaigns } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import { emailsPerPerson, formatNumber, plans } from "../site-data";

export const metadata: Metadata = {
  title: "How managed email follow-up works",
  description:
    "What happens from the first call to an interested reply: what we do, what you approve, and how new leads and old leads are handled.",
};

interface Step {
  who: "Both of us" | "RadarFlow" | "You";
  title: string;
  /** What’s the same for every lead. */
  text: string;
  newLeads?: string;
  oldLeads?: string;
}

const steps: readonly Step[] = [
  {
    who: "Both of us",
    title: "Get on a call",
    text: "We learn your business: who you want as customers, how you get them now, and how a lead becomes one.",
  },
  {
    who: "Both of us",
    title: "Build the list",
    text: "Anyone who has opted out before stays off it.",
    newLeads: "We find companies that fit and work out who makes the decision.",
    oldLeads: "On Growth and Custom, you can send us yours.",
  },
  {
    who: "You",
    title: "Approve the facts",
    text: "We put together what we’ve learned about your business. You confirm what we can say and what we should check with you first.",
  },
  {
    who: "RadarFlow",
    title: "Send the first email",
    text: "We write every email and send it for you.",
    newLeads: "We write to each person’s role and company.",
    oldLeads: "We pick up from the original conversation.",
  },
  {
    who: "RadarFlow",
    title: "Follow up",
    text: `We write again to people who don’t answer, up to ${emailsPerPerson - 1} times each. Follow-ups are part of your monthly emails.`,
  },
  {
    who: "RadarFlow",
    title: "Handle the replies",
    text: "Automatic follow-ups stop the moment someone replies. We answer the routine questions and flag the rest for you.",
  },
  {
    who: "You",
    title: "Take the conversation",
    text: "We pass interested people to you. You take the call and close the deal.",
  },
  {
    who: "You",
    title: "Decide what’s next",
    text: "The work carries on each month, billed monthly. You choose whether to stay on your plan or change it.",
  },
];

const yourPart = [
  {
    title: "A call",
    text: "We ask what you sell, who buys it and what happens after someone says yes.",
  },
  {
    title: "A list or a description",
    text: "Your old leads, the kind of customer you want, or both.",
  },
  {
    title: "Quick answers",
    text: "You approve the facts we can use, then answer the questions we flag.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <PageShell>
      <PageIntro
        action={<RequestButton place="How it works intro" />}
        light="How RadarFlow works,"
        strong="step by step."
      >
        We learn your business, write the emails, send them and answer the
        routine replies. You approve the facts and talk to the people who are
        interested. Every plan follows the same steps.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <div className={landing.inner}>
          <p className={styles.key}>
            {plans.map(({ id, name, price }) => (
              <Link href="/pricing" key={id}>
                {name}
                <span>${formatNumber(price)} a month</span>
              </Link>
            ))}
          </p>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li data-who={step.who} key={step.title}>
                <span className={styles.number}>{index + 1}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                  {step.newLeads && (
                    <dl className={styles.ways}>
                      <div>
                        <dt>New leads</dt>
                        <dd>{step.newLeads}</dd>
                      </div>
                      <div>
                        <dt>Old leads</dt>
                        <dd>{step.oldLeads}</dd>
                      </div>
                    </dl>
                  )}
                </div>
                <span className={styles.who}>{step.who}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section
        aria-labelledby="part-title"
        className={`${landing.band} ${landing.oak}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="part-title">
            <span>What we need</span> from you.
          </h2>
          <div className={styles.promises}>
            {yourPart.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SampleCampaigns />
    </PageShell>
  );
}
