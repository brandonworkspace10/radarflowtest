import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { QuestionSection } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { RequestButton } from "../request-button";
import { pilot } from "../site-data";

export const metadata: Metadata = {
  title: "Following up with old leads and quotes: guides",
  description:
    "How to choose which old leads to contact, what to write to them, and what reply rate to expect.",
};

const guides = [
  {
    title: "How to follow up on a quote, with email templates",
    text: "Seven emails you can copy, when to send each one, and how to work through a pile of old quotes.",
    href: "/resources/how-to-follow-up-on-a-quote",
  },
  {
    title: "Cold email agency pricing: what 9 agencies charge",
    text: "Nine published prices side by side, what each one buys and what to ask before you pay.",
    href: "/resources/cold-email-agency-pricing",
  },
  {
    title: `How to pick your ${pilot.leads} old leads`,
    text: "Who to put on the list, who to leave off and what to write down for each person.",
    href: "#lead-list",
  },
  {
    title: "How many replies should you expect?",
    text: "What the average is, and why nobody can promise you a number.",
    href: "#reply-rates",
  },
  {
    title: "Is it worth it? A calculator",
    text: "Put in your own numbers and see how many sales would cover the cost.",
    href: "/old-lead-recovery#calculator",
  },
] as const;

const include = [
  "People who asked for a quote and never answered",
  "Inquiries nobody got back to in time",
  "Anyone who said “not right now”",
  "Past customers who could buy again",
] as const;

const leaveOut = [
  "Anyone who asked you to stop emailing",
  "Contacts you bought or scraped",
  "People you’re already talking to",
  "Addresses you know have bounced",
] as const;

const columns = [
  ["Name and email", "So we can write to a person, not an inbox"],
  ["Company and role", "So the email fits what they do"],
  ["What they asked about", "The reason to write again"],
  ["When you last spoke", "So the follow-up makes sense"],
  ["What happened", "“Too expensive” needs a different email than silence"],
] as const;

export default function ResourcesPage() {
  return (
    <PageShell>
      <PageIntro
        light="Guides to following up"
        strong="on old quotes and leads."
      >
        Start with the quote guide if you want to do it yourself. The rest helps
        you decide who to contact, what to expect and whether it’s worth paying
        someone.
      </PageIntro>
      <section
        aria-labelledby="guides-title"
        className={`${landing.band} ${styles.flush}`}
      >
        <div className={landing.inner}>
          <h2 className="sr-only" id="guides-title">
            All guides
          </h2>
          <ul className={styles.guides}>
            {guides.map(({ title, text, href }) => (
              <li key={href}>
                <h3>
                  <Link href={href}>{title}</Link>
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="list-title"
        className={`${landing.band} ${landing.oak}`}
        id="lead-list"
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="list-title">
            <span>How to pick</span> your {pilot.leads} old leads.
          </h2>
          <p className={landing.lead}>
            Look through your inbox, your quotes and your customer records. You
            want people who once had a reason to talk to you.
          </p>
          <div className={styles.pick}>
            <div>
              <h3>Put these on the list</h3>
              <ul>
                {include.map((item) => (
                  <li key={item}>
                    <Check aria-hidden size={20} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div data-skip="true">
              <h3>Leave these off</h3>
              <ul>
                {leaveOut.map((item) => (
                  <li key={item}>
                    <X aria-hidden size={20} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className={styles.subhead}>What to write down for each one</h3>
          <dl className={styles.columns}>
            {columns.map(([name, why]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{why}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            Missing a few details is fine. Send what you have.
          </p>
          <RequestButton place="Lead list guide" />
        </div>
      </section>
      <section
        aria-labelledby="expect-title"
        className={landing.band}
        id="reply-rates"
      >
        <div className={`${landing.inner} ${styles.expect}`}>
          <div>
            <h2 className={landing.title} id="expect-title">
              <span>How many replies</span> should you expect?
            </h2>
            <p className={landing.lead}>
              Fewer than most ads suggest. Instantly’s 2026 benchmark report
              puts the average cold email reply rate at 3.43%, or about 3
              replies for every 100 people.
            </p>
            <p className={landing.lead}>
              Old leads already know who you are, which gives you a better
              reason to write. But nobody can promise you a number, and we
              don’t.
            </p>
            <a
              className={landing.textLink}
              href="https://instantly.ai/report-page"
              rel="noopener"
              target="_blank"
            >
              Read the Instantly report
            </a>
          </div>
          <figure className={styles.people}>
            <div aria-hidden="true">
              {Array.from({ length: 100 }, (_, person) => person).map(
                (person) => (
                  <i data-replied={person < 3} key={person} />
                )
              )}
            </div>
            <figcaption>
              About 3 in every 100 people reply to a cold email
            </figcaption>
          </figure>
        </div>
      </section>
      <QuestionSection light="Common" strong="questions." tone={landing.pale} />
    </PageShell>
  );
}
