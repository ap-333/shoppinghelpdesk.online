import Link from "next/link";
import { ArrowRight, Check, Ban, BookOpenCheck, KeyRound, Store, UserRoundCheck, WalletCards, X } from "lucide-react";
import { HelpdeskIllustration } from "@/components/helpdesk/HelpdeskIllustration";
import { Icon, IconTile } from "@/components/helpdesk/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { IndependentNotice, SecurityNotice } from "@/components/ui/IndependentNotice";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { btnPrimary, btnSecondary, card, container, eyebrow, h2 } from "@/components/ui/styles";
import { homeFaqs } from "@/lib/faqs";
import { helpCategories } from "@/lib/help-articles";
import { services } from "@/lib/services";

export function Hero() {
  return (
    <section className="tex border-b border-line bg-peach">
      <div className={`${container} grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className={eyebrow}>Independent Shopping Helpdesk</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-fg sm:text-5xl lg:text-[3.4rem]">
            Your Helpdesk for Everyday Online Shopping Questions.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fg2">
            Looking for guidance with an online purchase, order information or delivery-related inquiry? Shopping Helpdesk provides independent assistance to help you understand common shopping processes and locate relevant resources.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PhoneCTA variant="primary" />
            <Link href="/contact" className={btnSecondary}>Contact Our Helpdesk</Link>
            <Link href="/services" className={btnSecondary}>Explore Assistance</Link>
          </div>
          <IndependentNotice className="mt-6 max-w-xl" />
        </div>
        <HelpdeskIllustration />
      </div>
    </section>
  );
}

const badges = [
  { label: "Independent Service", sub: "Operated on its own", Icon: UserRoundCheck, c: "text-sun", ring: "border-sun", bg: "bg-sun/15" },
  { label: "Not a Retailer", sub: "We don't sell products", Icon: Store, c: "text-coral", ring: "border-coral", bg: "bg-coral/15" },
  { label: "No Account Access", sub: "We never log in for you", Icon: Ban, c: "text-sky", ring: "border-sky", bg: "bg-sky/15" },
  { label: "No Password Requests", sub: "Keep codes to yourself", Icon: KeyRound, c: "text-lilac", ring: "border-lilac", bg: "bg-lilac/15" },
  { label: "No Payment Handling", sub: "No payments or refunds", Icon: WalletCards, c: "text-mint", ring: "border-mint", bg: "bg-mint/15" },
  { label: "Informational Guidance", sub: "General help, no guarantees", Icon: BookOpenCheck, c: "text-sun", ring: "border-sun", bg: "bg-sun/15" },
];

export function IndependentBadges() {
  return (
    <section aria-labelledby="indep-h" className="tex border-b border-line bg-butter">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>Independent Service at a Glance</p>
        <h2 id="indep-h" className={`${h2} mt-3 max-w-2xl`}>Friendly Help, Clearly Independent.</h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {badges.map(({ label, sub, Icon: I, c, ring, bg }) => (
            <li key={label} className="flex flex-col items-center rounded-3xl border border-line bg-card px-3 py-6 text-center">
              <span className={`relative inline-flex size-20 items-center justify-center rounded-full border-2 border-dashed ${ring} ${bg}`}>
                <span className={`inline-flex size-14 items-center justify-center rounded-full border-2 ${ring} bg-bg`}>
                  <I aria-hidden strokeWidth={2.25} className={`size-7 ${c}`} />
                </span>
              </span>
              <span className="mt-4 text-sm font-bold text-fg">{label}</span>
              <span className="mt-1 text-xs text-fg2">{sub}</span>
            </li>
          ))}
        </ul>
        <div role="note" className="mt-8 flex flex-col gap-3 rounded-3xl border-2 border-sun/60 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-3xl text-fg2">
            <strong className="text-fg">At a glance:</strong> Shopping Helpdesk is an independent third-party assistance service. It is not affiliated with, endorsed by or sponsored by any retailer or marketplace, and it cannot access accounts, change or cancel orders, issue refunds, process payments or control deliveries.
          </p>
          <Link href="/disclaimer" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-sun hover:underline underline-offset-4">
            Read the full disclaimer <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <section className="tex border-b border-line bg-mintsoft">
      <div className={`${container} grid gap-8 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16`}>
        <h2 className={h2}>Shopping Questions Deserve Clear Guidance.</h2>
        <div>
          <p className="text-lg text-fg2">
            Online shopping involves different processes, information resources and purchase-related procedures. Shopping Helpdesk provides independent guidance to help consumers understand common questions and identify appropriate information channels.
          </p>
          <Link href="/services" className={`${btnSecondary} mt-6`}>Discover Our Services <ArrowRight aria-hidden className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid() {
  return (
    <section className="tex border-b border-line bg-skysoft">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>Help Desk Services</p>
        <h2 className={`${h2} mt-3`}>How Our Shopping Helpdesk Can Assist</h2>
        <p className="mt-4 max-w-2xl text-fg2">Explore independent assistance for common online shopping inquiries.</p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug} className={`${card} flex flex-col p-6`}>
              <IconTile name={s.icon} />
              <h3 className="mt-5 text-lg font-semibold text-fg">{s.title === "Purchase Process Guidance" ? "Purchase Assistance" : s.title === "Order Information Assistance" ? "Order Information Help" : s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-fg2">{s.short}</p>
              <Link href={`/services#${s.slug}`} className="mt-5 inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-accent hover:text-[#9a3412] underline underline-offset-4">
                Learn more <ArrowRight aria-hidden className="size-4" /><span className="sr-only"> about {s.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Reach Out", "Contact our independent assistance team with your general shopping-related inquiry."],
  ["02", "Explain Your Question", "Describe the information or guidance you are looking for."],
  ["03", "Understand Available Resources", "Our team can help explain relevant resources and possible next steps."],
];

export function HowItWorks() {
  return (
    <section className="tex border-b border-line bg-lilacsoft">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>How the Helpdesk Works</p>
        <h2 className={`${h2} mt-3`}>Simple Steps. Clearer Next Steps.</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(([n, t, d]) => (
            <li key={n} className={`${card} p-6`}>
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-sun text-sm font-extrabold text-ctafg">{n}</span>
              <h3 className="mt-4 text-lg font-semibold text-fg">{t}</h3>
              <p className="mt-2 text-sm text-fg2">{d}</p>
            </li>
          ))}
        </ol>
        <SecurityNotice className="mt-8 max-w-3xl">Never share passwords, one-time verification codes, complete payment card details or sensitive account credentials.</SecurityNotice>
      </div>
    </section>
  );
}

const why = [
  ["Independent Assistance", "We operate independently and do not represent third-party retailers.", "ShieldCheck"],
  ["Clear Information", "We focus on helping consumers understand common shopping-related procedures.", "ClipboardList"],
  ["Organized Guidance", "A structured approach to general shopping questions and information resources.", "Compass"],
  ["Transparent Service", "Clear explanations of our services, limitations and independent business status.", "LifeBuoy"],
];

export function WhyUs() {
  return (
    <section className="tex border-b border-line bg-rosesoft">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>Why Shopping Helpdesk</p>
        <h2 className={`${h2} mt-3 max-w-2xl`}>An Independent Helpdesk Built Around Clarity.</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {why.map(([t, d, i]) => (
            <li key={t} className="flex gap-4 border-t border-line pt-6">
              <IconTile name={i} />
              <div><h3 className="font-semibold text-fg">{t}</h3><p className="mt-1.5 text-fg2">{d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const canDo = [
  "General online shopping guidance.",
  "Locating relevant information resources.",
  "Understanding purchase-related procedures.",
  "Finding order information resources.",
  "Understanding delivery information channels.",
  "General marketplace navigation guidance.",
];
export const cannotDo = [
  "Access third-party shopping accounts.",
  "Request or use account passwords.",
  "Process payments.",
  "Issue refunds.",
  "Cancel or modify purchases.",
  "Control deliveries.",
  "Override retailer or marketplace decisions.",
];

export function Scope() {
  return (
    <section className="tex border-b border-line bg-butter">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>Scope of Service</p>
        <h2 className={`${h2} mt-3`}>Understanding Our Assistance</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-ok/40 bg-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-fg">What We Can Help With</h3>
            <ul className="mt-5 space-y-3">
              {canDo.map((t) => (<li key={t} className="flex gap-3 text-fg2"><Check aria-hidden className="mt-1 size-4 shrink-0 text-ok" />{t}</li>))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-fg">What We Cannot Do</h3>
            <ul className="mt-5 space-y-3">
              {cannotDo.map((t) => (<li key={t} className="flex gap-3 text-fg2"><X aria-hidden className="mt-1 size-4 shrink-0 text-bad" />{t}</li>))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HelpPreview() {
  const cats = [
    ["Shopping Questions", "shopping-basics", "ShoppingBag"],
    ["Order Information", "order-information", "ClipboardList"],
    ["Delivery Guidance", "delivery-information", "Package"],
    ["Privacy and Security", "account-safety", "ShieldCheck"],
  ];
  return (
    <section className="tex border-b border-line bg-mintsoft">
      <div className={`${container} py-16 sm:py-20`}>
        <p className={eyebrow}>Help Center</p>
        <h2 className={`${h2} mt-3`}>Looking for Answers?</h2>
        <p className="mt-4 max-w-2xl text-fg2">Find helpful information about common shopping questions and the scope of our independent assistance service.</p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map(([n, id, i]) => (
            <li key={id}>
              <Link href={`/help-center#${id}`} className={`${card} group flex h-full flex-col p-6 transition-colors hover:border-accent2 hover:bg-elevated`}>
                <IconTile name={i} />
                <span className="mt-4 font-semibold text-fg">{n}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-accent2 group-hover:text-fg">Browse articles <ArrowRight aria-hidden className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/help-center" className={`${btnPrimary} mt-8`}>Visit Help Center</Link>
      </div>
    </section>
  );
}

export function FaqPreview() {
  return (
    <section className="tex border-b border-line bg-skysoft">
      <div className={`${container} py-16 sm:py-20`}>
        <h2 className={h2}>Frequently Asked Questions</h2>
        <div className="mt-10 max-w-3xl"><Accordion items={homeFaqs} /></div>
        <Link href="/faq" className={`${btnSecondary} mt-8`}>View All Questions</Link>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="tex bg-peach">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="rounded-3xl border border-line bg-card p-8 sm:p-12">
          <h2 className={`${h2} max-w-2xl`}>Have a Question About Online Shopping?</h2>
          <p className="mt-4 max-w-2xl text-lg text-fg2">Reach out to Shopping Helpdesk for independent guidance and information about common shopping-related inquiries.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PhoneCTA variant="primary" label="Call for Assistance" />
            <Link href="/contact" className={btnSecondary}>Contact Our Helpdesk</Link>
            <Link href="/services" className={btnSecondary}>Explore Services</Link>
          </div>
          <IndependentNotice className="mt-6" />
        </div>
      </div>
    </section>
  );
}
