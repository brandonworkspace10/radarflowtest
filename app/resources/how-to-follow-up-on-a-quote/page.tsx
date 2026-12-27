import type { Metadata } from "next";
import Link from "next/link";
import { Questions } from "../../home-sections";
import landing from "../../landing.module.css";
import { PageIntro, PageShell } from "../../page-shell";
import styles from "../../pages.module.css";
import { formatNumber, pilot, type Question, updated } from "../../site-data";
import { ArticleData } from "../../structured-data";

const path = "/resources/how-to-follow-up-on-a-quote";
const headline = "How to follow up on a quote, with email templates";
const description =
  "When to follow up on a quote, what to write each time, and seven email templates for silence, price, bad timing and quotes that are months old.";
const published = "2026-12-26";

export const metadata: Metadata = {
  title: headline,
  description,
  openGraph: {
    type: "article",
    siteName: "RadarFlow",
    url: "./",
    publishedTime: published,
    modifiedTime: updated[path],
  },
};

const sections = [
  ["When to send each one", "timing"],
  ["Does following up work?", "evidence"],
  ["Seven emails you can copy", "templates"],
  ["What to leave out", "avoid"],
  ["How to work through old quotes", "old-quotes"],
  ["The rules in the US", "rules"],
  ["Common questions", "questions"],
] as const;

const timing = [
  ["About 2 days after", "Check it arrived, and ask if anything is unclear"],
  ["About 1 week after", "Add one useful thing they didn’t have before"],
  ["About 2 weeks after", "Ask for a yes, a no or a better date"],
  ["Months later", "Ask what they decided, and offer an updated quote"],
] as const;

const templates = [
  {
    id: "no-reply",
    title: "No reply after two days",
    subject: "Your IT support quote",
    body: [
      "Hi Dana,",
      "I sent the quote for IT support at your two offices on Tuesday. Did it arrive, and is anything in it unclear?",
      "If it’s easier, I can walk you through it in 10 minutes.",
      "Sam",
    ],
    why: "It asks one easy question and gives them a reason to answer.",
  },
  {
    id: "still-quiet",
    title: "Still quiet after a week",
    subject: "How the first month would work",
    body: [
      "Hi Dana,",
      "One thing I left out of the quote is how the first month works. We start with one office, set up every laptop there, and only then move to the second.",
      "Would you like me to split the quote that way?",
      "Sam",
    ],
    why: "It adds something new instead of “just checking in.”",
  },
  {
    id: "too-expensive",
    title: "They said it’s too expensive",
    subject: "A smaller first step",
    body: [
      "Hi Marcus,",
      "You said six case studies was more than you wanted to spend. We could write two first and leave the rest for later.",
      "Is that closer to what you had in mind?",
      "Priya",
    ],
    why: "It changes the size of the job, not just the price. A discount for nothing makes the first price look padded.",
  },
  {
    id: "bad-timing",
    title: "The timing was wrong",
    subject: "Are the two sales roles open again?",
    body: [
      "Hi Elena,",
      "In June you said hiring was on hold until the new budget. Have the two sales roles opened up again?",
      "If not, tell me which month to ask and I’ll leave you alone until then.",
      "Tom",
    ],
    why: "It uses the reason they gave you, and a “not yet” still gets you a date.",
  },
  {
    id: "chose-someone-else",
    title: "They chose someone else",
    subject: "A second quote before your renewal",
    body: [
      "Hi Robert,",
      "Last spring you went with another broker for the fleet policy. Your renewal is probably coming up, so would a second quote be useful to compare?",
      "If you’re happy where you are, just say so and I’ll close your file.",
      "Nina",
    ],
    why: "It arrives when the choice is open again, and it doesn’t criticize the one they made.",
  },
  {
    id: "months-old",
    title: "The quote is months old",
    subject: "Did you sort out IT support?",
    body: [
      "Hi Dana,",
      "In May you asked us to quote IT support for your two offices, and I never heard what you decided. Did you go another way, or is it still on your list?",
      "Our prices have changed since then, so I’d update the quote before you use it.",
      "Sam",
    ],
    why: "It’s honest about the gap. Only mention new prices if they really have changed.",
  },
  {
    id: "last-email",
    title: "The last email",
    subject: "Closing your quote",
    body: [
      "Hi Dana,",
      "I haven’t heard back, so I’ll close this quote on Friday. If you’d like to keep it open, reply with a better date and I’ll come back to you then.",
      "Thanks for thinking of us.",
      "Sam",
    ],
    why: "A clear end gives them a reason to answer now. If they don’t, close it as you said.",
  },
] as const;

