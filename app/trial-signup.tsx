"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useActionState } from "react";
import styles from "./page.module.css";
import { trial } from "./site-data";
import { submitTrial } from "./submit-demo";

export function TrialSignup({ contactEmail }: { contactEmail?: string }) {
  const [state, action, pending] = useActionState(submitTrial, null);
  const instead = contactEmail
    ? `Email ${contactEmail} instead.`
    : "Please try again later.";

  return (
    <div className={styles.signup}>
      <form action={action} className={styles.signupForm}>
        <input
          aria-describedby="trial-terms trial-status"
          aria-label="Work email"
          autoComplete="email"
          defaultValue={state?.email}
          id="trial"
          key={state?.email}
          maxLength={254}
          name="email"
          placeholder="Enter work email"
          required
          type="email"
        />
        <button className={styles.cta} disabled={pending} type="submit">
          {pending ? "Sending…" : "Sign up free"}{" "}
          <ArrowRight aria-hidden size={18} />
        </button>
      </form>
      <p className={styles.trialNote} id="trial-terms">
        <Lock aria-hidden size={12} />
        No credit card · {trial.days}-day free trial with your past leads
      </p>
      <p aria-live="polite" className={styles.signupHelp} id="trial-status">
        {state?.result === "sent" &&
          `Request sent. We’ll write to ${state.email} to set up your trial.`}
        {state?.result === "invalid" && "Enter a valid work email address."}
        {(state?.result === "unavailable" || state?.result === "failed") &&
          `We couldn’t send your request. ${instead}`}
      </p>
    </div>
  );
}
