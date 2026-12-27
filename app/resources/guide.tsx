import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import landing from "../landing.module.css";
import { PageIntro, PageShell } from "../page-shell";
import styles from "../pages.module.css";
import { type Path, updated } from "../site-data";
import { ArticleData } from "../structured-data";

/** What each guide says about itself, on the page and to search engines. */
export interface GuideFacts {
  description: string;
  headline: string;
  path: Path;
  published: string;
}

export const guideMetadata = ({
  description,
  headline,
  path,
  published,
}: GuideFacts): Metadata => ({
  title: headline,
  description,
  openGraph: {
    type: "article",
    siteName: "RadarFlow",
    url: "./",
    publishedTime: published,
    modifiedTime: updated[path],
  },
});

const longDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

/** A link to where a fact comes from. */
export function Source({ children, href }: { children: string; href: string }) {
  return (
    <a href={href} rel="noopener" target="_blank">
      {children}
    </a>
  );
}

export function Guide({
  children,
  facts,
  intro,
  light,
  name,
  sections,
  strong,
}: {
  children: ReactNode;
  facts: GuideFacts;
  /** The answer in a few sentences, for people who read nothing else. */
  intro: ReactNode;
  light: string;
  /** The guide’s short name in the trail. */
  name: string;
  sections: readonly (readonly [title: string, id: string])[];
  strong: string;
}) {
  const { description, headline, path, published } = facts;
  return (
    <PageShell>
      <ArticleData
        description={description}
        headline={headline}
        path={path}
        published={published}
        updated={updated[path]}
      />
      <PageIntro
        light={light}
        parent={["Guides", "/resources"]}
        strong={strong}
        title={[name, path]}
      >
        {intro}
      </PageIntro>
      <div className={`${landing.band} ${styles.flush}`}>
        <article className={`${landing.inner} ${styles.guide}`}>
          <p className={styles.byline}>
            By <Link href="/">RadarFlow</Link>, published{" "}
            <time dateTime={published}>{longDate(published)}</time>
          </p>
          <nav aria-label="On this page" className={styles.contents}>
            <ul>
              {sections.map(([title, id]) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          {children}
        </article>
      </div>
    </PageShell>
  );
}