const avoid = [
  [
    "“Just checking in”",
    "It gives them nothing to answer. Ask a real question instead.",
  ],
  ["Guilt", "“I’ve emailed you three times” makes a busy person avoid you."],
  [
    "Made-up deadlines",
    "If the price doesn’t really expire on Friday, don’t say it does.",
  ],
  [
    "A fake “Re:” in the subject",
    "It pretends you’re mid-conversation. US law also bans misleading subject lines.",
  ],
  ["Anyone who asked you to stop", "Take them off the list for good."],
] as const;

const pile = [
  "List every quote from the last two years that never got a yes or a no.",
  "Take out anyone who asked you to stop emailing, anyone you’re already talking to and any address that bounced.",
  "Next to each name, write what they asked for, when you last spoke and what happened.",
  "Sort them into four groups: silence, price, timing, and chose someone else. Each group gets its own email from the list above.",
  "Send a few each day, so you can answer every reply the same day.",
  "Record every answer, including the no’s. They tell you what to change in your next quote.",
] as const;

const questions: readonly Question[] = [
  [
    "How do you politely follow up on a quote?",
    "Mention what they asked for, ask one question and make it easy to say no. Two or three short sentences are enough.",
  ],
  [
    "How long should you wait to follow up on a quote?",
    "About two days for the first follow-up, unless they gave you a deadline. Then about a week, and about two weeks.",
  ],
  [
    "How many times should you follow up?",
    "Two or three times, then stop. Write again only when something changes, such as a new budget year or a contract renewal.",
  ],
  [
    "Is it too late to follow up on a quote from last year?",
    "No, but don’t pretend it was yesterday. Say when they asked, ask what they decided and offer to update the price.",
  ],
];

const longDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

function Source({ children, href }: { children: string; href: string }) {
  return (
    <a href={href} rel="noopener" target="_blank">
      {children}
    </a>
  );
}

