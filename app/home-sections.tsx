import { ArrowRight, ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ClientMeeting } from "./client-meeting";
import shared from "./home-sections.module.css";
import radar from "./icon.svg";
import { IndustryWalkthrough } from "./industry-walkthrough";
import styles from "./landing.module.css";
import { PricingBoard } from "./pricing-board";
import {
  faq,
  formatNumber,
  pages,
  peopleReached,
  plans,
  trial,
} from "./site-data";

const sources = [
  {
    name: "Leads that went quiet",
    artwork: "contacts",
    text: "Old quotes, past inquiries, people who said “maybe next quarter.” We pick up from the original conversation.",
    give: "Your list of past leads",
    when: "Free trial and every plan",
    link: "Start with the free trial",
    href: "/#free-trial",
  },
  {
    name: "Buyers you haven’t met",
    artwork: "buyers",
    text: "Tell us which companies you want. We work out who makes the buying decision and write to that person.",
    give: "A description of your ideal customer",
    when: "Growth and Pro",
    link: "See the plans",
    href: "/pricing",
  },
] as const;

const handledByRadarflow = [
  "Learns what you sell and who you serve",
  "Finds the companies and the right person",
  "Writes and sends the first email",
  "Follows up on schedule, and stops when they reply",
  "Answers routine questions",
  "Keeps past opt-outs off the list",
] as const;

const handledByYou = [
  "Approve the facts we can use",
  "Answer the questions we flag",
  "Take the meeting",
] as const;

export function Meeting() {
  return (
    <section
      aria-labelledby="service-title"
      className={`${styles.band} ${styles.meeting}`}
      id="service"
    >
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title} id="service-title">
            <span>You’re with a client.</span> The outreach still goes out.
          </h2>
          <p className={styles.lead}>
            Most outreach stops the week you get busy. Radarflow keeps writing
            to buyers, following up, and sorting replies while you do the work
            you’re paid for.
          </p>
          <Link className={styles.textLink} href="/how-it-works">
            See how it works
          </Link>
        </div>
        <div className={shared.wrapTokens}>
          <ClientMeeting />
        </div>
      </div>
    </section>
  );
}

