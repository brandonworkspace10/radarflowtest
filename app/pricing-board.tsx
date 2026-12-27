"use client";

import { Check } from "lucide-react";
import { cloneElement, isValidElement, type ReactNode, useState } from "react";
import { QuotePicker } from "./demo-form";
import styles from "./home-sections.module.css";
import { formatNumber, peopleReached, pilot, plans } from "./site-data";

type PlanId = (typeof plans)[number]["id"];
type Cell = string | true | null;

interface Row {
  label: string;
  values: readonly Cell[];
}

const everyPlan = plans.map(() => true as const);

const groups: readonly { name: string; rows: readonly Row[] }[] = [
  {
    name: "Who we write to",
    rows: [
      { label: "Your old leads", values: everyPlan },
      {
        label: "New prospects we find for you",
        values: plans.map(({ newProspects }) => newProspects || null),
      },
    ],
  },
  {
    name: "How many",
    rows: [
      {
        label: "People we email",
        values: plans.map(({ id, emails }) =>
          id === "monthly"
            ? `About ${peopleReached(emails)} a month`
            : `Up to ${pilot.leads}`
        ),
      },
      {
        label: "Emails, follow-ups included",
        values: plans.map(
          ({ id, emails }) =>
            `Up to ${formatNumber(emails)}${id === "monthly" ? " a month" : ""}`
        ),
      },
      {
        label: "Follow-ups if they don’t answer",
        values: plans.map(({ followUps }) => followUps),
      },
    ],
  },
  {
    name: "What we handle",
    rows: [
      { label: "Learning your business first", values: everyPlan },
      { label: "Writing and sending the emails", values: everyPlan },
      { label: "Managing the follow-ups", values: everyPlan },
      { label: "Answering routine questions", values: everyPlan },
      { label: "Flagging replies that need you", values: everyPlan },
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
  const [selected, setSelected] = useState<PlanId>("pilot");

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
              <small>{plan.id === "monthly" ? "/mo" : ""}</small>
            </button>
          ))}
          <p>Tap a plan to compare.</p>
          <div className={styles.mobileAction}>
            <DemoCta action={demoAction} />
          </div>
        </div>
        <table className={styles.priceTable}>
          <caption className={styles.srOnly}>
            Old-lead recovery, the monthly service and what each one includes
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span className={styles.choosePlan}>Fully managed</span>
                <span className={styles.chooseNote}>
                  What you get with each.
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
                    {plan.id === "pilot" && (
                      <span className={styles.planFlag}>Start here</span>
                    )}
                    {plan.id === "monthly" && (
                      <span className={styles.planFlag}>
                        Adds new prospects
                      </span>
                    )}
                  </span>
                  <span className={styles.planName}>{plan.name}</span>
                  <span className={styles.planPrice}>
                    ${formatNumber(plan.price)}
                    <small> {plan.term}</small>
                  </span>
                  <span className={styles.planBill}>{plan.billing}</span>
                  <span className={styles.priceCta}>
                    <DemoCta action={demoAction} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.name}>
              <tr className={styles.priceGroup}>
                <th colSpan={plans.length + 1} scope="rowgroup">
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
          <p className={styles.enterpriseKicker}>Need more than that?</p>
          <h2 id="tier-higher-volume">Higher volume</h2>
          <p>More than {formatNumber(plans[1].emails)} emails a month.</p>
        </div>
        <div className={styles.enterpriseBuy}>
          <p className={styles.planPrice}>Custom</p>
          <p>Priced on your monthly volume.</p>
          <QuotePicker>{quoteAction}</QuotePicker>
        </div>
      </article>
      <p className={styles.priceFoot}>
        The monthly number assumes 3 emails to each person: a first email and
        two follow-ups. The {pilot.days} days of old-lead recovery start when
        your first email goes out, not when you pay.
      </p>
    </div>
  );
}