export default function QuoteGuidePage() {
  return (
    <PageShell>
      <ArticleData
        description={description}
        headline={headline}
        path={path}
        published={published}
        updated={updated[path]}
      />
      <PageIntro
        light="How to follow up on a quote,"
        parent={["Guides", "/resources"]}
        strong="with email templates."
        title={["How to follow up on a quote", path]}
      >
        Write about two days after you send the quote, again after a week and
        once more after two weeks. Each time, ask one question that’s easy to
        answer, even with a no. If the quote is months old, send one email that
        asks what they decided.
      </PageIntro>
      <div className={`${landing.band} ${styles.flush}`}>
        <article className={`${landing.inner} ${styles.guide}`}>
          <p className={styles.byline}>
            By <Link href="/">RadarFlow</Link>, published{" "}
            <time dateTime={published}>{longDate(published)}</time>
          </p>
          <nav aria-label="On this page" className={styles.contents}>
            <ul>
              {sections.map(([title, id]) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <h2 id="timing">When to send each one</h2>
          <p>
            Three follow-ups cover most quotes. Go faster if the buyer gave you
            a deadline.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">What the email does</th>
              </tr>
            </thead>
            <tbody>
              {timing.map(([when, job]) => (
                <tr key={when}>
                  <th scope="row">{when}</th>
                  <td>{job}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Billbooks, which makes invoicing software, suggests{" "}
            <Source href="https://www.billbooks.com/blog/quote-follow-up-no-reply/">
              the same three-message spacing
            </Source>
            . We added the last row for quotes that nobody chased at the time.
          </p>

          <h2 id="evidence">Does following up work?</h2>
          <p>
            Silence is normal, and it isn’t a no. In{" "}
            <Source href="https://www.billbooks.com/blog/quote-study/">
              Billbooks’ study
            </Source>{" "}
            of quotes from small businesses, 45.5% of those at least six months
            old had never been answered: 398 of 875. The study can’t see answers
            given by phone, so the real share is probably lower.
          </p>
          <p>
            Second and third emails do earn replies. In{" "}
            <Source href="https://instantly.ai/cold-email-benchmark-report-2026">
              Instantly’s 2026 benchmark
            </Source>
            , 42% of all replies to cold email campaigns came from follow-ups,
            not from the first message. A quote isn’t a cold email, because the
            person asked for it, so a follow-up should be more welcome.
          </p>

          <h2 id="templates">Seven emails you can copy</h2>
          <p>
            The names and businesses are made up. Swap in what the buyer
            actually told you, and put your postal address and a way to opt out
            under each email.
          </p>
          <ol className={styles.templates}>
            {templates.map(({ id, title, subject, body, why }) => (
              <li id={id} key={id}>
                <h3>{title}</h3>
                <div className={styles.letter}>
                  <span>Subject</span>
                  <strong>{subject}</strong>
                  {body.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p>{why}</p>
              </li>
            ))}
          </ol>

          <h2 id="avoid">What to leave out</h2>
          <dl className={styles.facts}>
            {avoid.map(([thing, why]) => (
              <div key={thing}>
                <dt>{thing}</dt>
                <dd>{why}</dd>
              </div>
            ))}
          </dl>

          <h2 id="old-quotes">How to work through old quotes</h2>
          <p>
            Old quotes are the easiest place to start, because these people have
            already told you what they need.
          </p>
          <ol className={styles.numbered}>
            {pile.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <aside className={styles.aside}>
            <p>
              <strong>No time to do this?</strong> That’s our job. Old-lead
              recovery follows up with up to {pilot.leads} of your old leads
              over {pilot.days} days, for ${formatNumber(pilot.price)}.
            </p>
            <Link className={landing.textLink} href="/old-lead-recovery">
              See old-lead recovery
            </Link>
          </aside>

          <h2 id="rules">The rules in the US</h2>
          <p>
            The CAN-SPAM Act covers commercial email between businesses too. The{" "}
            <Source href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">
              Federal Trade Commission’s guide
            </Source>{" "}
            says to use an honest sender name and subject line, include your
            postal address, give people a way to opt out and stop within 10
            business days when they do. Each email that breaks the rules can
            cost up to $53,088. Some other countries are stricter. This is
            general information, not legal advice.
          </p>

          <h2 id="questions">Common questions</h2>
          <Questions items={questions} />

          <h2 id="sources">Sources</h2>
          <ul className={styles.sourceList}>
            <li>
              <Source href="https://www.billbooks.com/blog/quote-study/">
                Billbooks, “Quote study”
              </Source>
              : 1,125 quotes from 43 small businesses, September 2026
            </li>
            <li>
              <Source href="https://www.billbooks.com/blog/quote-follow-up-no-reply/">
                Billbooks, on quotes that get no reply
              </Source>
              , September 2026
            </li>
            <li>
              <Source href="https://instantly.ai/cold-email-benchmark-report-2026">
                Instantly, “Cold Email Benchmark Report 2026”
              </Source>
              : email sent through its software in 2025
            </li>
            <li>
              <Source href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">
                Federal Trade Commission, CAN-SPAM Act compliance guide
              </Source>
            </li>
          </ul>
        </article>
      </div>
    </PageShell>
  );
}
