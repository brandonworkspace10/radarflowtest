"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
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
import { DialogClose } from "@/components/ui/dialog";
import { demoAudiences, demoVolumes, enterpriseVolumes } from "./demo-options";
import home from "./home-sections.module.css";
import styles from "./page.module.css";
import { submitDemo } from "./submit-demo";

const audienceIcons = [Search, Users, Layers] as const;
const SelectedVolume = createContext("");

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
type DemoResult = Awaited<ReturnType<typeof submitDemo>>;
const errors = {
  invalid: "Please check your answers and enter a valid work email.",
  unavailable: "Requests are temporarily unavailable. Please try again later.",
  failed: "We couldn’t confirm your request. Please try again.",
};

export function DemoForm({
  bookingUrl,
  quote,
}: {
  bookingUrl?: string;
  quote: boolean;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const initialVolume = useContext(SelectedVolume);
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<DemoResult | null>(null);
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
      changeStep(true);
      return;
    }

    if (pending) {
      return;
    }
    const data = new FormData(event.currentTarget);
    setResult(null);
    startTransition(async () => {
      try {
        setResult(await submitDemo(data));
      } catch {
        setResult("failed");
      }
    });
  }

  if (result === "sent") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
        <CheckCircle2 aria-hidden className="text-emerald-600" size={40} />
        <div aria-live="polite">
          <h3 className={styles.demoStep}>
            {quote ? "Quote" : "Demo"} request submitted
          </h3>
          <p className="mt-2 text-slate-600">{nextStep}</p>
        </div>
        <DialogClose className={styles.cta}>Done</DialogClose>
      </div>
    );
  }

  return (
    <form
      className={styles.demoForm}
      onChange={() => setResult(null)}
      onSubmit={handleSubmit}
    >
      <input name="intent" type="hidden" value={quote ? "quote" : "demo"} />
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
          How many emails per month, including follow-ups?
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
        {!quote && (
          <label>
            Availability{" "}
            <span className="font-normal text-slate-500">(optional)</span>
            <input
              maxLength={200}
              name="availability"
              placeholder="Tuesdays after 2 pm ET"
            />
          </label>
        )}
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
  );
}
