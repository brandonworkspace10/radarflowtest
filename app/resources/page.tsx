import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import { Questions, TrialLink } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { trial } from "../site-data";

export const metadata: Metadata = {
  title: "Resources — Radarflow",
  description: `How to pick ${trial.leads} past leads worth following up with, what reply rate to expect, and answers to common questions.`,
};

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
      <PageIntro light="Get more from" strong="the leads you have.">
        Two short guides to read before you start a trial, and answers to the
        questions people ask most.
      </PageIntro>
      <section
        aria-labelledby="list-title"
        className={`${landing.band} ${landing.oak}`}
        id="lead-list"
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="list-title">
            <span>How to pick</span> your {trial.leads} leads.
          </h2>
          <p className={landing.lead}>
            Look through your inbox, your quotes and your CRM. You want people
            who once had a reason to talk to you.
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
          <TrialLink>Request a free trial</TrialLink>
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
              Fewer than most ads suggest. Instantly’s benchmark report puts the
              average cold email reply rate at 3.43%, or about 3 replies for
              every 100 people.
            </p>
            <p className={landing.lead}>
              Past leads already know who you are, which gives you a better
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
      <section
        aria-labelledby="questions-title"
        className={`${landing.band} ${landing.pale}`}
        id="questions"
      >
        <div className={`${landing.inner} ${landing.faq}`}>
          <h2 className={landing.title} id="questions-title">
            <span>Common</span> questions.
          </h2>
          <Questions />
        </div>
      </section>
    </PageShell>
  );
}
