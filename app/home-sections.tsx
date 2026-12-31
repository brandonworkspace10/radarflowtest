import { ArrowUp } from "lucide-react";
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
import { HomeLink } from "./home-link";
import shared from "./home-sections.module.css";
import radar from "./icon.svg";
import { IndustryWalkthrough } from "./industry-walkthrough";
import styles from "./landing.module.css";
import parts from "./pages.module.css";
import { PricingBoard } from "./pricing-board";
import { RequestButton } from "./request-button";
import { RippleGrid } from "./ripple-grid";
import {
  company,
  custom,
  definition,
  emailsPerPerson,
  faq,
  formatNumber,
  growth,
  homeFaq,
  pages,
  peopleReached,
  plans,
  type Question,
  starter,
  subpages,
} from "./site-data";

const services = [
  {
    name: "New leads",
    artwork: "buyers",
    text: "Tell us who you want as customers. We find companies that may need you, write to the person who decides and keep following up, month after month.",
    rows: [
      ["You give us", "A description of your ideal customer"],
      [
        "You get",
        `${formatNumber(starter.emails)} to ${formatNumber(custom.emails)} emails a month, routine replies answered`,
      ],
      ["Price", `Every plan, from $${formatNumber(starter.price)} a month`],
    ],
    link: "See what we do",
    href: "/service",
  },
  {
    name: "Your old leads",
    artwork: "contacts",
    text: `Old quotes, missed inquiries, people who said “maybe next quarter.” We pick up the original conversation and email each person up to ${emailsPerPerson} times.`,
    rows: [
      ["You give us", "Your old quotes and inquiries"],
      ["You get", "Follow-up as part of your monthly emails"],
      [
        "Price",
        `Growth and Custom, from $${formatNumber(growth.price)} a month`,
      ],
    ],
    link: "See old-lead recovery",
    href: "/old-lead-recovery",
  },
] as const;

