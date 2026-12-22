import { ArrowRight, ArrowUp, History, LocateFixed } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import styles from "./home-sections.module.css";
import radar from "./icon.svg";
import { IndustryWalkthrough } from "./industry-walkthrough";
import { OutreachSteps } from "./outreach-demo";
import { PricingBoard } from "./pricing-board";
import { leadSources, stopRules } from "./site-data";

const sources = [
  {
    name: "Revive existing leads",
    artwork: "contacts",
    icon: History,
    text: "Bring past inquiries and quotes that went quiet. We use the original conversation to write a relevant follow-up.",
    link: "See the free trial",
    href: "/#trial",
  },
  {
    name: "Find new buyers",
    artwork: "buyers",
    icon: LocateFixed,
    text: "Tell us which companies you want to reach. We identify who makes the buying decision and write to that person.",
    link: "See a sample campaign",
    href: "#how-it-works",
  },
];

export function ServiceStory() {
  return (
    <>
      <section
        aria-label="Outreach services"
        className={`${styles.wrap} ${styles.service}`}
        id="services"
      >
        <OutreachSteps />
      </section>
      <section
        aria-labelledby="sources-title"
        className={styles.wash}
        id="service"
      >
        <div className={styles.wrap}>
          <div className={styles.center}>
            <p className={styles.kicker}>Service</p>
            <h2 className={styles.title} id="sources-title">
              Start with your list or <em>build a new one.</em>
            </h2>
            <p className={styles.intro}>
              The free trial uses your existing leads. Paid campaigns can use
              either source or both.
            </p>
          </div>
          <div className={styles.pair}>
            {sources.map(({ name, artwork, icon: Icon, text, link, href }) => (
              <a
                aria-labelledby={`${artwork}-title ${artwork}-link`}
                className={styles.source}
                href={href}
                key={name}
              >
                <div aria-hidden="true" className={styles.showcase}>
                  <div className={styles.orbit} />
                  <Image
                    alt=""
                    height={800}
                    src={`/radarflow-${artwork}.webp`}
                    unoptimized
                    width={1000}
                  />
                  <span>
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                </div>
                <div className={styles.sourceCopy}>
                  <h3 id={`${artwork}-title`}>{name}</h3>
                  <p>{text}</p>
                  <span className={styles.link} id={`${artwork}-link`}>
                    {link} <ArrowRight aria-hidden size={18} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section
        aria-labelledby="example-title"
        className={styles.wrap}
        id="how-it-works"
      >
        <div className={styles.center}>
          <p className={styles.kicker}>How it works</p>
          <h2 className={styles.title} id="example-title">
            Who would we email <em>for you?</em>
          </h2>
          <p className={styles.intro}>
            Pick your industry to see the buyer we’d look for and the emails
            we’d send.
          </p>
        </div>
        <IndustryWalkthrough />
      </section>
      <section
        aria-labelledby="outreach-title"
        className={styles.wash}
        id="email-outreach"
      >
        <div className={styles.wrap}>
          <div className={styles.center}>
            <p className={styles.kicker}>Email outreach</p>
            <h2 className={styles.title} id="outreach-title">
              We write, send, <em>and follow up.</em>
            </h2>
            <p className={styles.intro}>
              Each email is written for the buyer’s role and company. Follow-ups
              stop when someone replies or opts out.
            </p>
          </div>
          <div className={styles.infoGrid}>
            <article>
              <h3>Send the first email</h3>
              <p>
                We write and send a personal message to reconnect with an
                existing lead or introduce your offer to a new buyer.
              </p>
            </article>
            <article>
              <h3>Follow up on schedule</h3>
              <p>{stopRules}</p>
            </article>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="reply-title"
        className={styles.wrap}
        id="reply-handling"
      >
        <div className={styles.center}>
          <p className={styles.kicker}>Reply handling</p>
          <h2 className={styles.title} id="reply-title">
            Routine replies get answered. <em>The rest come to you.</em>
          </h2>
          <p className={styles.intro}>
            We answer routine questions using information you’ve approved and
            flag anything else for your team.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="solutions-title"
        className={styles.wash}
        id="solutions"
      >
        <div className={styles.wrap}>
          <div className={styles.center}>
            <p className={styles.kicker}>Solutions</p>
            <h2 className={styles.title} id="solutions-title">
              Who this is for, <em>and the work it covers.</em>
            </h2>
            <p className={styles.intro}>
              Radarflow is for B2B teams that need outreach handled, whether
              they are reconnecting with past inquiries or reaching new buyers.
            </p>
          </div>
          <div className={styles.infoGrid}>
            <article>
              <h3>Who we build this for</h3>
              <p>
                Companies that sell to other businesses and do not have time to
                write every email, chase every follow-up, and sort every reply.
              </p>
            </article>
            <article>
              <h3>Use cases</h3>
              <p>
                Revive quiet quotes and past inquiries, or introduce an offer to
                a new buyer. Sample campaigns cover commercial cleaning, IT
                services, staffing, marketing agencies, and manufacturing.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="why-title"
        className={styles.wrap}
        id="why-radarflow"
      >
        <div className={styles.center}>
          <p className={styles.kicker}>Why Radarflow</p>
          <h2 className={styles.title} id="why-title">
            An outreach employee, <em>not another tool to run.</em>
          </h2>
          <p className={styles.intro}>
            You set the direction. Radarflow learns the business, finds the
            buyer, sends the email, follows up, and handles routine replies.
          </p>
        </div>
        <div className={styles.infoGrid}>
          <article>
            <h3>Managed from the start</h3>
            <p>{leadSources}</p>
          </article>
          <article>
            <h3>You stay in control</h3>
            <p>
              We use the details you approve. Questions that need your judgment
              are flagged for you. Replies and bookings are not guaranteed.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

const monthlyPlans = [
  {
    name: "Starter",
    price: 299,
    sends: 1000,
    description:
      "Try it with your own list. Get 70 free email credits, up to 10 sends a day.",
  },
  {
    name: "Growth",
    price: 699,
    sends: 2500,
    description:
      "Keep following up with past inquiries while reaching new buyers.",
  },
  {
    name: "Pro",
    price: 1499,
    sends: 5000,
    description: "Reach more companies or expand into new markets.",
  },
] as const;

const formatNumber = new Intl.NumberFormat("en-US");

export const pricingAnswer = `${monthlyPlans
  .map(
    ({ name, price, sends }) =>
      `${name} is $${formatNumber.format(price)}/month for up to ${formatNumber.format(sends)} emails`
  )
  .join(
    ". "
  )}. Follow-ups count toward those limits. Enterprise pricing is based on your monthly volume.`;

function TrialLink() {
  return (
    <a className={styles.trialLink} href="/#trial">
      Request a free trial <ArrowRight aria-hidden size={18} />
    </a>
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
      className={styles.wash}
      id="pricing"
    >
      <div className={styles.wrap}>
        <div className={styles.center}>
          <p className={styles.kicker}>Pricing</p>
          <h2 className={styles.title} id="pricing-title">
            One service. <em>Four outreach plans.</em>
          </h2>
          <p className={styles.intro}>
            Choose a plan based on how many emails you want to send each month,
            including follow-ups.
          </p>
        </div>
        <PricingBoard demoAction={demoAction} quoteAction={quoteAction} />
      </div>
    </section>
  );
}

export function Offers({
  demoAction,
  faq,
}: {
  demoAction: ReactNode;
  faq: readonly (readonly [string, string])[];
}) {
  return (
    <>
      <section
        aria-labelledby="faq-title"
        className={`${styles.wrap} ${styles.faq}`}
        id="resources"
      >
        <div>
          <p className={styles.kicker}>Resources</p>
          <h2 className={styles.title} id="faq-title">
            Before you <em>get started.</em>
          </h2>
        </div>
        <Accordion>
          {faq.map(([question, answer]) => (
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
      </section>
      <section aria-labelledby="closing-title" className={styles.closing}>
        <div className={styles.wrap}>
          <div>
            <h2 className={styles.title} id="closing-title">
              Don’t Wait for Revenue, <em>Engineer It</em>
            </h2>
            <p className={styles.intro}>
              Try 7 days of outreach with your list, or book a demo to see how
              we’d find new buyers.
            </p>
            <div className={styles.actions}>
              <TrialLink />
              {demoAction}
            </div>
          </div>
          <div aria-hidden="true" className={styles.mailer}>
            <div className={styles.letter}>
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
        </div>
      </section>
    </>
  );
}

export function HomeFooter() {
  return (
    <footer className={`${styles.wrap} ${styles.footer}`}>
      <a className={styles.brand} href="/" translate="no">
        <Image alt="" height={28} src={radar} width={28} /> Radarflow
      </a>
      <nav aria-label="Footer">
        <a href="/#service">Service</a>
        <a href="/#how-it-works">How it works</a>
        <a href="/#solutions">Solutions</a>
        <a href="/#why-radarflow">Why Radarflow</a>
        <a href="/pricing">Pricing</a>
        <a href="/#resources">Resources</a>
      </nav>
      <a href="/">
        Back to top <ArrowUp aria-hidden size={16} />
      </a>
    </footer>
  );
}
