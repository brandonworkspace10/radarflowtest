"use client";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Layers,
  Lock,
  Search,
  Users,
} from "lucide-react";
import {
  createContext,
  type FormEvent,
  type ReactNode,
  useContext,
  useRef,
  useState,
  useTransition,
} from "react";
import {
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { demoAudiences, demoVolumes, enterpriseVolumes } from "./demo-options";
import home from "./home-sections.module.css";
import { NoteForm } from "./note-form";
import styles from "./page.module.css";
import { formatNumber, pilot } from "./site-data";
import { submitDemo } from "./submit-demo";
import { TimePicker } from "./time-picker";
import { countStep, VisitFields } from "./visit";

const audienceIcons = [Users, Search, Layers] as const;
const SelectedVolume = createContext("");

/** An address the visitor already typed, so they don’t type it twice. */
export const KnownEmail = createContext("");

export function QuotePicker({ children }: { children: ReactNode }) {
  const [volume, setVolume] = useState("");
  return (
    <SelectedVolume.Provider value={volume}>
      <label className={home.volume}>
        Monthly email volume
        <span>
          <select
            autoComplete="off"
            name="monthlyVolume"
            onChange={(event) => setVolume(event.target.value)}
            value={volume}
          >
            <option disabled value="">
              Select a range…
            </option>
            {enterpriseVolumes.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
          <ChevronDown aria-hidden size={18} />
        </span>
      </label>
      {children}
    </SelectedVolume.Provider>
  );
}
type DemoResult = Awaited<ReturnType<typeof submitDemo>>["status"];
const errors = {
  "no-time": "Pick a day and time for your call.",
  invalid: "Please check your answers and enter a valid work email.",
  unavailable: "Requests are temporarily unavailable. Please try again later.",
  failed:
    "We couldn’t confirm your request. Please reload the page and try again.",
};

type Stage = "outreach" | "details" | "done";

const panels = {
  demo: {
    outreach: {
      lead: "See who we’d email",
      accent: "for you",
      text: "Tell us who you want to reach. On the call we’ll tell you which service fits, or if neither does.",
      points: [],
    },
    details: {
      lead: "Pick a time",
      accent: "that works for you",
      text: "Here’s what we’ll do on the call.",
      points: [
        "Talk about what you sell and who buys it",
        "Go through the old leads you have",
        "Tell you which service fits, or if neither does",
      ],
    },
    done: {
      lead: "Here’s what",
      accent: "happens next",
      text: "You don’t need to do anything else right now.",
      points: [
        "Check your inbox for a note from us",
        "We’ll email you to confirm the time",
        "Have your list of old leads ready if you have one",
      ],
    },
  },
  quote: {
    outreach: {
      lead: "How much outreach",
      accent: "do you need?",
      text: "Tell us who you want to reach and how many emails you plan to send, including follow-ups. We’ll email you about pricing.",
      points: [],
    },
    details: {
      lead: "Where should we",
      accent: "send your price?",
      text: "Your price will be based on:",
      points: ["Who you want to reach", "How many emails you need each month"],
    },
    done: {
      lead: "Here’s what",
      accent: "happens next",
      text: "You don’t need to do anything else right now.",
      points: [
        "Check your inbox for a note from us",
        "We’ll look at who you want to reach",
        "We’ll email you about pricing",
      ],
    },
  },
} as const;

/** The left side of the popup, which changes with each step. */
function DemoIntro({ quote, stage }: { quote: boolean; stage: Stage }) {
  const panel = panels[quote ? "quote" : "demo"][stage];
  return (
    <div className={styles.demoIntro}>
      <DialogTitle className="font-semibold text-[#275df5] text-xs uppercase tracking-[0.14em] max-md:px-7">
        {quote ? "Request a custom quote" : "Book a call"}
      </DialogTitle>
      <p className={styles.demoHeadline}>
        {panel.lead} <em>{panel.accent}</em>
      </p>
      <DialogDescription className="max-w-sm text-base text-slate-600 leading-relaxed max-md:sr-only">
        {panel.text}
      </DialogDescription>
      {panel.points.length > 0 && (
        <ul className={styles.demoPoints}>
          {panel.points.map((point) => (
            <li key={point}>
              <Check aria-hidden size={16} />
              {point}
            </li>
          ))}
        </ul>
      )}
      {!quote && stage === "outreach" && (
        <div className={styles.demoBadges}>
          <span>
            <CalendarDays aria-hidden size={14} /> Starts at $
            {formatNumber(pilot.price)} for {pilot.days} days
          </span>
          <span>
            <Lock aria-hidden size={13} /> Nothing to pay to book
          </span>
        </div>
      )}
    </div>
  );
}

function Submitted({
  duplicate,
  email,
  nextStep,
  quote,
  ticket,
}: {
  duplicate: boolean;
  email: string;
  nextStep: string;
  quote: boolean;
  ticket?: string;
}) {
  const submitted = `${quote ? "Quote" : "Call"} request submitted`;
  return (
    <>
      <DemoIntro quote={quote} stage="done" />
      <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
        <CheckCircle2 aria-hidden className="text-emerald-600" size={40} />
        <div aria-live="polite">
          <h3 className={styles.demoStep}>
            {duplicate ? "We already have your request" : submitted}
          </h3>
          <p className="mt-2 text-slate-600">{nextStep}</p>
          {ticket && (
            <p className="mt-3 text-slate-600">
              Your ticket number is{" "}
              <strong className="font-semibold text-slate-900">{ticket}</strong>
            </p>
          )}
        </div>
        {duplicate && (
          <NoteForm email={email} form={quote ? "quote" : "demo"} />
        )}
        <DialogClose
          className={
            duplicate
              ? "cursor-pointer font-semibold text-slate-600 hover:text-blue-700"
              : styles.cta
          }
        >
          {duplicate ? "Close" : "Done"}
        </DialogClose>
      </div>
    </>
  );
}

export function DemoForm({
  bookingUrl,
  quote,
}: {
  bookingUrl?: string;
  quote: boolean;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const initialVolume = useContext(SelectedVolume);
  const knownEmail = useContext(KnownEmail);
  const formName = quote ? "Custom quote" : "Booking window";
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<DemoResult | "no-time" | null>(null);
  const [email, setEmail] = useState("");
  const [ticket, setTicket] = useState<string>();
  const buttonLabel = showDetails ? "Submit" : "Continue";
  const nextStep = quote
    ? "We’ll email you about pricing for your campaign."
    : "We’ll email you to confirm a time.";
  const heading = useRef<HTMLHeadingElement>(null);

  function changeStep(details: boolean) {
    setShowDetails(details);
    setResult(null);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!showDetails) {
      countStep("Booking form started", formName);
      changeStep(true);
      return;
    }

    if (pending) {
      return;
    }
    const data = new FormData(event.currentTarget);
    if (!(quote || data.has("time"))) {
      setResult("no-time");
      return;
    }
    setEmail(String(data.get("email")).trim());
    setResult(null);
    startTransition(async () => {
      try {
        const answer = await submitDemo(data);
        setTicket(answer.ticket);
        setResult(answer.status);
        if (answer.status === "sent") {
          countStep("Request sent", formName);
        }
      } catch {
        setResult("failed");
      }
    });
  }

  if (result === "sent" || result === "duplicate") {
    return (
      <Submitted
        duplicate={result === "duplicate"}
        email={email}
        nextStep={nextStep}
        quote={quote}
        ticket={ticket}
      />
    );
  }

  return (
    <>
      <DemoIntro quote={quote} stage={showDetails ? "details" : "outreach"} />
      <form
        className={styles.demoForm}
        onChange={() => setResult(null)}
        onSubmit={handleSubmit}
      >
        <input name="intent" type="hidden" value={quote ? "quote" : "demo"} />
        <VisitFields />
        <h3 className={styles.demoStep} ref={heading} tabIndex={-1}>
          <span>Step {showDetails ? 2 : 1} of 2</span>
          {showDetails ? "Your contact details" : "Tell us about your outreach"}
        </h3>
        <div hidden={showDetails}>
          <fieldset className={styles.demoChoices}>
            <legend>Who do you want to reach?</legend>
            {demoAudiences.map((label, index) => {
              const Icon = audienceIcons[index];
              return (
                <label key={label}>
                  <Icon aria-hidden size={18} />
                  {label}
                  <input name="audience" required type="radio" value={label} />
                </label>
              );
            })}
          </fieldset>
          <label>
            How many emails a month, including follow-ups?
            <span className="relative block">
              <select defaultValue={initialVolume} name="volume" required>
                <option disabled value="">
                  Select a range
                </option>
                {demoVolumes.map((volume) => (
                  <option key={volume}>{volume}</option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
                size={17}
              />
            </span>
          </label>
        </div>
        <fieldset
          className={styles.demoDetails}
          disabled={!showDetails || pending}
          hidden={!showDetails}
        >
          <label>
            Full name
            <input
              autoComplete="name"
              maxLength={100}
              name="name"
              pattern=".*\S.*"
              placeholder="Alex Morgan"
              required
            />
          </label>
          <label>
            Work email
            <input
              autoComplete="email"
              defaultValue={knownEmail}
              maxLength={254}
              name="email"
              placeholder="alex@company.com"
              required
              type="email"
            />
          </label>
          <label>
            Company
            <input
              autoComplete="organization"
              maxLength={120}
              name="company"
              pattern=".*\S.*"
              placeholder="Company name"
              required
            />
          </label>
          {!quote && <TimePicker onPick={() => setResult(null)} />}
        </fieldset>
        <div className="flex gap-4">
          {showDetails && (
            <button
              className="flex cursor-pointer items-center gap-1 font-semibold text-slate-600 hover:text-blue-700"
              disabled={pending}
              onClick={() => changeStep(false)}
              type="button"
            >
              <ArrowLeft aria-hidden size={16} /> Back
            </button>
          )}
          <button className={styles.cta} disabled={pending} type="submit">
            {pending ? "Submitting…" : buttonLabel}
            <ArrowRight aria-hidden size={18} />
          </button>
        </div>
        {showDetails && (
          <p aria-live="polite" className="text-center text-slate-600">
            {result ? (
              <span className="text-red-700">{errors[result]}</span>
            ) : (
              nextStep
            )}
            {!quote && bookingUrl && (
              <a
                className="mt-2 block font-semibold text-blue-700 underline underline-offset-4"
                href={bookingUrl}
              >
                Choose a time on our calendar
              </a>
            )}
          </p>
        )}
      </form>
    </>
  );
}
