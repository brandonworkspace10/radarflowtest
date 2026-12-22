"use client";

import {
  CalendarDays,
  MailCheck,
  MessageSquareReply,
  Pause,
  Play,
  Send,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./home-sections.module.css";
import radar from "./icon.svg";

const activities = [
  { title: "Introduction sent", detail: "Facilities manager", icon: Send },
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
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const activity = activities[step];

  useEffect(() => {
    const clip = video.current;
    if (!clip) {
      return;
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setEnabled(!motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.intersectionRatio >= 0.15);
      },
      { threshold: 0.15 }
    );
    observer.observe(clip);
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const clip = video.current;
    if (!(visible && enabled && clip)) {
      return;
    }
    let active = true;
    clip.play().catch(() => {
      // Ignore a stale rejection after leaving the section or pausing.
      if (active) {
        setEnabled(false);
      }
    });
    return () => {
      active = false;
      clip.pause();
    };
  }, [visible, enabled]);

  useEffect(() => {
    if (!(playing && visible && enabled)) {
      return;
    }
    const cycle = window.setInterval(() => {
      setStep((current) => (current + 1) % activities.length);
    }, 3400);
    return () => window.clearInterval(cycle);
  }, [playing, visible, enabled]);

  return (
    <figure
      aria-label="Example: Radarflow handles email while you meet a client"
      className={styles.scene}
    >
      <video
        aria-label="Business owner meeting a client"
        loop
        muted
        onPause={() => setPlaying(false)}
        onPlaying={() => setPlaying(true)}
        playsInline
        poster="/radarflow-client-meeting-poster.jpg"
        preload="none"
        ref={video}
      >
        <source src="/radarflow-client-meeting.webm" type="video/webm" />
        <source src="/radarflow-client-meeting-opt.mp4" type="video/mp4" />
      </video>
      <div className={styles.meetingLabel}>
        <CalendarDays aria-hidden size={17} />
        Client meeting
      </div>
      <button
        aria-label={enabled ? "Pause meeting example" : "Play meeting example"}
        className={styles.playback}
        onClick={() => setEnabled(!enabled)}
        type="button"
      >
        {enabled ? (
          <Pause aria-hidden size={15} />
        ) : (
          <Play aria-hidden size={15} />
        )}
      </button>
      <figcaption className={styles.notice}>
        <div className={styles.noticeHeader}>
          <Image alt="" height={17} src={radar} width={17} />{" "}
          <strong translate="no">Radarflow</strong>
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
