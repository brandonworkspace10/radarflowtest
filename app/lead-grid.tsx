"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./landing.module.css";

type Fill = "full" | "empty" | "filling";

// Matches the columns of .leads in landing.module.css.
const COLUMNS = 20;
// A row is this much taller than a column is wide, so the ripple stays round.
const ROW_STEP = 1.2;

/** How far a profile sits from the first one, and in which direction. */
function ripple(index: number) {
  const x = index % COLUMNS;
  const y = Math.floor(index / COLUMNS) * ROW_STEP;
  const distance = Math.hypot(x, y);
  return {
    "--distance": distance.toFixed(2),
    "--x": (x / (distance || 1)).toFixed(2),
    "--y": (y / (distance || 1)).toFixed(2),
  } as CSSProperties;
}

/** One profile per past lead. They ripple out from the top left on scroll. */
export function LeadGrid({ count }: { count: number }) {
  const grid = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState<Fill>("full");

  useEffect(() => {
    const element = grid.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }
    // The server sends the full grid, so it still shows without JavaScript.
    setFill("empty");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFill("filling");
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className={styles.leads}
      data-fill={fill}
      ref={grid}
    >
      {Array.from({ length: count }, (_, index) => index).map((lead) => (
        <i key={lead} style={ripple(lead)} />
      ))}
    </div>
  );
}
