import { company, definition, monthly, pilot, siteUrl } from "./site-data";

const organizationId = `${siteUrl}/#organization`;

/** Describes a page to search engines. Only repeat what visitors can see. */
function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: React would escape the quotes, and the data is ours.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replaceAll("<", "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}

export function OrganizationData() {
  const { legalName, address, email, profiles } = company;
  return (
    <StructuredData
      data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId,
            name: "RadarFlow",
            url: siteUrl,
            logo: `${siteUrl}/icon-512.png`,
            description: definition,
            legalName,
            address,
            email,
            sameAs: profiles,
          },
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            name: "RadarFlow",
            url: siteUrl,
            publisher: { "@id": organizationId },
          },
        ],
      }}
    />
  );
}

/** One of the two services, with its published price. */
export function ServiceData({
  description,
  id,
}: {
  description: string;
  id: "pilot" | "monthly";
}) {
  const plan = id === "monthly" ? monthly : pilot;
  const [name, path, serviceType] =
    id === "monthly"
      ? ["Monthly service", "/service", "Cold email and lead follow-up"]
      : [
          "Old-lead recovery",
          "/old-lead-recovery",
          "Lead and quote follow-up by email",
        ];
  return (
    <StructuredData
      data={{
        "@type": "Service",
        name,
        serviceType,
        description,
        url: `${siteUrl}${path}`,
        provider: { "@id": organizationId },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Companies that sell to other businesses",
        },
        offers: {
          "@type": "Offer",
          url: `${siteUrl}${path}`,
          priceCurrency: "USD",
          price: plan.price,
          priceSpecification:
            id === "monthly"
              ? {
                  "@type": "UnitPriceSpecification",
                  price: plan.price,
                  priceCurrency: "USD",
                  unitCode: "MON",
                }
              : undefined,
        },
      }}
    />
  );
}

export function BreadcrumbData({
  trail,
}: {
  trail: readonly (readonly [label: string, href: string])[];
}) {
  return (
    <StructuredData
      data={{
        "@type": "BreadcrumbList",
        itemListElement: trail.map(([name, href], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: href === "/" ? siteUrl : `${siteUrl}${href}`,
        })),
      }}
    />
  );
}

export function ArticleData({
  description,
  headline,
  path,
  published,
  updated,
}: {
  description: string;
  headline: string;
  path: string;
  published: string;
  updated: string;
}) {
  return (
    <StructuredData
      data={{
        "@type": "Article",
        headline,
        description,
        datePublished: published,
        dateModified: updated,
        mainEntityOfPage: `${siteUrl}${path}`,
        image: `${siteUrl}${path}/opengraph-image.jpg`,
        author: {
          "@type": "Organization",
          "@id": organizationId,
          name: "RadarFlow",
          url: siteUrl,
        },
        publisher: { "@id": organizationId },
      }}
    />
  );
}
