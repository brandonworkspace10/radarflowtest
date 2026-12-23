import { ArrowRight, CalendarDays, Lock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DemoForm } from "./demo-form";
import styles from "./page.module.css";
import { bookingUrl, formatNumber, pilot } from "./site-data";

export function RequestButton({ quote = false }: { quote?: boolean }) {
  const label = quote ? "Request a custom quote" : "Book a call";
  return (
    <Dialog>
      <DialogTrigger className={quote ? styles.cta : styles.navTrial}>
        {label}
        {quote && <ArrowRight aria-hidden size={18} />}
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] grid-cols-1 gap-0 overflow-y-auto rounded-3xl bg-white p-0 text-slate-900 shadow-xl motion-reduce:animate-none! md:max-w-[940px] md:grid-cols-[48%_52%]">
        <div className={styles.demoIntro}>
          <DialogTitle className="font-semibold text-[#275df5] text-xs uppercase tracking-[0.14em] max-md:px-7">
            {label}
          </DialogTitle>
          <p className={styles.demoHeadline}>
            {quote ? (
              <>
                How much outreach <em>do you need?</em>
              </>
            ) : (
              <>
                See who we’d email <em>for you</em>
              </>
            )}
          </p>
          <DialogDescription className="max-w-sm text-base text-slate-600 leading-relaxed max-md:sr-only">
            {quote
              ? "Tell us who you want to reach and how many emails you plan to send, including follow-ups. We’ll email you about pricing."
              : "Tell us who you want to reach. On the call we’ll go through your list and tell you if a pilot is worth it."}
          </DialogDescription>
          {!quote && (
            <div className={styles.demoBadges}>
              <span>
                <CalendarDays aria-hidden size={14} /> $
                {formatNumber(pilot.price)} for a {pilot.days}-day pilot
              </span>
              <span>
                <Lock aria-hidden size={13} /> Nothing to pay to book
              </span>
            </div>
          )}
        </div>
        <DemoForm bookingUrl={bookingUrl} quote={quote} />
      </DialogContent>
    </Dialog>
  );
}
