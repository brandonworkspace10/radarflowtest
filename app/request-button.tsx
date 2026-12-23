import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { DemoForm } from "./demo-form";
import styles from "./page.module.css";
import { bookingUrl } from "./site-data";

export function RequestButton({ quote = false }: { quote?: boolean }) {
  const label = quote ? "Request a custom quote" : "Book a call";
  return (
    <Dialog>
      <DialogTrigger className={quote ? styles.cta : styles.navTrial}>
        {label}
        {quote && <ArrowRight aria-hidden size={18} />}
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] grid-cols-1 gap-0 overflow-y-auto rounded-3xl bg-white p-0 text-slate-900 shadow-xl motion-reduce:animate-none! md:max-w-[940px] md:grid-cols-[48%_52%]">
        <DemoForm bookingUrl={bookingUrl} quote={quote} />
      </DialogContent>
    </Dialog>
  );
}
