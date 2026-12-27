"use client";

import { Ban, CornerUpLeft, Flag } from "lucide-react";
import { useState } from "react";
import { examples } from "./examples";
import styles from "./landing.module.css";

const kinds = ["An old lead", "A new prospect"] as const;
const replies = ["Asks a question", "Needs your call", "Opts out"] as const;

type Kind = (typeof kinds)[number];

/** A sample campaign for each industry. Without `only`, visitors can switch
    between the two services. */
export function IndustryWalkthrough({ only }: { only?: Kind }) {
  const [kind, setKind] = useState<Kind>(only ?? kinds[0]);
  const [selected, setSelected] = useState<(typeof examples)[number]>(
    examples[0]
  );
  const [reply, setReply] = useState<(typeof replies)[number]>(replies[0]);
  const isOldLead = kind === "An old lead";
  const sample = isOldLead ? selected.oldLead : selected;

  const outcomes = {
    "Asks a question": {
      message: selected.question,
      icon: CornerUpLeft,
      title: "RadarFlow answers",
      text: selected.answer,
      note: "Written from details you’ve approved.",
    },
    "Needs your call": {
      message: selected.decision,
      icon: Flag,
      title: "Flagged for you",
      text: "RadarFlow doesn’t guess. The follow-ups stop and the question goes to you.",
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
      <div className={styles.pickers}>
        {!only && (
          <fieldset className={styles.industries}>
            <legend>Who are we writing to?</legend>
            {kinds.map((option) => (
              <button
                aria-controls="sample-campaign"
                aria-pressed={option === kind}
                key={option}
                onClick={() => {
                  setKind(option);
                  setReply(replies[0]);
                }}
                type="button"
              >
                {option}
              </button>
            ))}
          </fieldset>
        )}
        <fieldset className={styles.industries}>
          <legend>Pick your industry</legend>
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
      </div>
      <article
        aria-label="Sample campaign"
        className={styles.campaign}
        id="sample-campaign"
      >
        <dl aria-live="polite" className={styles.target}>
          <div>
            <dt>{isOldLead ? "They work at" : "We’d look for"}</dt>
            <dd>{sample.company}</dd>
          </div>
          <div>
            <dt>We’d write to</dt>
            <dd>{sample.buyer}</dd>
          </div>
          <div>
            <dt>{isOldLead ? "What happened" : "Because"}</dt>
            <dd className={styles.reason}>{sample.reason}</dd>
          </div>
        </dl>
        <ol className={styles.thread}>
          <li>
            <h3>First email</h3>
            <div className={styles.mail}>
              <strong>{sample.subject}</strong>
              <p>{sample.first}</p>
            </div>
          </li>
          <li>
            <h3>No reply, so we follow up</h3>
            <div className={styles.mail}>
              <p>{sample.followUp}</p>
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
        Sample campaigns, not real customers. Yours is written from what we
        learn about your business.
      </p>
    </>
  );
}
