import { CheckCircle2, FileText, Heart, MessageCircle, Package, Phone, ShoppingBasket, Truck } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

const Sparkle = ({ className = "", size = 22 }: { className?: string; size?: number }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className={`absolute ${className}`}>
    <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" />
  </svg>
);

const Dot = ({ className = "" }: { className?: string }) => <span aria-hidden className={`absolute rounded-full ${className}`} />;

function PackageArt() {
  return (
    <svg aria-hidden width="84" height="84" viewBox="0 0 72 72">
      <path d="M10 26l26-12 26 12v30l-26 12-26-12z" fill="#F2B675" />
      <path d="M10 26l26 12 26-12-26-12z" fill="#FFDDB0" />
      <path d="M36 38v30l26-12V26z" fill="#E09A4A" />
      <path d="M23 20l26 12" stroke="#FF7A90" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 38v30" stroke="#C2410C" strokeOpacity=".25" strokeWidth="2" />
      <path d="M46 52c-1.8-3.6-7-1.2-4.2 2.8l4.2 4.4 4.2-4.4c2.8-4-2.4-6.4-4.2-2.8z" fill="#fff" transform="translate(2 -2) scale(.9)" />
    </svg>
  );
}

/** Original, friendly helpdesk scene built from CSS, inline SVG and Lucide icons. Decorative only. */
export function HelpdeskIllustration() {
  return (
    <div
      role="img"
      aria-label="Illustration of a friendly shopping basket mascot, support document, order information card, delivery package, phone and chat bubble"
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/70 bg-white/45 px-4 pb-24 pt-20 sm:px-6"
    >
      {/* flat pastel shapes */}
      <Dot className="-left-10 -top-10 size-44 bg-[#ffd0a6]" />
      <Dot className="-bottom-12 -right-10 size-48 bg-mintsoft" />
      <Dot className="right-6 top-24 size-24 border-2 border-dashed border-accent/40" />
      <Dot className="bottom-24 left-2 size-16 bg-rosesoft" />
      <Sparkle className="left-[44%] top-6 text-sun" size={26} />
      <Sparkle className="right-5 bottom-28 text-coral" size={18} />
      <Sparkle className="left-6 top-36 text-mint" size={16} />
      <Dot className="left-[38%] bottom-6 size-3 bg-sky" />
      <Dot className="right-24 top-10 size-2.5 bg-coral" />
      <Dot className="left-20 bottom-10 size-2 bg-sun" />

      {/* greeting bubble */}
      <div aria-hidden className="absolute left-4 top-5 z-20 -rotate-3 rounded-2xl rounded-bl-sm border-2 border-accent bg-white px-3.5 py-2 text-sm font-bold text-accent">
        How can we help?
        <Heart className="ml-1.5 inline size-4 fill-coral text-coral" />
      </div>
      {/* mascot */}
      <div aria-hidden className="absolute top-2 right-3 z-20 rotate-6 rounded-full bg-white p-1.5 sm:right-5">
        <LogoMark size={72} />
      </div>

      {/* ticket card */}
      <div className="relative z-10 rounded-3xl border border-line bg-white p-4 sm:p-6">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-sun/15"><ShoppingBasket aria-hidden className="size-5 text-sun" /></span>
            <div>
              <p className="text-sm font-semibold text-fg">Helpdesk Ticket</p>
              <p className="text-xs text-muted">General shopping inquiry</p>
            </div>
          </div>
          <span className="rounded-full bg-mintsoft px-2.5 py-1 text-[0.7rem] font-bold text-ok">Guidance</span>
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-surface p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent2"><FileText aria-hidden className="size-4" /> Order information</p>
          <dl className="mt-4 space-y-3 text-sm">
            {[["Confirmation", "Check your email"], ["Order history", "In your account"], ["Seller policies", "Seller help pages"]].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                <dt className="text-fg2">{k}</dt>
                <dd className="flex items-center gap-1.5 text-fg"><CheckCircle2 aria-hidden className="size-3.5 text-ok" />{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-skysoft p-4">
            <Package aria-hidden className="size-6 text-coral" />
            <p className="mt-3 text-sm font-medium text-fg">Delivery info</p>
            <div className="mt-3 flex items-center gap-1.5" aria-hidden>
              <span className="h-1.5 w-full rounded-full bg-accent" /><span className="h-1.5 w-full rounded-full bg-mint" /><span className="h-1.5 w-full rounded-full bg-white" />
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-muted"><Truck aria-hidden className="size-3.5" /> Carrier resources</p>
          </div>
          <div className="rounded-2xl border border-line bg-lilacsoft p-4">
            <MessageCircle aria-hidden className="size-6 text-sky" />
            <p className="mt-3 text-sm font-medium text-fg">Your question</p>
            <div className="mt-3 space-y-1.5" aria-hidden>
              <span className="block h-1.5 w-full rounded-full bg-white" /><span className="block h-1.5 w-4/5 rounded-full bg-white" /><span className="block h-1.5 w-3/5 rounded-full bg-coral" />
            </div>
          </div>
        </div>
      </div>

      {/* package */}
      <div aria-hidden className="absolute bottom-3 left-3 z-20 -rotate-6 sm:left-5"><PackageArt /></div>
      {/* call bubble */}
      <div aria-hidden className="absolute bottom-5 right-4 z-20 flex items-center gap-2 rounded-full bg-accent py-2 pl-2 pr-4 text-sm font-bold text-white sm:right-6">
        <span className="relative inline-flex size-9 items-center justify-center rounded-full bg-white/20">
          <Phone className="size-4" />
          <span className="absolute -inset-1 rounded-full border-2 border-white/40" />
        </span>
        Friendly help
      </div>
      <div aria-hidden className="absolute bottom-[4.6rem] left-[42%] z-20 hidden rotate-3 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-medium text-fg2 sm:block">Independent. Not a retailer.</div>
    </div>
  );
}
