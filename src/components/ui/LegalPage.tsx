import { JsonLd } from "@/components/ui/JsonLd";
import { webPageSchema } from "@/lib/seo";
import type { ReactNode } from "react";
import { Band } from "@/components/ui/Band";
import Link from "next/link";
import { PageHero } from "./PageHero";
import { PhoneCTA } from "./PhoneCTA";
import { container } from "./styles";
import { businessConfig, getEmailHref } from "@/config/business";
import { legalConfig } from "@/config/legal";

export type LegalSection = { title: string; body: ReactNode[] };

export function LegalPage({ title, intro, path, sections, callout }: { title: string; intro: string; path: string; sections: LegalSection[]; callout?: string }) {
  const emailHref = getEmailHref();
  return (
    <>
      <PageHero icon="ShieldCheck" title={title} intro={intro} trail={[{ name: title, href: path }]} />
      <Band tone="butter"><div className={`${container} py-12`}>
        <p className="text-sm text-muted">Effective date: {legalConfig.effectiveDate} · Last updated: {legalConfig.lastUpdated}</p>
        {callout && <p className="mt-6 max-w-3xl rounded-2xl border border-accent2 bg-card p-5 text-lg font-medium text-fg">{callout}</p>}
        <div className="mt-10 grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="Contents" className="hidden lg:block">
            <ol className="sticky top-24 space-y-2 text-sm">
              {sections.map((s, i) => (<li key={s.title}><a className="text-fg2 hover:text-fg" href={`#s${i + 1}`}>{i + 1}. {s.title}</a></li>))}
            </ol>
          </nav>
          <div className="max-w-3xl space-y-10 [overflow-wrap:anywhere] rounded-3xl border border-line bg-white p-6 sm:p-10">
            {sections.map((s, i) => (
              <section key={s.title} id={`s${i + 1}`} className="scroll-mt-24">
                <h2 className="text-xl font-semibold text-fg">{i + 1}. {s.title}</h2>
                <div className="mt-3 space-y-3 text-fg2">{s.body.map((b, j) => (typeof b === "string" ? <p key={j}>{b}</p> : <div key={j}>{b}</div>))}</div>
              </section>
            ))}
            <p className="border-t border-line pt-6 text-sm text-fg2">
              Questions about this page? Email {emailHref ? <a className="underline underline-offset-4" href={emailHref}>{businessConfig.email}</a> : businessConfig.email}, call <PhoneCTA className="!min-h-0 text-sm text-fg2" />, or visit our <Link className="underline underline-offset-4" href="/contact">Contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </Band>
        <JsonLd data={webPageSchema({ name: title, description: intro, path })} />
    </>
  );
}

export const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1.5 pl-5 marker:text-accent2">{items.map((i) => (<li key={i}>{i}</li>))}</ul>
);
