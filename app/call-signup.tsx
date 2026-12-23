"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useActionState } from "react";
import { NoteForm } from "./note-form";
import styles from "./page.module.css";
import { formatNumber, pilot } from "./site-data";
import { submitCall } from "./submit-demo";

export function CallSignup({ contactEmail }: { contactEmail?: string }) {
  const [state, action, pending] = useActionState(submitCall, null);
  const instead = contactEmail
    ? `Email ${contactEmail} instead.`
    : "Please try again later.";

  return (
    <div className={styles.signup}>
      <form action={action} className={styles.signupForm}>
        <input
          aria-describedby="call-terms call-status"
          aria-label="Work email"
          autoComplete="email"
          defaultValue={state?.email}
          id="call"
          key={state?.email}
          maxLength={254}
          name="email"
          placeholder="Enter work email"
          required
          type="email"
        />
        <button className={styles.cta} disabled={pending} type="submit">
          {pending ? "Sending…" : "Book a call"}{" "}
          <ArrowRight aria-hidden size={18} />
        </button>
      </form>
      <p className={styles.trialNote} id="call-terms">
        <Lock aria-hidden size={12} />${formatNumber(pilot.price)} for a{" "}
        {pilot.days}-day pilot · Calls are free
      </p>
      <p aria-live="polite" className={styles.signupHelp} id="call-status">
        {state?.status === "sent" &&
          `Request sent. Your ticket is ${state.ticket}. We’ll write to ${state.email} to set up your call.`}
        {state?.status === "duplicate" &&
          `We already have your request, ticket ${state.ticket}. We’ll write to ${state.email}.`}
        {state?.status === "invalid" && "Enter a valid work email address."}
        {(state?.status === "unavailable" || state?.status === "failed") &&
          `We couldn’t send your request. ${instead}`}
      </p>
      {state?.status === "duplicate" && (
        <NoteForm email={state.email} form="signup" key={state.email} />
      )}
    </div>
  );
}
