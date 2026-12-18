import { ChevronDown } from "lucide-react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 text-left font-medium text-fg hover:bg-elevated">
            <span>{item.q}</span>
            <ChevronDown aria-hidden className="chev size-5 shrink-0 text-accent2 transition-transform" />
          </summary>
          <div className="px-5 pb-5 text-fg2">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
