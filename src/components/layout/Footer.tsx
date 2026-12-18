import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { container } from "@/components/ui/styles";
import { businessConfig, getEmailHref, isAddressConfigured } from "@/config/business";
import { legalConfig } from "@/config/legal";
import { legalNav, mainNav } from "@/lib/nav";
import { CookiePreferencesButton } from "@/components/analytics/Consent";

export function Footer() {
  const emailHref = getEmailHref();
  const head = "text-sm font-semibold text-fg";
  const link = "inline-flex min-h-10 min-w-11 items-center text-sm text-fg2 hover:text-fg hover:underline underline-offset-4";
  return (
    <footer className="[overflow-wrap:anywhere] tex border-t border-line bg-peachdeep">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm text-fg2">
            Independent guidance for common online shopping inquiries and purchase-related questions.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className={head}>Explore</h2>
          <ul className="mt-3">
            {mainNav.map((n) => (
              <li key={n.href}><Link className={link} href={n.href}>{n.name === "About Us" ? "About Us" : n.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className={head}>Legal</h2>
          <ul className="mt-3">
            {legalNav.map((n) => (
              <li key={n.href}><Link className={link} href={n.href}>{n.name}</Link></li>
            ))}
            <li><CookiePreferencesButton className={link} /></li>
          </ul>
        </nav>
        <div>
          <h2 className={head}>Contact</h2>
          <ul className="mt-3 space-y-1 text-sm text-fg2">
            <li className="flex flex-wrap items-center gap-x-2"><span className="text-muted">Phone:</span><PhoneCTA className="text-sm" /></li>
            <li className="flex flex-wrap items-center gap-x-2 min-h-9">
              <span className="text-muted">Email:</span>
              {emailHref ? <a className="inline-flex min-h-10 items-center hover:text-fg hover:underline underline-offset-4" href={emailHref}>{businessConfig.email}</a> : <span>{businessConfig.email}</span>}
            </li>
            {isAddressConfigured() && <li><span className="text-muted">Address:</span> {businessConfig.address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className={`${container} py-8`}>
          <p className="max-w-4xl text-xs leading-relaxed text-muted">
            Shopping Helpdesk is an independently operated third-party assistance service. We are not affiliated with, endorsed by, sponsored by or officially connected to any retailer, marketplace or third-party shopping platform. All third-party trademarks and brand names remain the property of their respective owners.
          </p>
          <p className="mt-4 text-xs text-muted">© {businessConfig.year} {businessConfig.name}, operated by {legalConfig.legalEntityName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
