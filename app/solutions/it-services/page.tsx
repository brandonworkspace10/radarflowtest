import type { Metadata } from "next";
import Link from "next/link";
import { examples } from "../../examples";
import { More, PlanList } from "../../home-sections";
import landing from "../../landing.module.css";
import { PageIntro, PageShell } from "../../page-shell";
import styles from "../../pages.module.css";
import { RequestButton } from "../../request-button";

const path = "/solutions/it-services";

export const metadata: Metadata = {
  title: "Lead generation for IT companies and MSPs",
  description:
    "Who to write to, what makes them look for IT support now, and two sample emails. For IT companies and MSPs that sell to other businesses.",
};

const buyers = [
  [
    "Law firm with several offices",
    "Director of operations",
    "New hires who can’t work on day one",
  ],
  [
    "Group of medical offices",
    "Practice manager",
    "Systems going down while patients wait",
  ],
  [
    "Regional accounting firm",
    "Office manager",
    "Anything that breaks in tax season",
  ],
  [
    "Private school",
    "Business manager",
    "Devices for staff and students on a fixed budget",
  ],
] as const;

const [{ oldLead, ...prospect }] = examples;

const samples = [
  { ...oldLead, kind: "An old lead", part: "Part of old-lead recovery" },
  { ...prospect, kind: "A new prospect", part: "Part of the monthly service" },
] as const;

const objections = [
  {
    says: "We already have an IT company.",
    answer:
      "“That’s fine. Would a second quote be useful to have before your contract renews?”",
    who: "RadarFlow",
  },
  {
    says: "Do you support Macs as well as PCs?",
    answer: `“${prospect.answer}”`,
    who: "RadarFlow",
  },
  {
    says: "How much do you charge per user?",
    answer:
      "We answer if you’ve approved a price range to share. If not, we flag it for you.",
    who: "Depends",
  },
  {
    says: "Can you match our current contract?",
    answer: "Flagged for you. That’s your decision, so we don’t guess.",
    who: "You",
  },
] as const;

export default function ItServicesPage() {
  return (
    <PageShell>
      <PageIntro
        action={
          <>
            <RequestButton place="IT services intro" />
            <Link className={landing.textLink} href="#samples">
              Read two sample emails
            </Link>
          </>
        }
        light="Lead generation by email"
        parent={["Industries", "/solutions"]}
        strong="for IT companies and MSPs."
        title={["IT services", path]}
      >
        We email the businesses you want to support, follow up when they don’t
        answer and pass interested people to you. Start with the IT quotes that
        went quiet, then add new prospects.
      </PageIntro>

      <section
        aria-labelledby="buyers-title"
        className={`${landing.band} ${styles.flush}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="buyers-title">
            <span>Who we’d write to,</span> and what they worry about.
          </h2>
          <table className={styles.simpleTable}>
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Person</th>
                <th scope="col">What’s on their mind</th>
              </tr>
            </thead>
            <tbody>
              {buyers.map(([company, person, worry]) => (
                <tr key={company}>
                  <th scope="row">{company}</th>
                  <td data-label="Person">{person}</td>
                  <td data-label="What’s on their mind">{worry}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.note}>
            These are examples. You tell us which companies you want.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="reasons-title"
        className={`${landing.band} ${landing.oak}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="reasons-title">
            <span>What makes them</span> look for IT help now.
          </h2>
          <div className={`${styles.promises} ${styles.four}`}>
            <div>
              <h3>They’re hiring</h3>
              <p>
                Five job posts mean five laptops, five logins and a first day
                that somebody has to get right.
              </p>
            </div>
            <div>
              <h3>They’re opening an office</h3>
              <p>
                A second address needs internet, printers and shared files
                before anyone moves in.
              </p>
            </div>
            <div>
              <h3>They still run Windows&nbsp;10</h3>
              <p>
                Support ended on October 14, 2025. Microsoft charges businesses{" "}
                <a
                  href="https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates"
                  rel="noopener"
                  target="_blank"
                >
                  $61 per device for the first year of security updates
                </a>
                , and the price doubles each year for up to three years.
              </p>
            </div>
            <div>
              <h3>Their contract is ending</h3>
              <p>
                A renewal date is the natural time to compare a second quote. If
                you quoted them last year, you may already know when it is.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="samples-title"
        className={landing.band}
        id="samples"
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="samples-title">
            <span>What we’d send</span> for an IT company.
          </h2>
          <div className={styles.samples}>
            {samples.map(
              ({ kind, part, company, buyer, subject, first, followUp }) => (
                <article key={kind}>
                  <h3>{kind}</h3>
                  <p>
                    {buyer} at {company.startsWith("Accounting") ? "an" : "a"}{" "}
                    {company.charAt(0).toLowerCase()}
                    {company.slice(1)}. {part}.
                  </p>
                  <div className={styles.letter}>
                    <span>First email</span>
                    <strong>{subject}</strong>
                    <p>{first}</p>
                  </div>
                  <div className={styles.letter}>
                    <span>Follow-up, if they don’t answer</span>
                    <p>{followUp}</p>
                  </div>
                </article>
              )
            )}
          </div>
          <p className={styles.note}>
            Samples, not real customers. Yours are written from what we learn
            about your business.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="objections-title"
        className={`${landing.band} ${landing.pale}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="objections-title">
            <span>What they’ll say back,</span> and who answers.
          </h2>
          <ul className={styles.objections}>
            {objections.map(({ says, answer, who }) => (
              <li data-who={who} key={says}>
                <h3>“{says}”</h3>
                <p>{answer}</p>
                <span className={styles.who}>
                  {who === "Depends" ? "RadarFlow or you" : who}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="start-title"
        className={`${landing.band} ${landing.oak}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="start-title">
            <span>Start with</span> the quotes you’ve already sent.
          </h2>
          <p className={landing.lead}>
            You spent time on every one of those quotes. We ask each person what
            they decided, and you see who’s still interested before you pay for
            new prospects.
          </p>
          <PlanList />
          <More href="/old-lead-recovery">See old-lead recovery</More>
        </div>
      </section>
    </PageShell>
  );
}
