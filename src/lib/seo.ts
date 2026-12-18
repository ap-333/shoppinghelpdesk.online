import type { Metadata } from "next";
import { businessConfig, getEmailHref, getPhoneHref } from "@/config/business";
import { legalConfig } from "@/config/legal";

const OG_ALT = "Shopping Helpdesk: independent online shopping assistance";
const ogImage = { url: "/og-image.png", width: 1200, height: 630, alt: OG_ALT };

export function buildMetadata(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${businessConfig.domain}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: opts.path === "/" ? "/" : opts.path, languages: { "en-US": url } },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: businessConfig.name, title: opts.title, description: opts.description, url, locale: "en_US", images: [ogImage] },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [{ url: "/og-image.png", alt: OG_ALT }] },
  };
}

const orgId = `${businessConfig.domain}/#organization`;

/** Organization + WebSite JSON-LD. Only verifiable facts: no ratings, reviews, hours or address. */
export function siteSchemas() {
  const phone = getPhoneHref() ? businessConfig.phone.replace(/[^\d+]/g, "") : undefined;
  const email = getEmailHref() ? businessConfig.email : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: businessConfig.name,
        legalName: legalConfig.legalEntityName,
        url: businessConfig.domain,
        logo: `${businessConfig.domain}/icon.svg`,
        description: "Independent consumer assistance service providing general guidance for online shopping questions. Not affiliated with any retailer or marketplace.",
        areaServed: { "@type": "Country", name: "United States" },
        ...(email ? { email } : {}),
        ...(phone || email
          ? { contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", areaServed: "US", availableLanguage: "English", ...(phone ? { telephone: phone } : {}), ...(email ? { email } : {}) }] }
          : {}),
      },
      { "@type": "WebSite", "@id": `${businessConfig.domain}/#website`, url: businessConfig.domain, name: businessConfig.name, inLanguage: "en-US", publisher: { "@id": orgId } },
    ],
  };
}

export function webPageSchema(opts: { type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage"; name: string; description: string; path: string }) {
  const url = `${businessConfig.domain}${opts.path === "/" ? "" : opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${businessConfig.domain}/#website` },
    publisher: { "@id": orgId },
  };
}
