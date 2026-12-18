import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({ trail }: { trail: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="inline-flex min-h-10 items-center text-fg2">{c.name}</span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-10 items-center hover:text-fg hover:underline underline-offset-4">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${businessConfig.domain}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </>
  );
}
