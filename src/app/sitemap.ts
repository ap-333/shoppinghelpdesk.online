import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";
import { helpArticles } from "@/lib/help-articles";

const BUILD_DATE = new Date();

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/help-center", priority: 0.9, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
  { path: "/advertiser-disclosure", priority: 0.3, changeFrequency: "yearly" },
  { path: "/do-not-sell", priority: 0.3, changeFrequency: "yearly" },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${businessConfig.domain}${p.path}`, lastModified: BUILD_DATE, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...helpArticles.map((a) => ({ url: `${businessConfig.domain}/help-center/${a.slug}`, lastModified: BUILD_DATE, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
