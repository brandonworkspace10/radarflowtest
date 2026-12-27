"use client";

import { type ReactNode, useId, useState } from "react";
import styles from "../pages.module.css";
import { formatNumber, pilot } from "../site-data";

const clamp = (value: string, most: number) =>
  Math.min(Math.max(Math.floor(Number(value) || 0), 0), most);

const highestValue = 10_000_000;

function NumberField({
  help,
  label,
  most,
  onChange,
  prefix,
  value,
}: {
  help?: ReactNode;
  label: string;
  most: number;
  onChange: (value: string) => void;
  prefix?: string;
  value: string;
}) {
  const id = useId();
  return (
    <div className={styles.numberField}>
      <label htmlFor={id}>{label}</label>
      <span data-prefix={prefix}>
        <input
          aria-describedby={help ? `${id}-help` : undefined}
          id={id}
          inputMode="numeric"
          max={most}
          min={0}
          onChange={(event) => onChange(event.target.value)}
          type="number"
          value={value}
        />
      </span>
      {help && <small id={`${id}-help`}>{help}</small>}
    </div>
  );
}

const sales = (count: number) => `${count} ${count === 1 ? "sale" : "sales"}`;

function breakEven(jobValue: number, leads: number) {
  if (jobValue === 0) {
    return "Enter what an average sale is worth to see how many cover the cost.";
  }
  const needed = Math.ceil(pilot.price / jobValue);
  return needed > leads
    ? `At that value, ${leads} old leads can’t cover the $${pilot.price}.`
    : `${sales(needed)} would cover the $${pilot.price}.`;
}

/** Lets someone test the $500 against their own numbers. Every assumption is
    theirs to change, and the low end can be nothing. */
export function QuoteCalculator() {
  const [leads, setLeads] = useState(String(pilot.leads));
  const [value, setValue] = useState("5000");
  const [low, setLow] = useState("0");
  const [high, setHigh] = useState("2");

  const leadCount = clamp(leads, pilot.leads);
  const jobValue = clamp(value, highestValue);
  const guesses = [clamp(low, leadCount), clamp(high, leadCount)];
  const fewest = Math.min(...guesses);
  const most = Math.max(...guesses);
  const [from, to] = [fewest * jobValue, most * jobValue];
  const range =
    from === to
      ? `$${formatNumber(to)}`
      : `$${formatNumber(from)} to $${formatNumber(to)}`;

  return (
    <div className={styles.calculator}>
      <div className={styles.calculatorFields}>
        <NumberField
          help={`Old-lead recovery covers up to ${pilot.leads}.`}
          label="Old leads you’d send us"
          most={pilot.leads}
          onChange={setLeads}
          value={leads}
        />
        <NumberField
          label="What an average sale is worth"
          most={highestValue}
          onChange={setValue}
          prefix="$"
          value={value}
        />
        <NumberField
          label="Sales you’d expect at worst"
          most={leadCount}
          onChange={setLow}
          value={low}
        />
        <NumberField
          label="Sales you’d expect at best"
          most={leadCount}
          onChange={setHigh}
          value={high}
        />
      </div>
      <output aria-live="polite" className={styles.estimate}>
        <span>Your estimate</span>
        <strong>{range}</strong>
        <span>
          in sales, from {sales(fewest)}
          {fewest !== most && ` at worst to ${sales(most)} at best`}
        </span>
        <span className={styles.breakEven}>
          {breakEven(jobValue, leadCount)}
        </span>
      </output>
    </div>
  );
}
