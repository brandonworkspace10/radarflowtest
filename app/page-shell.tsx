import Link from "next/link";
import type { ReactNode } from "react";
import { Closing, HomeFooter } from "./home-sections";
import landing from "./landing.module.css";
import styles from "./page.module.css";
import parts from "./pages.module.css";
import { RequestButton } from "./request-button";
import { SiteHeader } from "./site-header";
import { BreadcrumbData } from "./structured-data";

/** Header, closing invitation and footer shared by every page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page} id="top">
      <SiteHeader
        demoAction={<RequestButton look="menu" place="Top of page" />}
      />
      <main>
        {children}
        <Closing />
      </main>
      <HomeFooter />
    </div>
  );
}

export type Crumb = readonly [label: string, href: string];

export function PageIntro({
  action,
  children,
  light,
  parent,
  strong,
  title,
}: {
  /** What a ready buyer can do before reading on. */
  action?: ReactNode;
  children: ReactNode;
  light: string;
  /** The menu page this page sits under. */
  parent?: Crumb;
  strong: string;
  /** This page’s own name in the trail, with its address. */
  title?: Crumb;
}) {
  return (
    <section className={`${landing.band} ${parts.intro}`}>
      <div className={landing.inner}>
        {parent && title && (
          <>
            <nav aria-label="Breadcrumb" className={parts.trail}>
              <ol>
                <li>
                  <Link href={parent[1]}>{parent[0]}</Link>
                </li>
                <li aria-current="page">{title[0]}</li>
              </ol>
            </nav>
            <BreadcrumbData trail={[["Home", "/"], parent, title]} />
          </>
        )}
        <h1 className={landing.title}>
          <span>{light}</span> {strong}
        </h1>
        <p className={landing.lead}>{children}</p>
        {action && <div className={parts.introAction}>{action}</div>}
      </div>
    </section>
  );
}
