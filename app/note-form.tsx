"use client";

import { type FormEvent, useId, useState, useTransition } from "react";
import styles from "./page.module.css";
import { type RequestForm, submitNote } from "./submit-demo";

const problems = {
  invalid: "Write a note first, up to 1,000 characters.",
  unavailable: "We couldn’t send your note. Please try again later.",
  failed: "We couldn’t send your note. Please reload the page and try again.",
};

/** Lets someone who already sent a request add to it. */
export function NoteForm({
  email,
  form,
  label = "Anything you want to add?",
  placeholder = "Extra notes for us",
}: {
  email: string;
  form: RequestForm;
  label?: string;
  placeholder?: string;
}) {
  const id = useId();
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<keyof typeof problems | "sent">();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) {
      return;
    }
    const note = String(new FormData(event.currentTarget).get("note"));
    startTransition(async () => {
      try {
        setResult(await submitNote(form, email, note));
      } catch {
        setResult("failed");
      }
    });
  }

  return (
    <div aria-live="polite" className={styles.noteForm}>
      {result === "sent" ? (
        <p>Thanks, we got your note. We’ll read it with your request.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor={id}>{label}</label>
          <textarea
            id={id}
            maxLength={1000}
            name="note"
            placeholder={placeholder}
            required
            rows={3}
          />
          {result && <p className="text-red-700">{problems[result]}</p>}
          <button className={styles.cta} disabled={pending} type="submit">
            {pending ? "Sending…" : "Send note"}
          </button>
        </form>
      )}
    </div>
  );
}
