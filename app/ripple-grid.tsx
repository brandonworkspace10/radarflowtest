"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./landing.module.css";

type Fill = "full" | "empty" | "filling";

/** How far an item sits from the first one, and in which direction. */
function ripple(index: number, columns: number, rowStep: number) {
  const x = index % columns;
  const y = Math.floor(index / columns) * rowStep;
  const distance = Math.hypot(x, y);
  return {
    "--distance": distance.toFixed(2),
    "--x": (x / (distance || 1)).toFixed(2),
    "--y": (y / (distance || 1)).toFixed(2),
  } as CSSProperties;
}

/** One item per person. They ripple out from the top left on scroll. */
export function RippleGrid({
  className = "",
  columns,
  count,
  replied = 0,
  rowStep = 1,
}: {
  className?: string;
  /** Must match the columns in the grid’s own styles. */
  columns: number;
  count: number;
  /** How many of the first people are marked as having replied. */
  replied?: number;
  /** How much taller a row is than a column is wide, so the ripple stays round. */
  rowStep?: number;
}) {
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
      className={`${styles.ripple} ${className}`}
      data-fill={fill}
      ref={grid}
    >
      {Array.from({ length: count }, (_, index) => index).map((person) => (
        <i
          data-replied={person < replied}
          key={person}
          style={ripple(person, columns, rowStep)}
        />
      ))}
    </div>
  );
}
