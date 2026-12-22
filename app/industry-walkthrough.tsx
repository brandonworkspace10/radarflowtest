"use client";

import { Ban, CornerUpLeft, Flag } from "lucide-react";
import { useState } from "react";
import styles from "./landing.module.css";

const examples = [
  {
    industry: "Commercial cleaning",
    company: "Office property management firm",
    buyer: "Facilities manager",
    reason:
      "Every move-out leaves a space to turn around before the next lease.",
    subject: "After-hours office cleaning",
    first:
      "How do you handle cleaning between tenants? We clean offices after hours so your team can turn a space around before move-in.",
    followUp:
      "Would it help to see a checklist of what we cover before a new tenant moves in?",
    question: "Do you bring your own supplies?",
    answer:
      "Yes, our crew brings everything. If your building requires green products, we can use those too.",
    decision: "Could you cover all six of our buildings for one flat rate?",
  },
  {
    industry: "IT services",
    company: "Multi-location law firm",
    buyer: "Director of operations",
    reason: "New hires at every office need a working laptop on day one.",
    subject: "IT support across your offices",
    first:
      "Who helps new hires get set up at each office? Our team handles laptop setup and account access for law firms with multiple locations.",
    followUp:
      "Would you like an example of how we prepare a new hire’s devices before their first day?",
    question: "Do you support Macs as well as PCs?",
    answer:
      "Yes, we set up and support both, including shared printers and phones at each office.",
    decision: "Can you match the terms in our current provider’s contract?",
  },
  {
    industry: "Staffing",
    company: "Regional distribution center",
    buyer: "Warehouse operations manager",
    reason: "Busy weeks need more pickers and packers than the regular crew.",
    subject: "Extra coverage for peak shifts",
    first:
      "Do you bring in extra pickers and packers during busy weeks? We help distribution centers cover temporary shifts.",
    followUp:
      "If you’re planning for a peak period, would a sample staffing schedule be useful?",
    question: "How much notice do you need?",
    answer:
      "Two business days for most shifts. For weekends, we ask for the request by Wednesday.",
    decision: "Could you hold 20 people for us through the whole season?",
  },
  {
    industry: "Marketing agencies",
    company: "B2B software company",
    buyer: "Head of marketing",
    reason: "Sales keeps asking for customer stories nobody has time to write.",
    subject: "Turning customer interviews into case studies",
    first:
      "Do you have customer stories waiting to be written? We interview software buyers and turn those conversations into case studies for sales teams.",
    followUp:
      "Can I send a sample interview outline so you can see what we’d ask your customers?",
    question: "Who runs the interviews?",
    answer:
      "One of our writers, on a 30-minute video call. You approve the questions first.",
    decision: "What discount would you give us if we booked ten?",
  },
  {
    industry: "Manufacturing",
    company: "Industrial equipment distributor",
    buyer: "Purchasing manager",
    reason:
      "One late supplier can hold up every repair order that needs the part.",
    subject: "A second source for machined parts",
    first:
      "Are you reviewing suppliers for machined components? We manufacture small batches of replacement parts for equipment distributors.",
    followUp:
      "Would it be useful to compare our materials and tolerances with one of your current specs?",
    question: "What’s your minimum order?",
    answer:
      "25 pieces for most parts. Send a drawing and we’ll confirm it for yours.",
    decision: "Will you sign our supplier agreement as written?",
  },
] as const;

const replies = ["Asks a question", "Needs your call", "Opts out"] as const;

export function IndustryWalkthrough() {
  const [selected, setSelected] = useState<(typeof examples)[number]>(
    examples[0]
  );
  const [reply, setReply] = useState<(typeof replies)[number]>(replies[0]);

  const outcomes = {
    "Asks a question": {
      message: selected.question,
      icon: CornerUpLeft,
      title: "Radarflow answers",
      text: selected.answer,
      note: "Written from details you’ve approved.",
    },
    "Needs your call": {
      message: selected.decision,
      icon: Flag,
      title: "Flagged for you",
      text: "Radarflow doesn’t guess. The follow-ups stop and the question goes to you.",
      note: "You reply when you’re ready.",
    },
    "Opts out": {
      message: "Please take me off your list.",
      icon: Ban,
      title: "Contact removed",
      text: "The emails stop, and this person is left out of future outreach.",
      note: "Nothing for you to do.",
    },
  } as const;
  const outcome = outcomes[reply];

  return (
    <>
      <fieldset className={styles.industries}>
        <legend>I run a business in</legend>
        {examples.map((example) => (
          <button
            aria-controls="sample-campaign"
            aria-pressed={example === selected}
            key={example.industry}
            onClick={() => {
              setSelected(example);
              setReply(replies[0]);
            }}
            type="button"
          >
            {example.industry}
          </button>
        ))}
      </fieldset>
      <article
        aria-label="Sample campaign"
        className={styles.campaign}
        id="sample-campaign"
      >
        <dl aria-live="polite" className={styles.target}>
          <div>
            <dt>We’d look for</dt>
            <dd>{selected.company}</dd>
          </div>
          <div>
            <dt>We’d write to</dt>
            <dd>{selected.buyer}</dd>
          </div>
          <div>
            <dt>Because</dt>
            <dd className={styles.reason}>{selected.reason}</dd>
          </div>
        </dl>
        <ol className={styles.thread}>
          <li>
            <h3>First email</h3>
            <div className={styles.mail}>
              <strong>{selected.subject}</strong>
              <p>{selected.first}</p>
            </div>
          </li>
          <li>
            <h3>No reply, so we follow up</h3>
            <div className={styles.mail}>
              <p>{selected.followUp}</p>
            </div>
          </li>
          <li>
            <fieldset className={styles.replies}>
              <legend>The buyer writes back</legend>
              {replies.map((option) => (
                <button
                  aria-controls="reply-outcome"
                  aria-pressed={option === reply}
                  key={option}
                  onClick={() => setReply(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </fieldset>
            <div aria-live="polite" id="reply-outcome">
              <p className={styles.incoming}>{outcome.message}</p>
              <div className={styles.outcome}>
                <outcome.icon aria-hidden size={20} />
                <div>
                  <strong>{outcome.title}</strong>
                  <p>{outcome.text}</p>
                  <small>{outcome.note}</small>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </article>
      <p className={styles.sampleNote}>
        Sample campaigns. Yours is written from what we learn about your
        business.
      </p>
    </>
  );
}
