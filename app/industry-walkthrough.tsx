"use client";

import { Ban, CornerUpLeft, Flag } from "lucide-react";
import { useState } from "react";
import { examples } from "./examples";
import styles from "./landing.module.css";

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
