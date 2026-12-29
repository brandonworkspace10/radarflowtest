"use client";

import { ArrowRight, Lock } from "lucide-react";
import { type ReactNode, useActionState, useEffect } from "react";
import { KnownEmail } from "./demo-form";
import { NoteForm } from "./note-form";
import styles from "./page.module.css";
import { formatNumber, starter } from "./site-data";
import { submitCall } from "./submit-demo";
import { countStep, VisitFields } from "./visit";

export function CallSignup({
  contactEmail,
  pickTime,
}: {
  contactEmail?: string;
  /** Opens the booking window, for someone who wants to choose a time now. */
  pickTime: ReactNode;
}) {
  const [state, action, pending] = useActionState(submitCall, null);
  const status = state?.status;
  const instead = contactEmail
    ? `Email ${contactEmail} instead.`
    : "Please try again later.";

  useEffect(() => {
    if (status === "sent") {
      countStep("Request sent", "Homepage email box");
    }
  }, [status]);

  return (
    <div className={styles.signup}>
      <form action={action} className={styles.signupForm}>
        <VisitFields />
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
          {pending ? "Sending…" : "Get 3 free leads"}{" "}
          <ArrowRight aria-hidden size={18} />
        </button>
      </form>
      <p className={styles.trialNote} id="call-terms">
        <Lock aria-hidden size={12} />
        No card needed · Plans from ${formatNumber(starter.price)} a month
      </p>
      <p aria-live="polite" className={styles.signupHelp} id="call-status">
        {status === "sent" &&
          `Got it. We’ll email your 3 free leads to ${state?.email}. Your ticket is ${state?.ticket}.`}
        {status === "duplicate" &&
          `We already have your request, ticket ${state?.ticket}. We’ll write to ${state?.email}.`}
        {status === "invalid" && "Enter a valid work email address."}
        {(status === "unavailable" || status === "failed") &&
          `We couldn’t send your request. ${instead}`}
      </p>
      {state && (status === "sent" || status === "duplicate") && (
        <NoteForm
          email={state.email}
          form="signup"
          key={state.email}
          label="What do you sell, and in what area?"
          placeholder="Commercial pest control in Queens"
        />
      )}
      {(status === "sent" || status === "duplicate") && (
        <KnownEmail.Provider value={state?.email ?? ""}>
          {pickTime}
        </KnownEmail.Provider>
      )}
    </div>
  );
}
