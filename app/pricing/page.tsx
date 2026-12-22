import type { Metadata } from "next";
import { HomeFooter, PricingSection } from "../home-sections";
import styles from "../page.module.css";
import { RequestButton } from "../request-button";
import { pricingAnswer, serviceMenu } from "../site-data";
import { SiteHeader } from "../site-header";

export const metadata: Metadata = {
  title: "Pricing — Radarflow",
  description: pricingAnswer,
};

export default function PricingPage() {
  return (
    <div className={styles.page} id="top">
      <SiteHeader demoAction={<RequestButton />} services={serviceMenu} />
      <main>
        <PricingSection
          demoAction={<RequestButton />}
          quoteAction={<RequestButton quote />}
        />
      </main>
      <HomeFooter />
    </div>
  );
}
