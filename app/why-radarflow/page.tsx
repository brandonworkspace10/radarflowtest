import type { Metadata } from "next";
import Link from "next/link";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import { formatNumber, monthly, pilot } from "../site-data";

export const metadata: Metadata = {
  title: { absolute: "RadarFlow vs. hiring an SDR, software or an agency" },
  description:
    "What each option costs, who does the work and when each makes sense, including when RadarFlow is the wrong choice.",
};

const options = [
  "Doing it yourself",
  "Hiring an SDR",
  "Email software",
  "Another agency",
  "RadarFlow",
];

const tasks = [
  [
    "What it costs",
    "Your time",
    "About $80,000 a year in target pay",
    "From about $47 a month, plus your time",
    "From $500 to $3,500 a month, sometimes plus setup",
    `$${formatNumber(pilot.price)} once, then $${formatNumber(monthly.price)} a month`,
  ],
  [
    "Emails a month",
    "As many as you can write",
    "Depends on the person",
    "Up to 5,000 on that plan",
    "6,000 or more on published plans",
    `Up to ${formatNumber(monthly.emails)}`,
  ],
  [
    "Getting going",
    "Today",
    "About 3 months to reach full speed",
    "You set it up and learn it",
    "Varies. Some ask for 90 days",
    `A call, then a $${formatNumber(pilot.price)} first job`,
  ],
  [
    "Finding prospects",
    "You",
    "The SDR",
    "You, with its search tools",
    "The agency",
    "RadarFlow, on the monthly service",
  ],
  [
    "Writing the emails",
    "You",
    "The SDR",
    "You, with templates or AI help",
    "The agency",
    "RadarFlow",
  ],
  [
    "Sending follow-ups",
    "You, if you remember",
    "The SDR",
    "The software",
    "The agency",
    "RadarFlow",
  ],
  [
    "Answering routine replies",
    "You",
    "The SDR",
    "Usually you",
    "Some do, some send them to you",
    "RadarFlow",
  ],
  [
    "Making the judgment calls",
    "You",
    "You, as their manager",
    "You",
    "You",
    "You",
  ],
] as const;

const whenToChoose = [
  [
    "Do it yourself",
    "When the list is short and you know the people on it. Our guide has emails you can copy.",
  ],
  [
    "Hire an SDR",
    "When you need someone full time who can also make calls and work inside your team.",
  ],
  [
    "Use email software",
    "When someone on your team has time to write, send and answer every day.",
  ],
  [
    "Use a high-volume agency",
    "When you want 6,000 or more emails a month for your money.",
  ],
  [
    "Choose RadarFlow",
    "When nobody is following up with your old leads, or you want new prospects without hiring. You also want every reply based on facts you’ve approved.",
  ],
] as const;

const wrongChoice = [
  {
    title: "You sell to consumers",
    text: "We work with companies that sell to other businesses. Homeowners and shoppers need a different approach.",
  },
  {
    title: "You want volume above all",
    text: `The monthly service sends up to ${formatNumber(monthly.emails)} emails. Several agencies send more for a similar price.`,
  },
  {
    title: "You want calls or ads",
    text: "We work by email. If you need phone calls, ads or social media, hire someone who does those.",
  },
] as const;

const promises = [
  {
    title: "We don’t guess",
    text: "If a buyer asks something you haven’t covered, we flag it instead of making up an answer.",
  },
  {
    title: "We don’t keep emailing",
    text: "A reply or an opt-out stops the follow-ups. People who opted out before never go on the list.",
  },
  {
    title: "We don’t promise results",
    text: `Each person decides whether to reply. That’s why you can start with ${pilot.days} days that end on their own.`,
  },
] as const;

export default function WhyPage() {
  return (
    <PageShell>
      <PageIntro
        action={<RequestButton place="Comparison intro" />}
        light="RadarFlow compared with"
        strong="a sales hire, software and agencies."
      >
        RadarFlow writes, sends and answers your email for you, starting at $
        {formatNumber(pilot.price)}. A sales hire costs more and can do more.
        Software costs less and leaves the work to you. Other agencies send more
        emails.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <div className={landing.inner}>
          <table className={styles.compare}>
            <caption>What each one costs, and who does the work</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Part of the job</span>
                </th>
                {options.map((option) => (
                  <th key={option} scope="col">
                    {option}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks.map(([task, ...answers]) => (
                <tr key={task}>
                  <th scope="row">{task}</th>
                  {answers.map((answer, index) => (
                    <td data-label={options[index]} key={options[index]}>
                      {answer}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.note}>
            An SDR is a sales development rep, someone hired to find and contact
            prospects. The pay is the median target in{" "}
            <a
              href="https://bridgegroupinc.com/research/sdr-tenure-and-ramp-time"
              rel="noopener"
              target="_blank"
            >
              The Bridge Group’s 2025 survey of 351 B2B companies
            </a>
            , mostly software firms, before taxes and benefits. The software
            price is{" "}
            <a
              href="https://instantly.ai/pricing"
              rel="noopener"
              target="_blank"
            >
              Instantly’s Growth plan
            </a>
            , billed monthly. The agency prices are where{" "}
            <Link href="/resources/cold-email-agency-pricing">
              nine cold email agencies
            </Link>{" "}
            start. All checked on December 26, 2026.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="choose-title"
        className={`${landing.band} ${landing.pale}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="choose-title">
            <span>When each one</span> makes sense.
          </h2>
          <dl className={styles.facts}>
            {whenToChoose.map(([choice, when]) => (
              <div key={choice}>
                <dt>{choice}</dt>
                <dd>{when}</dd>
              </div>
            ))}
          </dl>
          <p className={landing.more}>
            <Link
              className={landing.textLink}
              href="/resources/how-to-follow-up-on-a-quote"
            >
              Read the do-it-yourself guide
            </Link>
          </p>
        </div>
      </section>
      <section aria-labelledby="wrong-title" className={landing.band}>
        <div className={landing.inner}>
          <h2 className={landing.title} id="wrong-title">
            <span>When RadarFlow</span> is the wrong choice.
          </h2>
          <div className={styles.promises}>
            {wrongChoice.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        aria-labelledby="promises-title"
        className={`${landing.band} ${landing.oak}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="promises-title">
            <span>What we</span> won’t do.
          </h2>
          <div className={styles.promises}>
            {promises.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
