import type { Metadata } from "next";
import Link from "next/link";
import landing from "./landing.module.css";
import { PageIntro, PageShell } from "./page-shell";
import { pages } from "./site-data";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. Use the links to find what you need.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageShell>
      <PageIntro light="We can’t find" strong="that page.">
        The address may be mistyped, or the page may have moved. Try one of
        these instead:
      </PageIntro>
      <section className={landing.band} style={{ paddingTop: 0 }}>
        <ul className={landing.inner}>
          {[["Home", "/"] as const, ...pages].map(([label, href]) => (
            <li key={href}>
              <Link className={landing.textLink} href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
