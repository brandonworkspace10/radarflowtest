"use client";

import { addDays, format, startOfToday } from "date-fns";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { callTimes, callWindowDays } from "./demo-options";
import styles from "./page.module.css";

/** Lets a visitor pick a weekday and a time instead of typing one. */
export function TimePicker({ onPick }: { onPick: () => void }) {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<Date>();
  const [time, setTime] = useState("");
  const today = startOfToday();
  const lastDay = addDays(today, callWindowDays);
  const label =
    day && time
      ? `${format(day, "EEEE, MMMM d")} at ${time} ET`
      : "Pick a day and time";

  return (
    <div className={styles.timeField}>
      <span id="call-time-label">When should we call?</span>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="call-time-label call-time-value"
          className={styles.timeTrigger}
          data-empty={!(day && time)}
        >
          <span id="call-time-value">{label}</span>
          <CalendarDays aria-hidden size={18} />
        </PopoverTrigger>
        <PopoverContent align="center" className={styles.timePopup}>
          <PopoverTitle className="sr-only">Pick a day and time</PopoverTitle>
          <Calendar
            className={styles.timeCalendar}
            defaultMonth={day ?? addDays(today, 1)}
            disabled={[
              { dayOfWeek: [0, 6] },
              { before: addDays(today, 1) },
              { after: lastDay },
            ]}
            endMonth={lastDay}
            mode="single"
            onSelect={setDay}
            required
            selected={day}
            showOutsideDays={false}
            startMonth={today}
          />
          <fieldset className={styles.timeSlots} disabled={!day}>
            <legend>
              {day ? format(day, "EEEE, MMMM d") : "Pick a day first"}
              <span>Eastern Time</span>
            </legend>
            {callTimes.map((slot) => (
              <button
                aria-pressed={time === slot}
                key={slot}
                onClick={() => {
                  setTime(slot);
                  setOpen(false);
                  onPick();
                }}
                type="button"
              >
                {slot}
              </button>
            ))}
          </fieldset>
        </PopoverContent>
      </Popover>
      {day && time && (
        <>
          <input name="day" type="hidden" value={format(day, "yyyy-MM-dd")} />
          <input name="time" type="hidden" value={time} />
        </>
      )}
    </div>
  );
}
