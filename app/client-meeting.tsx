"use client";

import {
  CalendarDays,
  MailCheck,
  MessageSquareReply,
  Send,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./home-sections.module.css";
import radar from "./icon.svg";

const activities = [
  { title: "Introduction sent", detail: "Director of operations", icon: Send },
  {
    title: "Follow-up scheduled",
    detail: "If there’s no reply",
    icon: CalendarDays,
  },
  { title: "Reply received", detail: "Follow-ups stopped", icon: MailCheck },
  {
    title: "Question flagged",
    detail: "Ready for your review",
    icon: MessageSquareReply,
  },
];

export function ClientMeeting() {
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [step, setStep] = useState(0);
  const activity = activities[step];
  const playing = visible && !reduced;

  useEffect(() => {
    const clip = video.current;
    if (!clip) {
      return;
    }
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(clip);
    return () => {
      preference.removeEventListener("change", updatePreference);
      observer.disconnect();
    };
  }, []);

  // Loop whenever the scene is on screen; rest while it isn't.
  useEffect(() => {
    const clip = video.current;
    if (!(playing && clip)) {
      return;
    }
    clip.play().catch(() => {
      // The poster shows the same scene when a browser blocks playback.
    });
    const cycle = window.setInterval(() => {
      setStep((current) => (current + 1) % activities.length);
    }, 3400);
    return () => {
      clip.pause();
      window.clearInterval(cycle);
    };
  }, [playing]);

  return (
    <figure
      aria-label="Example: RadarFlow’s team meets yours and handles your email"
      className={styles.scene}
    >
      <video
        aria-label="RadarFlow’s team meeting with a client"
        height={1208}
        loop
        muted
        playsInline
        poster="/radarflow-meeting-loop.webp"
        preload="metadata"
        ref={video}
        width={1200}
      >
        <source src="/radarflow-meeting-loop.webm" type="video/webm" />
        <source src="/radarflow-meeting-loop.mp4" type="video/mp4" />
      </video>
      <div className={styles.meetingLabel}>
        <CalendarDays aria-hidden size={17} />
        Our team and yours
      </div>
      <figcaption className={styles.notice}>
        <div className={styles.noticeHeader}>
          <Image alt="" height={17} src={radar} width={17} />{" "}
          <strong translate="no">RadarFlow</strong>
          <span>Example</span>
        </div>
        <div className={styles.activity} key={activity.title}>
          <activity.icon aria-hidden size={20} />
          <div>
            <strong>{activity.title}</strong>
            <span>{activity.detail}</span>
          </div>
        </div>
        <div aria-hidden="true" className={styles.progress}>
          {activities.map(({ title }, index) => (
            <i data-active={index === step} key={title} />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
