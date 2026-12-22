"use client";

import { ArrowRight, Lock } from "lucide-react";
import { type FormEvent, useState } from "react";
import styles from "./page.module.css";

export function TrialSignup({ trialLink }: { trialLink: string }) {
  const [showHelp, setShowHelp] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string") {
      return;
    }
    const draft = new URL(trialLink);
    const body = draft.searchParams.get("body") ?? "";
    draft.searchParams.set("body", `${body}\r\nWork email: ${email.trim()}`);
    setShowHelp(true);
    // Email clients expect spaces encoded as %20 rather than form-style "+".
    draft.search = draft.search.replaceAll("+", "%20");
    window.location.href = draft.href;
  }

  return (
    <div className={styles.signup}>
      <form
        action={trialLink}
        className={styles.signupForm}
        encType="text/plain"
        method="post"
        onSubmit={openDraft}
      >
        <input
          aria-describedby="trial-terms"
          aria-label="Work email"
          autoComplete="email"
          id="trial"
          maxLength={254}
          name="email"
          onChange={() => setShowHelp(false)}
          placeholder="Enter work email"
          required
          type="email"
        />
        <button className={styles.cta} type="submit">
          Sign up free <ArrowRight aria-hidden size={18} />
        </button>
      </form>
      <p className={styles.trialNote} id="trial-terms">
        <Lock aria-hidden size={12} />
        No credit card · 7-day free trial
      </p>
      {showHelp && (
        <p aria-live="polite" className={styles.signupHelp}>
          Send the draft to request your trial. If it didn’t open, email{" "}
          {new URL(trialLink).pathname} with your company name.
        </p>
      )}
    </div>
  );
}
