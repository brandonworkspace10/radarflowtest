"use client";

import { type ReactNode, useId, useState } from "react";
import styles from "../pages.module.css";
import { emailsPerPerson, formatNumber, growth } from "../site-data";

const clamp = (value: string, most: number) =>
  Math.min(Math.max(Math.floor(Number(value) || 0), 0), most);

const highestValue = 10_000_000;
/** The most people a month of Growth can reach at three emails each. */
const mostLeads = Math.floor(growth.emails / emailsPerPerson);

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
  const needed = Math.ceil(growth.price / jobValue);
  return needed > leads
    ? `At that value, ${leads} old leads can’t cover a month at $${growth.price}.`
    : `${sales(needed)} would cover a month at $${growth.price}.`;
}

/** Lets someone test a month of Growth against their own numbers. Every assumption is
    theirs to change, and the low end can be nothing. */
export function QuoteCalculator() {
  const [leads, setLeads] = useState("100");
  const [value, setValue] = useState("5000");
  const [low, setLow] = useState("0");
  const [high, setHigh] = useState("2");

  const leadCount = clamp(leads, mostLeads);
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
          help={`A month of Growth covers up to ${mostLeads}.`}
          label="Old leads you’d send us"
          most={mostLeads}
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
