"use client";

import { Check } from "lucide-react";
import { cloneElement, isValidElement, type ReactNode, useState } from "react";
import { QuotePicker } from "./demo-form";
import styles from "./home-sections.module.css";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$299",
    trial: true,
  },
  {
    id: "growth",
    name: "Growth",
    price: "$699",
    trial: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$1,499",
    trial: false,
  },
] as const;

type PlanId = (typeof plans)[number]["id"];
type Cell = string | true | null;

const groups: readonly {
  name: string;
  rows: readonly { label: string; values: readonly [Cell, Cell, Cell] }[];
}[] = [
  {
    name: "Monthly volume",
    rows: [
      {
        label: "Emails sent / month",
        values: ["1,000", "2,500", "5,000"],
      },
      {
        label: "Follow-up steps",
        values: ["Unlimited", "Unlimited", "Unlimited"],
      },
      {
        label: "Follow-ups count toward the limit",
        values: [true, true, true],
      },
    ],
  },
  {
    name: "Lead sourcing",
    rows: [
      {
        label: "Use your existing list",
        values: [true, true, true],
      },
      {
        label: "Find new buyers",
        values: [true, true, true],
      },
    ],
  },
  {
    name: "Managed outreach",
    rows: [
      { label: "Learn your business", values: [true, true, true] },
      { label: "Write and send emails", values: [true, true, true] },
      { label: "Handle routine replies", values: [true, true, true] },
    ],
  },
  {
    name: "Free trial",
    rows: [
      {
        label: "7-day free trial",
        values: ["70 emails, up to 10 a day", null, null],
      },
      {
        label: "Trial lead list",
        values: ["Your existing list", null, null],
      },
      {
        label: "Trial follow-ups",
        values: ["Up to 2 per contact", null, null],
      },
      {
        label: "Credit card",
        values: ["Not required", null, null],
      },
    ],
  },
  {
    name: "Support",
    rows: [
      { label: "Onboarding", values: [null, null, null] },
      { label: "Support", values: [null, null, null] },
    ],
  },
];

function PlanValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden className={styles.priceCheck} size={20} />
        <span className={styles.srOnly}>Included</span>
      </>
    );
  }
  return value;
}

function TrialLink() {
  return (
    <a className={styles.planTrial} href="/#trial">
      Request a free trial
    </a>
  );
}

function DemoCta({ action }: { action: ReactNode }) {
  return isValidElement(action) ? cloneElement(action) : action;
}

export function PricingBoard({
  demoAction,
  quoteAction,
}: {
  demoAction: ReactNode;
  quoteAction: ReactNode;
}) {
  const [selected, setSelected] = useState<PlanId>("starter");

  return (
    <div className={styles.priceStack}>
      <div className={styles.priceBoard}>
        <div className={styles.planSwitch}>
          {plans.map((plan) => (
            <button
              aria-pressed={selected === plan.id}
              className={styles.planChoice}
              key={plan.id}
              onClick={() => setSelected(plan.id)}
              type="button"
            >
              <span>{plan.name}</span>
              <strong>{plan.price}</strong>
              <small>/mo</small>
            </button>
          ))}
          <p>Tap a plan to compare.</p>
          <div className={styles.mobileAction}>
            {selected === "starter" ? (
              <TrialLink />
            ) : (
              <DemoCta action={demoAction} />
            )}
          </div>
        </div>
        <table className={styles.priceTable}>
          <caption className={styles.srOnly}>
            Monthly outreach plans and what each one includes
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span className={styles.choosePlan}>Choose your plan</span>
                <span className={styles.chooseNote}>
                  Everything each plan includes.
                </span>
              </th>
              {plans.map((plan) => (
                <th
                  data-active={selected === plan.id}
                  data-plan={plan.id}
                  key={plan.id}
                  scope="col"
                >
                  <span className={styles.planFlagSlot}>
                    {plan.trial && (
                      <span className={styles.planFlag}>7-day free trial</span>
                    )}
                  </span>
                  <h3 className={styles.planName} id={`tier-${plan.name}`}>
                    {plan.name}
                  </h3>
                  <span className={styles.planPrice}>
                    {plan.price}
                    <small>/month</small>
                  </span>
                  <span className={styles.planBill}>Billed monthly</span>
                  <span className={styles.priceCta}>
                    {plan.trial ? (
                      <TrialLink />
                    ) : (
                      <DemoCta action={demoAction} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.name}>
              <tr className={styles.priceGroup}>
                <th colSpan={4} scope="colgroup">
                  {group.name}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td
                      data-active={selected === plans[index].id}
                      data-plan={plans[index].id}
                      key={plans[index].id}
                    >
                      <PlanValue value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <article className={styles.enterpriseBand}>
        <div>
          <p className={styles.enterpriseKicker}>Beyond the published plans</p>
          <h3 id="tier-Enterprise">Enterprise</h3>
          <p>Higher monthly email volume.</p>
        </div>
        <div className={styles.enterpriseBuy}>
          <p className={styles.planPrice}>Custom</p>
          <p>Priced on your monthly volume.</p>
          <QuotePicker>{quoteAction}</QuotePicker>
        </div>
      </article>
      <p className={styles.priceFoot}>
        Follow-ups count toward each plan’s email limit. The trial uses your
        existing list only, and its 7 days start when the campaign launches.
      </p>
    </div>
  );
}
