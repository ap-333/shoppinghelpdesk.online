"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { IconTile } from "@/components/helpdesk/Icon";
import { card } from "@/components/ui/styles";
import { helpArticles, helpCategories } from "@/lib/help-articles";

export function HelpSearch() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? helpArticles.filter((a) => `${a.title} ${a.summary} ${a.category} ${a.body.join(" ")}`.toLowerCase().includes(q)) : []),
    [q],
  );

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="help-search" className="sr-only">Search shopping assistance topics</label>
        <div className="relative max-w-2xl">
          <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input id="help-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search shopping assistance topics..." className="h-14 w-full rounded-xl border border-line bg-card pl-12 pr-4 text-lg text-fg placeholder:text-muted" />
        </div>
      </form>

      {q ? (
        <section aria-labelledby="results-h" className="mt-10">
          <h2 id="results-h" className="text-xl font-semibold text-fg">Search results</h2>
          <p aria-live="polite" className="mt-1 text-sm text-muted">{results.length} {results.length === 1 ? "article" : "articles"} found for “{query.trim()}”</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {results.map((a) => (
              <li key={a.slug}>
                <Link href={`/help-center/${a.slug}`} className={`${card} block h-full p-5 hover:border-accent2 hover:bg-elevated`}>
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent2">{a.category}</span>
                  <span className="mt-2 block font-semibold text-fg">{a.title}</span>
                  <span className="mt-1 block text-sm text-fg2">{a.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="mt-4 text-fg2">No articles matched. Try different keywords or <Link className="text-fg underline underline-offset-4" href="/contact">contact our team</Link>.</p>}
        </section>
      ) : (
        <div className="mt-12 space-y-12">
          {helpCategories.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-24">
              <div className="flex items-center gap-3">
                <IconTile name={c.icon} />
                <div>
                  <h2 id={`h-${c.id}`} className="text-xl font-semibold text-fg">{c.name}</h2>
                  <p className="text-sm text-muted">{c.blurb}</p>
                </div>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {helpArticles.filter((a) => a.category === c.name).map((a) => (
                  <li key={a.slug}>
                    <Link href={`/help-center/${a.slug}`} className={`${card} group flex min-h-14 items-center justify-between gap-3 px-5 py-4 text-fg hover:border-accent2 hover:bg-elevated`}>
                      <span>{a.title}</span>
                      <ArrowRight aria-hidden className="size-4 shrink-0 text-accent2 group-hover:text-fg" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
