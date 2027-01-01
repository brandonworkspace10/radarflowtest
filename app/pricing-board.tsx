"use client";

import { Check } from "lucide-react";
import { cloneElement, isValidElement, type ReactNode, useState } from "react";
import { QuotePicker } from "./demo-form";
import styles from "./home-sections.module.css";
import {
  emailsPerPerson,
  formatNumber,
  peopleReached,
  plans,
  scale,
} from "./site-data";

type PlanId = (typeof plans)[number]["id"];
type Cell = string | true | null;

interface Row {
  label: string;
  values: readonly Cell[];
}

const fitCheck = "Starts with a free 15-min fit check";

const everyPlan = plans.map(() => true as const);
const withCustomLeads = plans.map(({ customLeads }) => customLeads || null);

const groups: readonly { name: string; rows: readonly Row[] }[] = [
  {
    name: "Where the leads come from",
    rows: [
      { label: "Public records", values: everyPlan },
      { label: "Custom lead generation", values: withCustomLeads },
      {
        label: "Your old leads and past customers",
        values: withCustomLeads,
      },
    ],
  },
  {
    name: "How many",
    rows: [
      {
        label: "Emails each workday",
        values: plans.map(({ perDay }) => `Up to ${perDay}`),
      },
      {
        label: "Emails a month, follow-ups included",
        values: plans.map(({ emails }) => `Up to ${formatNumber(emails)}`),
      },
      {
        label: "People we email a month",
        values: plans.map(({ emails }) => `About ${peopleReached(emails)}`),
      },
      {
        label: "Follow-ups if they don’t answer",
        values: plans.map(() => `Up to ${emailsPerPerson - 1} each`),
      },
      { label: "Replies", values: plans.map(() => "Unlimited") },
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
  const [selected, setSelected] = useState<PlanId>("starter");

  return (
    <div className={styles.priceStack}>
      <div className={styles.priceBoard}>
        <div className={styles.planSwitch}>
          <div className={styles.planTrack}>
            <span
              aria-hidden
              className={styles.planGlow}
              style={{
                transform: `translateX(calc(${plans.findIndex(({ id }) => id === selected)} * 100%))`,
              }}
            />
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
          </div>
          <p>Tap a plan to compare.</p>
          <div className={styles.mobileAction}>
            <DemoCta action={demoAction} />
            <p className={styles.fitCheck}>{fitCheck}</p>
          </div>
        </div>
        <table className={styles.priceTable}>
          <caption className={styles.srOnly}>
            Starter, Growth, Scale and what each one includes
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span className={styles.choosePlan}>Fully managed</span>
                <span className={styles.chooseNote}>
                  What you get with each plan.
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
                    <span className={styles.planFlag}>{plan.flag}</span>
                  </span>
                  <span className={styles.planName}>{plan.name}</span>
                  <span className={styles.planPrice}>
                    ${formatNumber(plan.price)}
                    <small> a month</small>
                  </span>
                  <span className={styles.planBill}>Billed monthly</span>
                  <span className={styles.priceCta}>
                    <DemoCta action={demoAction} />
                  </span>
                </th>
              ))}
            </tr>
            <tr className={styles.fitRow}>
              <td />
              <td className={styles.fitCheck} colSpan={plans.length}>
                {fitCheck}
              </td>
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
                      <span className={styles.planValue}>
                        <PlanValue value={value} />
                      </span>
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
          <p className={styles.enterpriseKicker}>Need more than Scale?</p>
          <h2 id="tier-enterprise">Enterprise</h2>
          <p>More than {formatNumber(scale.emails)} emails a month.</p>
        </div>
        <div className={styles.enterpriseBuy}>
          <p className={styles.planPrice}>Let’s talk</p>
          <p>Priced on your monthly volume.</p>
          <QuotePicker>{quoteAction}</QuotePicker>
        </div>
      </article>
      <p className={styles.priceFoot}>
        The number of people assumes 3 emails to each one: a first email and two
        follow-ups. A month is about 22 workdays.
      </p>
    </div>
  );
}
