import type { Metadata } from "next";
import { portfolio } from "@/data/portfolio";
import { isIndexable, metadataOrigin, siteUrl } from "./site";

export const title = `${portfolio.name} | ${portfolio.role}`;
export const description = `${portfolio.name} is an ${portfolio.introduction[0].toLowerCase()}${portfolio.introduction.slice(1)}`;
export const socialAlt = `${portfolio.name} — ${portfolio.role} portfolio`;

export function portfolioMetadata(): Metadata {
  const index = isIndexable();
  const url = index ? siteUrl() : undefined;
  return {
    title,
    description,
    metadataBase: metadataOrigin(),
    alternates: url ? { canonical: url } : undefined,
    robots: { index, follow: index },
    verification: index ? { google: process.env.GOOGLE_SITE_VERIFICATION ?? "rSnCxZdb7RS5eRWXC2eUwJJcrq6ojy7PlhWCcqUORew" } : undefined,
    openGraph: { type: "profile", title, description, firstName: portfolio.givenName, lastName: portfolio.familyName, locale: "en_IN", url, siteName: portfolio.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function structuredData() {
  const url = isIndexable() ? siteUrl()?.href : undefined;
  const personId = `${url ?? ""}#person`;
  const siteId = `${url ?? ""}#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": personId, name: portfolio.name, url,
        description, jobTitle: portfolio.experience.role,
        worksFor: { "@type": "Organization", name: portfolio.experience.organization },
        address: { "@type": "PostalAddress", addressLocality: portfolio.location.city, addressCountry: portfolio.location.countryCode },
        email: portfolio.contact.email,
        sameAs: [portfolio.contact.linkedIn, portfolio.contact.github],
        knowsAbout: portfolio.focusAreas,
      },
      { "@type": "ProfilePage", "@id": `${url ?? ""}#profile`, name: title, url, description, mainEntity: { "@id": personId }, isPartOf: { "@id": siteId } },
      { "@type": "WebSite", "@id": siteId, name: title, url, inLanguage: "en", publisher: { "@id": personId } },
    ],
  };
}
