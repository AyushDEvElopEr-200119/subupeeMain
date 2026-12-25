import { company, config, faqGroups, pricing, profiles, site } from "@/data/siteData";

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const org = `${config.siteUrl}/#organization`;

/** Company details, on every page. */
export function OrganizationLd() {
  return <Script data={{
    "@context": "https://schema.org", "@type": "Organization", "@id": org,
    name: site.legalName, url: config.siteUrl, logo: `${config.siteUrl}/icon.svg`, email: config.email, description: site.description,
    address: { "@type": "PostalAddress", streetAddress: company.area, addressLocality: company.city, addressRegion: company.region, addressCountry: company.countryCode },
    ...(profiles.length && { sameAs: profiles.map((p) => p.url) }),
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: config.email, areaServed: "Worldwide", availableLanguage: "English" },
  }} />;
}

/** The commerce engine and the FAQ, on the home page. */
export function HomeLd() {
  return <Script data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication", name: "Subupee Commerce Engine", applicationCategory: "BusinessApplication", operatingSystem: "Web, Android, iOS",
        description: "White-label B2C and B2B storefronts with supervision dashboards and native Android and iOS apps.", publisher: { "@id": org },
        offers: pricing.filter((p) => p.from !== null).map((p) => ({ "@type": "Offer", name: p.name, price: p.from!.USD, priceCurrency: "USD", url: `${config.siteUrl}/#pricing` })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  }} />;
}
