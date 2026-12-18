import type { ReactNode } from "react";
import { Icon } from "@/components/helpdesk/Icon";
import { LogoMark } from "./Logo";
import { Breadcrumbs } from "./Breadcrumbs";
import { container, eyebrow } from "./styles";

const Sparkle = ({ className = "", size = 20 }: { className?: string; size?: number }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className={`absolute ${className}`}>
    <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" />
  </svg>
);

export function PageHero({
  title,
  intro,
  eyebrowText,
  trail,
  icon = "Headset",
  children,
}: {
  title: string;
  intro?: string;
  eyebrowText?: string;
  trail: { name: string; href: string }[];
  icon?: string;
  children?: ReactNode;
}) {
  return (
    <header className="tex relative overflow-hidden border-b border-line bg-peach">
      <div className={`${container} relative py-12 sm:py-16`}>
        <Breadcrumbs trail={trail} />
        {eyebrowText && <p className={`${eyebrow} mt-8`}>{eyebrowText}</p>}
        <h1 className={`${eyebrowText ? "mt-3" : "mt-8"} max-w-2xl text-4xl font-bold tracking-tight text-fg sm:text-5xl`}>{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-fg2">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}

        {/* decorative art */}
        <div aria-hidden className="pointer-events-none absolute right-8 top-1/2 hidden h-64 w-64 -translate-y-1/2 lg:block">
          <span className="absolute inset-4 rounded-full bg-[#ffd0a6]" />
          <span className="absolute -right-2 bottom-2 size-24 rounded-full bg-mintsoft" />
          <span className="absolute left-0 top-6 size-16 rounded-full border-2 border-dashed border-accent/40" />
          <span className="absolute left-10 top-14 inline-flex size-36 -rotate-3 items-center justify-center rounded-[2.5rem] border border-line bg-white">
            <span className="inline-flex size-20 items-center justify-center rounded-full bg-sun/15"><Icon name={icon} className="size-11" /></span>
          </span>
          <span className="absolute -top-1 right-2 rotate-6 rounded-full bg-white p-1"><LogoMark size={56} /></span>
          <Sparkle className="left-2 bottom-8 text-coral" size={22} />
          <Sparkle className="right-0 top-24 text-sun" size={16} />
          <Sparkle className="left-24 -top-2 text-mint" size={18} />
        </div>
      </div>
    </header>
  );
}