const handledByRadarFlow = [
  "Finds new leads and the person who decides",
  "Follows up with your old leads on Growth and Custom",
  "Writes and sends the first email",
  "Manages the follow-ups, and stops when they reply",
  "Answers routine questions, and flags the rest for you",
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
            <span>We find them.</span> You close them.
          </h2>
          <p className={styles.lead}>
            We find the right people, email them, follow up, and send you the
            ones ready to talk.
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

/** The two kinds of leads side by side: new ones, then old ones. */
export function TwoServices() {
  return (
    <div className={styles.sources}>
      {services.map(({ name, artwork, text, rows, link, href }) => (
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
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Link className={styles.textLink} href={href}>
            {link}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ServicesSection({ more }: { more?: boolean }) {
  return (
    <section
      aria-labelledby="solutions-title"
      className={styles.band}
      id="solutions"
    >
      <div className={styles.inner}>
        <h2 className={styles.title} id="solutions-title">
          <span>We find new leads.</span> We can work your old ones too.
        </h2>
        <TwoServices />
        {more && <More href="/solutions">See examples by industry</More>}
      </div>
    </section>
  );
}

export function SampleCampaigns() {
  return (
    <section
      aria-labelledby="example-title"
      className={`${styles.band} ${styles.blue}`}
      id="how-it-works"
    >
      <div className={styles.inner}>
        <h2 className={styles.title} id="example-title">
          <span>See who we’d email</span> and what we’d send.
        </h2>
        <IndustryWalkthrough />
      </div>
    </section>
  );
}

function Columns({
  items,
}: {
  items: readonly { title: string; text: string }[];
}) {
  return (
    <div className={parts.promises}>
      {items.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

const callQuestions = [
  {
    title: "Who do you want as customers?",
    text: "The companies you want more of, so we write to the right people.",
  },
  {
    title: "How do you get customers now?",
    text: "What already works for you, so we build on it.",
  },
  {
    title: "How does a lead become a customer?",
    text: "Your steps from first reply to paying customer, so our follow-ups fit.",
  },
] as const;

export function LearnFirst() {
  return (
    <section
      aria-labelledby="learn-title"
      className={`${styles.band} ${styles.oak}`}
      id="learn"
    >
      <div className={styles.inner}>
        <h2 className={styles.title} id="learn-title">
          <span>First, we get on a call</span> and learn your business.
        </h2>
        <Columns items={callQuestions} />
        <div className={styles.more}>
          <RequestButton place="First call section" />
        </div>
      </div>
    </section>
  );
}

const replyOutcomes = [
  {
    title: "They ask a question",
    text: "We answer it with facts you’ve approved. If it needs your judgment, we flag it for you.",
  },
  {
    title: "They’re interested",
    text: "The automatic emails stop and the conversation comes to you.",
  },
  {
    title: "They opt out",
    text: "The emails stop, and this person is left out of future outreach.",
  },
] as const;

export function WhenTheyReply({ tone = styles.oak }: { tone?: string }) {
  return (
    <section
      aria-labelledby="replies-title"
      className={`${styles.band} ${tone}`}
      id="replies"
    >
      <div className={styles.inner}>
        <h2 className={styles.title} id="replies-title">
          <span>Someone writes back.</span> Here’s what happens.
        </h2>
        <Columns items={replyOutcomes} />
      </div>
    </section>
  );
}

export function WorkSplit() {
  return (
    <section
      aria-labelledby="why-title"
      className={`${styles.band} ${styles.pale}`}
      id="why-radarflow"
    >
      <div className={styles.inner}>
        <h2 className={styles.title} id="why-title">
          <span>We do the busywork.</span> You make the decisions.
        </h2>
        <div className={styles.split}>
          <div>
            <h3>
              <Image alt="" height={26} src={radar} width={26} /> RadarFlow
            </h3>
            <ul>
              {handledByRadarFlow.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <p className={styles.fromPrice}>
              <strong>
                All of this from ${formatNumber(starter.price)}/mo
              </strong>{" "}
              · Starts with a free 15-min call
            </p>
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
        <More href="/why-radarflow">
          Compare RadarFlow with a sales hire, software and agencies
        </More>
      </div>
    </section>
  );
}

export function More({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) {
  return (
    <p className={styles.more}>
      <Link className={styles.textLink} href={href}>
        {children}
      </Link>
    </p>
  );
}

/** The three plans and what they cost, one line each. */
export function PlanList() {
  return (
    <div className={styles.plans}>
      <h3>What it costs</h3>
      <ul>
        {plans.map(({ id, name, price, perDay, emails, summary }) => (
          <li key={id}>
            <strong>
              <Link href="/pricing">{name}</Link>
            </strong>
            <span className={styles.price}>
              ${formatNumber(price)}
              <small> a month</small>
            </span>
            <span>{summary}</span>
            <span>
              Up to {perDay} emails a workday, about {peopleReached(emails)}{" "}
              people a month
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.small}>
        The number of people assumes a first email and two follow-ups each.{" "}
        <Link href="/pricing">See what’s included</Link>
      </p>
    </div>
  );
}

export function OldLeadOffer() {
  return (
    <section
      aria-labelledby="pilot-title"
      className={`${styles.band} ${styles.oak}`}
      id="pilot"
    >
      <div className={styles.inner}>
        <div className={styles.trial}>
          <div>
            <h2 className={styles.title} id="pilot-title">
              <span>Got old quotes</span> that nobody chased?
            </h2>
            <p className={styles.lead}>
              Growth and Custom work those too. We write to each person up to{" "}
              {emailsPerPerson} times, pick up the original conversation and
              answer the routine replies. You see who’s still interested.
            </p>
            <RequestButton place="Old-lead recovery section" />
            <p className={styles.small}>
              Included from ${formatNumber(growth.price)} a month.{" "}
              <Link href="/old-lead-recovery">See how it works</Link>
            </p>
          </div>
          <RippleGrid
            className={styles.leads}
            columns={20}
            count={100}
            rowStep={1.2}
          />
        </div>
        <PlanList />
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section
      aria-labelledby="pricing-title"
      className={shared.wash}
      id="pricing"
    >
      <div className={shared.wrap}>
        <div className={shared.center}>
          <h1 className={styles.title} id="pricing-title">
            <span>Plans from ${formatNumber(starter.price)}</span> a month.
          </h1>
          <p className={shared.intro}>
            We do the work on every plan. Bigger plans add custom lead
            generation and send more emails.
          </p>
        </div>
        <PricingBoard
          demoAction={<RequestButton look="plan" place="Pricing table" />}
          quoteAction={
            <RequestButton look="quote" place="Enterprise">
              Request a quote
            </RequestButton>
          }
        />
      </div>
    </section>
  );
}

export function Questions({ items = faq }: { items?: readonly Question[] }) {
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

/** A two-column question section, with its title on the left. */
export function QuestionSection({
  id = "questions",
  items,
  light,
  more,
  strong,
  tone = "",
}: {
  id?: string;
  items?: readonly Question[];
  light: string;
  more?: ReactNode;
  strong: string;
  tone?: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={`${styles.band} ${tone}`}
      id={id}
    >
      <div className={`${styles.inner} ${styles.faq}`}>
        <div>
          <h2 className={styles.title} id={`${id}-title`}>
            <span>{light}</span> {strong}
          </h2>
          {more}
        </div>
        <Questions items={items} />
      </div>
    </section>
  );
}

export function HomeQuestions() {
  return (
    <QuestionSection
      id="resources"
      items={homeFaq}
      light="Before you"
      more={<More href="/resources">See all questions and guides</More>}
      strong="get started."
    />
  );
}

export function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      className={`${styles.band} ${styles.blue} ${styles.closing}`}
    >
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title} id="closing-title">
            <span>Let’s find</span> your next customers.
          </h2>
          <p className={styles.lead}>
            Plans start at ${formatNumber(starter.price)} a month. We find the
            leads, write the emails, follow up and answer the routine replies.
            You talk to the people who are interested.
          </p>
          <div className={styles.actions}>
            <RequestButton place="End of page" />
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
  const { legalName = "RadarFlow", address, email } = company;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <HomeLink className={styles.brand} translate="no">
            <Image alt="" height={28} src={radar} width={28} /> RadarFlow
          </HomeLink>
          <p>{definition}</p>
        </div>
        <nav aria-label="Footer">
          {[...pages, ...subpages].map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.legal}>
          <p>
            © {new Date().getFullYear()} {legalName}
            {address && `, ${address}`}
          </p>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          <a href="#top">
            Back to top <ArrowUp aria-hidden size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
