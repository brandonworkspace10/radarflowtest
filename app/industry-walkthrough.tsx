"use client";

import {
  ArrowDown,
  Ban,
  BriefcaseBusiness,
  Building2,
  Check,
  Factory,
  MailOpen,
  Megaphone,
  MessageSquareReply,
  Monitor,
  Send,
} from "lucide-react";
import { useState } from "react";
import styles from "./home-sections.module.css";

const examples = [
  {
    industry: "Commercial cleaning",
    icon: Building2,
    company: "Office property management firm",
    buyer: "Facilities manager",
    subject: "After-hours office cleaning",
    first:
      "How do you handle cleaning between tenants? We clean offices after hours so your team can turn a space around before move-in.",
    followUp:
      "Would it help to see a checklist of what we cover before a new tenant moves in?",
  },
  {
    industry: "IT services",
    icon: Monitor,
    company: "Multi-location law firm",
    buyer: "Director of operations",
    subject: "IT support across your offices",
    first:
      "Who helps new hires get set up at each office? Our team handles laptop setup and account access for law firms with multiple locations.",
    followUp:
      "Would you like an example of how we prepare a new hire’s devices before their first day?",
  },
  {
    industry: "Staffing",
    icon: BriefcaseBusiness,
    company: "Regional distribution center",
    buyer: "Warehouse operations manager",
    subject: "Extra coverage for peak shifts",
    first:
      "Do you bring in extra pickers and packers during busy weeks? We help distribution centers cover temporary shifts.",
    followUp:
      "If you’re planning for a peak period, would a sample staffing schedule be useful?",
  },
  {
    industry: "Marketing agencies",
    icon: Megaphone,
    company: "B2B software company",
    buyer: "Head of marketing",
    subject: "Turning customer interviews into case studies",
    first:
      "Do you have customer stories waiting to be written? We interview software buyers and turn those conversations into case studies for sales teams.",
    followUp:
      "Can I send a sample interview outline so you can see what we’d ask your customers?",
  },
  {
    industry: "Manufacturing",
    icon: Factory,
    company: "Industrial equipment distributor",
    buyer: "Purchasing manager",
    subject: "A second source for machined parts",
    first:
      "Are you reviewing suppliers for machined components? We manufacture small batches of replacement parts for equipment distributors.",
    followUp:
      "Would it be useful to compare our materials and tolerances with one of your current specs?",
  },
];

export function IndustryWalkthrough() {
  const [selected, setSelected] = useState(examples[0]);
  const [response, setResponse] = useState("No reply");
  const outcomes = [
    {
      label: "No reply",
      title: "Follow-up email",
      tone: "informational",
      icon: Send,
      text: selected.followUp,
    },
    {
      label: "Buyer replies",
      title: "Automatic follow-ups stop",
      tone: "positive",
      icon: MessageSquareReply,
      text: "We answer routine questions with the information you’ve approved. If a reply needs your judgment, we flag it for you.",
    },
    {
      label: "Buyer opts out",
      title: "Contact excluded",
      tone: "neutral",
      icon: Ban,
      text: "We stop the sequence and exclude this contact from future outreach.",
    },
  ];
  const outcome =
    outcomes.find(({ label }) => label === response) ?? outcomes[0];

  return (
    <>
      <fieldset className={styles.industries}>
        <legend className="sr-only">Example industry</legend>
        {examples.map((example) => (
          <button
            aria-controls="sample-sequence"
            aria-pressed={example === selected}
            key={example.industry}
            onClick={() => {
              if (example !== selected) {
                setSelected(example);
                setResponse("No reply");
              }
            }}
            type="button"
          >
            {example === selected ? (
              <Check aria-hidden size={20} strokeWidth={2.5} />
            ) : (
              <example.icon aria-hidden size={20} />
            )}
            {example.industry}
          </button>
        ))}
      </fieldset>
      <article
        aria-label="Sample outreach"
        className={styles.sequence}
        id="sample-sequence"
      >
        <div aria-atomic="true" aria-live="polite" className={styles.recipient}>
          <div key={selected.industry}>
            <span className={styles.industryIcon}>
              <selected.icon aria-hidden size={28} />
            </span>
            <p>Target company</p>
            <h3>{selected.company}</h3>
            <ArrowDown aria-hidden size={18} />
            <p>Decision-maker</p>
            <h3>{selected.buyer}</h3>
          </div>
        </div>
        <div className={styles.inbox}>
          <div className={styles.email} key={selected.subject}>
            <p>
              <MailOpen aria-hidden size={17} /> First email{" "}
              <span>Example</span>
            </p>
            <h4>{selected.subject}</h4>
            <p>{selected.first}</p>
          </div>
          <section className={styles.branch}>
            <fieldset>
              <legend>What happens next?</legend>
              <div className={styles.options}>
                {outcomes.map(({ label, icon: Icon }) => (
                  <button
                    aria-controls="next-step"
                    aria-pressed={label === response}
                    key={label}
                    onClick={() => setResponse(label)}
                    type="button"
                  >
                    {label === response ? (
                      <Check aria-hidden size={16} strokeWidth={2.5} />
                    ) : (
                      <Icon aria-hidden size={16} />
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div aria-live="polite" id="next-step">
              <div
                className={styles.outcome}
                data-tone={outcome.tone}
                key={outcome.text}
              >
                <outcome.icon aria-hidden size={18} />
                <div>
                  <h4>{outcome.title}</h4>
                  <p>{outcome.text}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </article>
      <p className={styles.stop}>
        Replies and opt-outs stop the sequence. We flag questions that need your
        team.
      </p>
    </>
  );
}
