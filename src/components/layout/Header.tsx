"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { businessConfig, getPhoneHref } from "@/config/business";
import { trackCall } from "@/lib/tracking";
import { Logo } from "@/components/ui/Logo";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { btnSecondary } from "@/components/ui/styles";
import { mainNav } from "@/lib/nav";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const phoneHref = getPhoneHref();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Shopping Helpdesk home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm transition-colors hover:text-fg ${isActive(n.href) ? "bg-elevated text-fg" : "text-fg2"}`}
                >
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
                    {phoneHref ? (
            <a href={phoneHref} onClick={trackCall} aria-label={`Call ${businessConfig.phoneDisplay}`} className="inline-flex size-11 items-center justify-center rounded-xl bg-cta text-ctafg sm:hidden">
              <Phone aria-hidden className="size-5" />
            </a>
          ) : (
            <Link href="/contact" aria-label="Contact our team" className="inline-flex size-11 items-center justify-center rounded-xl bg-cta text-ctafg sm:hidden">
              <MessageCircle aria-hidden className="size-5" />
            </Link>
          )}
          <div className="hidden sm:block">
            <PhoneCTA variant="primary" className="whitespace-nowrap" />
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-line text-fg xl:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-surface xl:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center border-b border-line text-base ${isActive(n.href) ? "text-fg" : "text-fg2"}`}
                >
                  {n.name}
                </Link>
              </li>
            ))}
            <li className="flex flex-col gap-3 py-4">
              <PhoneCTA variant="primary" label="Call for Assistance" />
              <Link href="/contact" className={btnSecondary}>Contact Our Team</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