export function LeadSources() {
  return (
    <div className={styles.sources}>
      {sources.map(({ name, artwork, text, give, when, link, href }) => (
        <article data-artwork={artwork} key={name}>
          <Image
            alt=""
            height={800}
            src={`/radarflow-${artwork}.webp`}
            unoptimized
            width={1000}
          />
          <h3>{name}</h3>
          <p>{text}</p>
          <dl>
            <div>
              <dt>You give us</dt>
              <dd>{give}</dd>
            </div>
            <div>
              <dt>Included in</dt>
              <dd>{when}</dd>
            </div>
          </dl>
          <Link className={styles.textLink} href={href}>
            {link}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function WorkSplit() {
  return (
    <div className={styles.split}>
      <div>
        <h3>
          <Image alt="" height={26} src={radar} width={26} /> Radarflow
        </h3>
        <ul>
          {handledByRadarflow.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </div>
      <div className={styles.you}>
        <h3>You</h3>
        <ul>
          {handledByYou.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ServiceStory() {
  return (
    <>
      <section
        aria-labelledby="example-title"
        className={`${styles.band} ${styles.blue}`}
        id="how-it-works"
      >
        <div className={styles.inner}>
          <h2 className={styles.title} id="example-title">
            <span>Pick your industry.</span> Read the emails we’d send.
          </h2>
          <IndustryWalkthrough />
        </div>
      </section>

      <section
        aria-labelledby="solutions-title"
        className={styles.band}
        id="solutions"
      >
        <div className={styles.inner}>
          <h2 className={styles.title} id="solutions-title">
            <span>Two places to find</span> your next customer.
          </h2>
          <LeadSources />
          <More href="/solutions">See examples by industry</More>
        </div>
      </section>

      <section
        aria-labelledby="why-title"
        className={`${styles.band} ${styles.pale}`}
        id="why-radarflow"
      >
        <div className={styles.inner}>
          <h2 className={styles.title} id="why-title">
            <span>We do the busywork.</span> You make the decisions.
          </h2>
          <WorkSplit />
          <More href="/why-radarflow">
            Compare Radarflow with doing it yourself
          </More>
        </div>
      </section>
    </>
  );
}

function More({ children, href }: { children: ReactNode; href: string }) {
  return (
    <p className={styles.more}>
      <Link className={styles.textLink} href={href}>
        {children}
      </Link>
    </p>
  );
}

export function TrialLink({ children }: { children: ReactNode }) {
  return (
    <Link className={styles.primary} href="/#trial">
      {children} <ArrowRight aria-hidden size={18} />
    </Link>
  );
}

function TrialOffer() {
  const leads = Array.from({ length: trial.leads }, (_, index) => index);
  return (
    <section
      aria-labelledby="free-trial-title"
      className={`${styles.band} ${styles.oak}`}
      id="free-trial"
    >
      <div className={styles.inner}>
        <div className={styles.trial}>
          <div>
            <h2 className={styles.title} id="free-trial-title">
              <span>Give us {trial.leads} old leads.</span> We’ll follow up
              for&nbsp;free.
            </h2>
            <p className={styles.lead}>
              Send the quotes and inquiries that went quiet. We write to each
              person up to {trial.emailsPerLead} times over {trial.days} days,
              and you see who’s still interested before you pay for anything.
            </p>
            <TrialLink>Request a free trial</TrialLink>
            <p className={styles.small}>
              No credit card. The {trial.days} days start when your campaign
              launches, not when you sign up.
            </p>
          </div>
          <div aria-hidden="true" className={styles.leads}>
            {leads.map((lead) => (
              <i key={lead} />
            ))}
          </div>
        </div>
        <div className={styles.plans}>
          <h3>Keep going from ${formatNumber(plans[0].price)} a month</h3>
          <ul>
            {plans.map(({ id, name, price, emails, summary }) => (
              <li key={id}>
                <strong>{name}</strong>
                <span className={styles.price}>
                  ${formatNumber(price)}
                  <small> a month</small>
                </span>
                <span>{summary}</span>
                <span>About {peopleReached(emails)} people a month</span>
              </li>
            ))}
          </ul>
          <p className={styles.small}>
            People reached assumes a first email and two follow-ups each.{" "}
            <Link href="/pricing">Compare plans</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function PricingSection({
  demoAction,
  quoteAction,
}: {
  demoAction: ReactNode;
  quoteAction: ReactNode;
}) {
  return (
    <section
      aria-labelledby="pricing-title"
      className={shared.wash}
      id="pricing"
    >
      <div className={shared.wrap}>
        <div className={shared.center}>
          <h1 className={styles.title} id="pricing-title">
            <span>One service.</span> Pick how much we send.
          </h1>
          <p className={shared.intro}>
            Every plan is fully managed. Start with the leads you already have,
            or choose Growth to reach new buyers too.
          </p>
        </div>
        <PricingBoard demoAction={demoAction} quoteAction={quoteAction} />
      </div>
    </section>
  );
}

export function Questions({
  items = faq,
}: {
  items?: readonly (readonly [string, string])[];
}) {
  return (
    <Accordion>
      {items.map(([question, answer]) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger className="cursor-pointer items-center gap-4 py-5 text-left font-semibold text-lg tracking-tight transition-none hover:no-underline">
            {question}
          </AccordionTrigger>
          <AccordionContent className="pr-5 pb-6 text-base leading-relaxed">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Offers() {
  return (
    <>
      <TrialOffer />
      <section
        aria-labelledby="faq-title"
        className={styles.band}
        id="resources"
      >
        <div className={`${styles.inner} ${styles.faq}`}>
          <div>
            <h2 className={styles.title} id="faq-title">
              <span>Before you</span> get started.
            </h2>
            <More href="/resources">See all questions and guides</More>
          </div>
          <Questions items={faq.slice(0, 5)} />
        </div>
      </section>
    </>
  );
}

export function Closing({ demoAction }: { demoAction: ReactNode }) {
  return (
    <section
      aria-labelledby="closing-title"
      className={`${styles.band} ${styles.blue} ${styles.closing}`}
    >
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title} id="closing-title">
            <span>Send us the leads</span> that went quiet.
          </h2>
          <p className={styles.lead}>
            We’ll follow up with {trial.leads} of them, free. Or book a demo to
            see how we’d find new buyers.
          </p>
          <div className={styles.actions}>
            <TrialLink>Request a free trial</TrialLink>
            {demoAction}
          </div>
        </div>
        <div aria-hidden="true" className={styles.letter}>
          {["sleeve", "stationery", "envelope"].map((layer) => (
            <Image
              alt=""
              height={720}
              key={layer}
              src={`/radarflow-${layer}.webp`}
              unoptimized
              width={900}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" translate="no">
          <Image alt="" height={28} src={radar} width={28} /> Radarflow
        </Link>
        <nav aria-label="Footer">
          {pages.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a href="#top">
          Back to top <ArrowUp aria-hidden size={16} />
        </a>
      </div>
    </footer>
  );
}
