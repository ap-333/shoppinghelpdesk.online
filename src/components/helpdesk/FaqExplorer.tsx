"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { FaqGroup } from "@/lib/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function FaqExplorer({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => groups.map((g) => ({ ...g, items: g.items.filter((i) => !q || `${i.q} ${i.a}`.toLowerCase().includes(q)) })).filter((g) => g.items.length),
    [groups, q],
  );
  const total = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="max-w-3xl">
      <label htmlFor="faq-search" className="sr-only">Search questions</label>
      <div className="relative">
        <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input id="faq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions..." className="h-12 w-full rounded-xl border border-line bg-card pl-12 pr-4 text-fg placeholder:text-muted" />
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-muted">{total} {total === 1 ? "question" : "questions"} shown</p>
      <div className="mt-6 space-y-10">
        {filtered.map((g) => (
          <section key={g.group} aria-labelledby={`g-${g.group}`}>
            <h2 id={`g-${g.group}`} className="mb-4 text-xl font-semibold text-fg">{g.group}</h2>
            <Accordion items={g.items} />
          </section>
        ))}
        {total === 0 && <p className="text-fg2">No matching questions. Try a different word, or use the Contact page.</p>}
      </div>
    </div>
  );
}
