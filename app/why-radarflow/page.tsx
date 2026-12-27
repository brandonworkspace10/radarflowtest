import type { Metadata } from "next";
import { WorkSplit } from "../home-sections";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Why Radarflow, not email software",
  description:
    "Compare Radarflow with doing outreach yourself or running email software, and see what we will and won’t do.",
};

const options = ["Doing it yourself", "Running email software", "Radarflow"];

const tasks = [
  ["Finding prospects and decision-makers", "You", "You, with its search tools", "Radarflow"],
  ["Writing the emails", "You", "You, with templates or AI help", "Radarflow"],
  ["Setting up the campaign", "You", "You", "Radarflow"],
  ["Sending follow-ups", "You, if you remember", "The software", "Radarflow"],
  ["Answering routine replies", "You", "Usually you", "Radarflow"],
  ["Making the judgment calls", "You", "You", "You"],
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
    text: "Each buyer decides whether to reply. That’s why you start with a 30-day pilot that ends on its own.",
  },
] as const;

export default function WhyPage() {
  return (
    <PageShell>
      <PageIntro light="Another tool is more work." strong="This is less.">
        Email software still needs someone to run it. Radarflow does the
        running, and you step in when a decision is yours to make.
      </PageIntro>
      <section className={`${landing.band} ${styles.flush}`}>
        <div className={landing.inner}>
          <table className={styles.compare}>
            <caption>Who does each part of the work</caption>
            <thead>
              <tr>
                <td />
                {options.map((option) => (
                  <th key={option} scope="col">
                    {option}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks.map(([task, ...who]) => (
                <tr key={task}>
                  <th scope="row">{task}</th>
                  {who.map((answer, index) => (
                    <td data-label={options[index]} key={options[index]}>
                      {answer}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.note}>
            Email software varies. Some products automate more of this than
            others.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="split-title"
        className={`${landing.band} ${landing.pale}`}
      >
        <div className={landing.inner}>
          <h2 className={landing.title} id="split-title">
            <span>We do the busywork.</span> You make the decisions.
          </h2>
          <WorkSplit />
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
