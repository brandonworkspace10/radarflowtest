"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { cloneElement, isValidElement, type ReactNode, useState } from "react";
import { QuotePicker } from "./demo-form";
import styles from "./home-sections.module.css";
import { formatNumber, peopleReached, plans, trial } from "./site-data";

type PlanId = (typeof plans)[number]["id"];
type Cell = string | true | null;

interface Row {
  label: string;
  values: readonly Cell[];
}

const everyPlan = plans.map(() => true as const);

const groups: readonly { name: string; rows: readonly Row[] }[] = [
  {
    name: "Reach",
    rows: [
      {
        label: "People reached a month",
        values: plans.map(({ emails }) => `About ${peopleReached(emails)}`),
      },
      {
        label: "Emails sent a month",
        values: plans.map(({ emails }) => formatNumber(emails)),
      },
      {
        label: "Follow-ups per person",
        values: plans.map(() => "No set limit"),
      },
    ],
  },
  {
    name: "Who we write to",
    rows: [
      { label: "Your past leads", values: everyPlan },
      {
        label: "New buyers we find for you",
        values: plans.map(({ newBuyers }) => newBuyers || null),
      },
    ],
  },
  {
    name: "What we handle",
    rows: [
      { label: "Learning your business", values: everyPlan },
      { label: "Writing and sending emails", values: everyPlan },
      { label: "Answering routine questions", values: everyPlan },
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
  if (value === null) {
    return (
      <>
        <span aria-hidden className={styles.priceNone}>
          –
        </span>
        <span className={styles.srOnly}>Not included</span>
      </>
    );
  }
  return value;
}

function TrialLink() {
  return (
    <Link className={styles.planTrial} href="/#trial">
      Request a free trial
    </Link>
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
              <strong>${formatNumber(plan.price)}</strong>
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
                    {plan.id === "starter" && (
                      <span className={styles.planFlag}>
                        {trial.days}-day free trial
                      </span>
                    )}
                    {plan.id === "growth" && (
                      <span className={styles.planFlag}>Adds new buyers</span>
                    )}
                  </span>
                  <h3 className={styles.planName} id={`tier-${plan.name}`}>
                    {plan.name}
                  </h3>
                  <span className={styles.planPrice}>
                    ${formatNumber(plan.price)}
                    <small>/month</small>
                  </span>
                  <span className={styles.planBill}>Billed monthly</span>
                  <span className={styles.priceCta}>
                    {plan.id === "starter" ? (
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
        People reached assumes 3 emails each. Follow-ups count toward each
        plan’s email limit. The free trial covers up to {trial.leads} of your
        past leads, with up to {trial.emailsPerLead} emails each over{" "}
        {trial.days} days. No credit card.
      </p>
    </div>
  );
}
