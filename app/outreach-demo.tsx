"use client";

import { Building2, Clock3, MessagesSquare, Search, Send } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./outreach-demo.module.css";
import employee from "./radarflow-employee.webp";

const steps = [
  {
    id: "business",
    label: "Learn your business",
    icon: Building2,
    color: "#275df5",
    title: "Worried your emails will sound generic?",
    detail:
      "Before we write a single email, we learn what you sell, who you serve, and how you talk to customers.",
    seconds: 5,
  },
  {
    id: "buyer",
    label: "Find the buyer",
    icon: Search,
    color: "#7c3aed",
    title: "Not sure who makes the decision?",
    detail:
      "Radarflow finds companies that fit your criteria and identifies who can approve the purchase.",
    seconds: 5,
  },
  {
    id: "email",
    label: "Send email",
    icon: Send,
    color: "#087f66",
    title: "Still writing every email by hand?",
    detail:
      "Radarflow writes and sends an introduction tailored to each buyer’s role and company.",
    seconds: 5.5,
  },
  {
    id: "follow-up",
    label: "Follow up",
    icon: Clock3,
    color: "#c45c09",
    title: "Losing track of follow-ups?",
    detail:
      "Radarflow sends follow-ups on schedule and stops as soon as someone replies or opts out.",
    seconds: 6.5,
  },
  {
    id: "replies",
    label: "Handle replies",
    icon: MessagesSquare,
    color: "#c13776",
    title: "Interested buyers buried in your inbox?",
    detail:
      "Radarflow answers routine questions using details you approve and flags replies that need your attention.",
    seconds: 5.5,
  },
] as const;

// Keep the original illustration coordinates so the monitor lines up with both clips.
function AgentScreen({ step }: { step: (typeof steps)[number]["id"] }) {
  return (
    <g className={styles.monitor} transform="matrix(1 -.34 .09 1 188 340)">
      <rect fill="#f4f8ff" height="66" rx="2" width="95" />
      <path d="M0 0H95V18H0Z" fill="#214fde" />
      {[7, 14, 21].map((x) => (
        <circle cx={x} cy="9" fill="#d8e6ff" key={x} r="2" />
      ))}
      <g transform="translate(77 1.5) scale(.375)">
        <path
          d="M37 20a17 17 0 1 1-17-17 M30.2 20A10.2 10.2 0 1 1 20 9.8 M20 20 32.4 7.6"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <circle cx="20" cy="20" fill="white" r="4" />
      </g>
      {step === "business" && (
        <>
          <rect fill="#dbeaff" height="36" rx="4" width="33" x="5" y="24" />
          <path d="M12 54V30h14v9h6v15Z" fill="#275df5" />
          <path d="M16 36h6m-6 6h6m-6 6h6" stroke="white" strokeWidth="3" />
          <g className={styles.compose} strokeWidth="5">
            <path d="M45 30h34" stroke="#2b4b89" />
            <path d="M45 42h44" stroke="#7595c9" />
            <path d="M45 54h30" stroke="#168674" />
          </g>
        </>
      )}
      {step === "buyer" && (
        <>
          <rect
            className={styles.scan}
            fill="#a2f2d3"
            height="13"
            width="54"
            x="4"
            y="35"
          />
          {[28, 42, 56].map((y) => (
            <g key={y}>
              <circle cx="12" cy={y} fill="#3365dc" r="4.5" />
              <path
                d={`M22 ${y}h${y === 42 ? 32 : 23}`}
                stroke="#6687b9"
                strokeWidth="4"
              />
            </g>
          ))}
          <g className={styles.search} stroke="#1741b8" strokeWidth="5">
            <circle cx="70" cy="38" fill="#dbeaff" r="11" />
            <path d="m78 46 10 10" strokeLinecap="round" />
          </g>
        </>
      )}
      {step === "email" && (
        <>
          <circle cx="11" cy="28" fill="#3365dc" r="5" />
          <path d="M21 28h26" stroke="#2b4b89" strokeWidth="5" />
          <g className={styles.compose} stroke="#7595c9" strokeWidth="4">
            <path d="M7 39h48" />
            <path d="M7 48h43" />
            <path d="M7 57h27" />
          </g>
          <g className={styles.send}>
            <rect fill="#275df5" height="22" rx="4" width="30" x="60" y="34" />
            <path d="m62 37 13 10 13-10" stroke="white" strokeWidth="3.5" />
          </g>
        </>
      )}
      {step === "follow-up" && (
        <>
          <rect fill="#275df5" height="35" rx="4" width="40" x="7" y="25" />
          <path d="M10 35h34v22H10z" fill="white" />
          <path d="M17 22v8m20-8v8" stroke="#143780" strokeWidth="4" />
          <path d="m17 45 7 7 13-13" stroke="#00a477" strokeWidth="5" />
          <circle
            cx="71"
            cy="42"
            fill="#d4e5ff"
            r="15"
            stroke="#275df5"
            strokeWidth="4"
          />
          <path d="M71 31v12l8 4" stroke="#143780" strokeWidth="4" />
        </>
      )}
      {step === "replies" && (
        <>
          <rect fill="#a9e9da" height="10" rx="3" width="46" x="44" y="21" />
          <path d="M50 26h31" stroke="#168674" strokeWidth="3" />
          <g className={styles.incoming}>
            <path d="M5 34h56v12H15L5 50Z" fill="#b6d1ff" />
            <path d="M12 40h38" stroke="#1643b4" strokeWidth="4" />
          </g>
          <g className={styles.answer}>
            <path d="M33 49h57v16l-10-4H33Z" fill="#008567" />
            <path d="M41 55h39" stroke="white" strokeWidth="4" />
          </g>
        </>
      )}
    </g>
  );
}

