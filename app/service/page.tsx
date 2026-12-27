import { Check } from "lucide-react";
import type { Metadata } from "next";
import { examples } from "../examples";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { pilot } from "../site-data";

export const metadata: Metadata = {
  title: "Managed email follow-up and outreach",
  description:
    "What you get: a custom email engine built around your business, emails written and sent, follow-ups managed, and routine replies answered.",
};

const sample = examples.find(({ id }) => id === "cleaning") ?? examples[0];

const brief = [
  ["What you sell", "After-hours office cleaning"],
  ["Who buys it", "Property managers with several buildings"],
  ["What we can say", "We bring supplies, including green products"],
  ["Ask me first", "Pricing across more than one building"],
] as const;

const matches = [
  ["Facilities manager", "Office property management firm"],
  ["Practice manager", "Group of medical offices"],
  ["Operations director", "Coworking space operator"],
  ["Business manager", "Private school"],
] as const;

const jobs = [
  {
    title: "Build it around your business",
    text: "Before we write a single email, we learn what you sell, who you serve and how you talk to customers. You approve the facts, and we only use what you’ve approved.",
    panel: (
      <dl className={styles.brief}>
        {brief.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "Use your leads, or find new ones",
    text: "Start with your past leads. On the monthly plan, we also find companies that fit your description, work out who can approve the purchase and write to that person.",
    panel: (
      <ul className={styles.matches}>
        {matches.map(([buyer, company]) => (
          <li key={company}>
            <Check aria-hidden size={18} />
            <span>
              <strong>{buyer}</strong>
              {company}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Write and send the email",
    text: "Each email is written for the buyer’s role and company. For a past lead, we pick up from the original conversation instead of starting over.",
    panel: (
      <div className={styles.letter}>
        <span>To: {sample.buyer}</span>
        <strong>{sample.subject}</strong>
        <p>{sample.first}</p>
      </div>
    ),
  },
  {
    title: "Manage the follow-up",
    text: "People miss emails. We follow up for you, and the sequence stops as soon as someone replies or opts out.",
    panel: (
      <ol className={styles.schedule}>
        <li>First email</li>
        <li>First follow-up</li>
        <li>Second follow-up</li>
        <li data-stop="true">They reply, and the follow-ups stop</li>
      </ol>
    ),
  },
  {
    title: "Handle the replies",
    text: "We answer routine questions using details you’ve approved. If a question needs your judgment, we flag it and wait for you.",
    panel: (
      <div className={styles.replies}>
        <p>{sample.question}</p>
        <p data-from="radarflow">{sample.answer}</p>
        <p>{sample.decision}</p>
        <p data-from="flag">Flagged for you</p>
      </div>
    ),
  },
] as const;

export default function ServicePage() {
  return (
    <PageShell>
      <PageIntro light="Your custom email engine," strong="built and run for you.">
        We manage your email from the first bit of research to the last reply,
        with your own leads or leads we find. Here are the five jobs we do,
        using a cleaning company as the example.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <ol className={`${landing.inner} ${styles.jobs}`}>
          {jobs.map(({ title, text, panel }, index) => (
            <li key={title}>
              <div>
                <h2>
                  <span>{index + 1}</span> {title}
                </h2>
                <p>{text}</p>
              </div>
              <div className={styles.panel}>{panel}</div>
            </li>
          ))}
        </ol>
        <p className={`${landing.inner} ${styles.note}`}>
          The cleaning company and its emails are samples. The pilot covers past
          leads, with up to {pilot.emailsPerLead} emails each.
        </p>
      </section>
    </PageShell>
  );
}
