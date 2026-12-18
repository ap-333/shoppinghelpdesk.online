import { Info } from "lucide-react";

export function IndependentNotice({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-2.5 text-sm text-fg2 ${className}`}>
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent2" />
      <span>{children ?? "Shopping Helpdesk is an independent assistance service and is not affiliated with any retailer or online marketplace."}</span>
    </p>
  );
}

export function SecurityNotice({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="note" className={`flex items-start gap-3 rounded-2xl border border-line bg-elevated p-4 text-sm text-fg2 ${className}`}>
      <ShieldIcon />
      <p>{children}</p>
    </div>
  );
}

import { ShieldAlert } from "lucide-react";
function ShieldIcon() {
  return <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-warn" />;
}
