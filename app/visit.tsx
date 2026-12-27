"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef } from "react";

const storageKey = "radarflow_came_from";
const campaignFields = ["utm_source", "utm_medium", "utm_campaign"] as const;

function describeArrival() {
  const query = new URLSearchParams(window.location.search);
  const campaign = campaignFields
    .map((field) => query.get(field))
    .filter(Boolean)
    .join(" / ");
  if (campaign) {
    return campaign;
  }
  const referrer = document.referrer && new URL(document.referrer).hostname;
  return referrer && referrer !== window.location.hostname
    ? referrer
    : "Typed the address, or the source wasn’t shared";
}

/** How someone reached the site, remembered for the rest of the visit. */
function cameFrom() {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      return saved;
    }
    const source = describeArrival();
    sessionStorage.setItem(storageKey, source);
    return source;
  } catch {
    // Private browsing can block storage. The lead still goes through.
    return "";
  }
}

/** Notes the source on the first page, before the visitor moves on. */
export function VisitSource() {
  useEffect(() => {
    cameFrom();
  }, []);
  return null;
}

/** Hidden answers that tell the team where a request came from. */
export function VisitFields() {
  const page = useRef<HTMLInputElement>(null);
  const source = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (page.current && source.current) {
      page.current.value = window.location.pathname;
      source.current.value = cameFrom();
    }
  }, []);

  return (
    <>
      <input name="page" ref={page} type="hidden" />
      <input name="cameFrom" ref={source} type="hidden" />
    </>
  );
}

type Step = "Booking window opened" | "Booking form started" | "Request sent";

/** Counts a step toward a call, with the page and the button or form used. */
export function countStep(step: Step, detail: string) {
  track(step, { page: window.location.pathname, detail });
}
