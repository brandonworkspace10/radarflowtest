"use client";

import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { DemoForm } from "./demo-form";
import landing from "./landing.module.css";
import styles from "./page.module.css";
import { countStep } from "./visit";

const looks = {
  button: landing.primary,
  link: landing.textLink,
  menu: styles.navTrial,
  plan: styles.navTrial,
  quote: styles.cta,
} as const;

export type Look = keyof typeof looks;

/** The one booking window. Every “Book a call” on the site opens this. */
export function BookingDialog({
  bookingUrl,
  label,
  look,
  place,
}: {
  bookingUrl?: string;
  label: string;
  look: Look;
  /** Where the button sits, for the visitor counts. */
  place: string;
}) {
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          countStep("Booking window opened", place);
        }
      }}
    >
      <DialogTrigger className={looks[look]}>
        {label}
        {(look === "button" || look === "quote") && (
          <ArrowRight aria-hidden size={18} />
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] grid-cols-1 gap-0 overflow-y-auto rounded-3xl bg-white p-0 text-slate-900 shadow-xl motion-reduce:animate-none! md:max-w-[940px] md:grid-cols-[48%_52%]">
        <DemoForm bookingUrl={bookingUrl} quote={look === "quote"} />
      </DialogContent>
    </Dialog>
  );
}