function OfficeMotion({
  coffee = false,
  playing,
  standby,
}: {
  coffee?: boolean;
  playing: boolean;
  standby: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const source = coffee ? "/radarflow-coffee" : "/radarflow-employee";

  useEffect(() => {
    const clip = video.current;
    if (!clip) {
      return;
    }
    // Both clips start at the same resting pose. Rewind only on a change
    // of action, not when the hero temporarily scrolls out of view.
    if (standby) {
      if (clip.currentTime > 0) {
        clip.currentTime = 0;
      }
      return;
    }
    if (!playing || clip.ended) {
      return;
    }
    clip.play().catch(() => {
      // The still and animated monitor also work when video playback is blocked.
    });
    return () => clip.pause();
  }, [playing, standby]);

  return (
    <video
      className={styles.clip}
      data-started={started && !standby}
      loop={!coffee}
      muted
      onEnded={() => setStarted(false)}
      onError={() => setStarted(false)}
      onPlaying={() => setStarted(true)}
      playsInline
      preload={coffee ? "auto" : "none"}
      ref={video}
    >
      <source src={`${source}.webm`} type="video/webm" />
      <source src={`${source}.mp4`} type="video/mp4" />
    </video>
  );
}

export function OutreachDemo() {
  const figure = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [step, setStep] = useState(0);
  const current = steps[step];
  const sipping = current.id === "follow-up";
  const playing = ready && visible && !reduced;

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setTimeout(() => {
      setStep((step + 1) % steps.length);
    }, current.seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, step, current.seconds]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    if (figure.current) {
      observer.observe(figure.current);
    }
    return () => {
      preference.removeEventListener("change", updatePreference);
      observer.disconnect();
    };
  }, []);

  return (
    <figure
      aria-label="How Radarflow manages your outreach"
      className={styles.demo}
      data-playing={playing}
      data-ready={ready}
      ref={figure}
    >
      <div className={styles.workspace}>
        <div className={styles.office}>
          <div className={styles.art}>
            <Image
              alt=""
              className={styles.still}
              onLoad={() => setReady(true)}
              preload
              src={employee}
              unoptimized
            />
            <OfficeMotion playing={playing} standby={sipping} />
            <svg
              aria-hidden="true"
              className={styles.display}
              fill="none"
              viewBox="0 120 640 720"
            >
              <AgentScreen step={current.id} />
            </svg>
            {/* Buffer while the email is being sent; play once during follow-up. */}
            {(current.id === "email" || sipping) && !reduced && (
              <OfficeMotion coffee playing={playing} standby={!sipping} />
            )}
          </div>
          <div className={styles.badge}>
            Find prospects. Start conversations. Grow your business.
          </div>
        </div>
      </div>
    </figure>
  );
}

export function OutreachSteps() {
  const [step, setStep] = useState(0);

  return (
    <figure className={styles.steps}>
      <Image
        alt=""
        className={styles.stepWash}
        height={640}
        src="/section-two/wash.svg"
        unoptimized
        width={1200}
      />
      <ol aria-label="Outreach services" className={styles.stepList}>
        {steps.map(({ id, label, icon: Icon, color }, index) => (
          <li key={id}>
            <button
              aria-controls="outreach-description"
              aria-pressed={step === index}
              className={styles.stepButton}
              onClick={() => setStep(index)}
              style={{ "--icon-color": color } as CSSProperties}
              type="button"
            >
              <span aria-hidden="true" className={styles.stepIcon}>
                <Icon strokeWidth={2.2} />
              </span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      <figcaption className={styles.stepDetail} id="outreach-description">
        <Image
          alt=""
          className={styles.stepScene}
          height={420}
          src="/section-two/scene.svg"
          unoptimized
          width={640}
        />
        <div aria-atomic="true" aria-live="polite" className={styles.captions}>
          {steps.map(({ title, detail }, index) => (
            <div aria-hidden={step !== index} key={title}>
              <p className={styles.title}>{title}</p>
              <p className={styles.detail}>{detail}</p>
            </div>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
