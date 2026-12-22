import type { ReactNode } from "react";
import { Closing, HomeFooter } from "./home-sections";
import landing from "./landing.module.css";
import styles from "./page.module.css";
import parts from "./pages.module.css";
import { RequestButton } from "./request-button";
import { SiteHeader } from "./site-header";

/** Header, closing invitation and footer shared by every page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page} id="top">
      <SiteHeader demoAction={<RequestButton />} />
      <main>
        {children}
        <Closing demoAction={<RequestButton />} />
      </main>
      <HomeFooter />
    </div>
  );
}

export function PageIntro({
  children,
  light,
  strong,
}: {
  children: ReactNode;
  light: string;
  strong: string;
}) {
  return (
    <section className={`${landing.band} ${parts.intro}`}>
      <div className={landing.inner}>
        <h1 className={landing.title}>
          <span>{light}</span> {strong}
        </h1>
        <p className={landing.lead}>{children}</p>
      </div>
    </section>
  );
}
