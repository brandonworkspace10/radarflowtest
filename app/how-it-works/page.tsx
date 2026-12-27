import type { Metadata } from "next";
import Link from "next/link";
import { SampleCampaigns } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import { formatNumber, monthly, pilot } from "../site-data";

export const metadata: Metadata = {
  title: "How managed email follow-up works",
  description:
    "What happens from the first call to an interested reply: what we do, what you approve, and how old-lead recovery differs from the monthly service.",
};

interface Step {
  who: "Both of us" | "RadarFlow" | "You";
  title: string;
  /** What’s the same in both services. */
  text: string;
  recovery?: string;
  monthly?: string;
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
    recovery: `You send us up to ${pilot.leads} old leads.`,
    monthly:
      "We find companies that fit and work out who makes the decision. You can add old leads too.",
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
    recovery: "We pick up from the original conversation.",
    monthly: "We write to each prospect’s role and company.",
  },
  {
    who: "RadarFlow",
    title: "Follow up",
    text: "We write again to people who don’t answer.",
    recovery: `Up to ${pilot.emailsPerLead - 1} follow-ups each.`,
    monthly: `Follow-ups are part of your ${formatNumber(monthly.emails)} emails a month.`,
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
    text: "You choose whether to keep going.",
    recovery: `After ${pilot.days} days the emails stop. Nothing renews.`,
    monthly: "The work carries on each month, billed monthly.",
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
        interested. Both services follow the same steps, with a few differences.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <div className={landing.inner}>
          <p className={styles.key}>
            <Link href="/old-lead-recovery">
              Old-lead recovery
              <span>
                ${formatNumber(pilot.price)} for {pilot.days} days
              </span>
            </Link>
            <Link href="/service">
              Monthly service
              <span>${formatNumber(monthly.price)} a month</span>
            </Link>
          </p>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li data-who={step.who} key={step.title}>
                <span className={styles.number}>{index + 1}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                  {step.recovery && (
                    <dl className={styles.ways}>
                      <div>
                        <dt>Old-lead recovery</dt>
                        <dd>{step.recovery}</dd>
                      </div>
                      <div>
                        <dt>Monthly service</dt>
                        <dd>{step.monthly}</dd>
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
