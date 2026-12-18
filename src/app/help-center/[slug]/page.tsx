import type { Metadata } from "next";
import { Band } from "@/components/ui/Band";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/sections/ContactBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/styles";
import { businessConfig } from "@/config/business";
import { articleBySlug, categoryIdFor, helpArticles } from "@/lib/help-articles";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return helpArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return buildMetadata({ title: `${a.title} | Shopping Helpdesk`, description: `${a.summary} General, independent guidance from the Shopping Helpdesk Help Center.`, path: `/help-center/${a.slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const related = helpArticles.filter((r) => r.category === a.category && r.slug !== a.slug);
  return (
    <>
      <PageHero icon="ClipboardList"
        title={a.title}
        intro={a.summary}
        eyebrowText={a.category}
        trail={[{ name: "Help Center", href: "/help-center" }, { name: a.title, href: `/help-center/${a.slug}` }]}
      />
      <Band tone="butter"><article className={`${container} grid gap-12 py-12 lg:grid-cols-[1fr_16rem]`}>
        <div className="max-w-2xl space-y-5 rounded-3xl border border-line bg-white p-6 text-lg text-fg2 sm:p-8">
          {a.body.map((p) => (<p key={p}>{p}</p>))}
          <p className="pt-4 text-base">
            <Link href={`/help-center#${categoryIdFor(a.category)}`} className="text-fg underline underline-offset-4">← Back to {a.category}</Link>
          </p>
        </div>
        {related.length > 0 && (
          <aside aria-labelledby="rel-h">
            <h2 id="rel-h" className="text-sm font-semibold uppercase tracking-wider text-accent2">Related articles</h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (<li key={r.slug}><Link className="text-fg2 hover:text-fg hover:underline underline-offset-4" href={`/help-center/${r.slug}`}>{r.title}</Link></li>))}
            </ul>
          </aside>
        )}
      </article>
      </Band>
      <ContactBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, mainEntityOfPage: `${businessConfig.domain}/help-center/${a.slug}`, publisher: { "@type": "Organization", name: businessConfig.name } }} />
    </>
  );
}
