import Link from "next/link";
import { Band } from "@/components/ui/Band";
import { LogoMark } from "@/components/ui/Logo";
import { btnPrimary, btnSecondary, container } from "@/components/ui/styles";

export const metadata = { title: "Page Not Found | Shopping Helpdesk", robots: { index: false } };

export default function NotFound() {
  return (
    <Band tone="peach">
      <div className={`${container} flex flex-col items-start gap-6 py-24 sm:flex-row sm:items-center`}>
        <span className="rounded-full bg-white p-3"><LogoMark size={96} /></span>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-accent2">404</p>
          <h1 className="mt-2 text-4xl font-bold text-fg">We couldn&apos;t find that page.</h1>
          <p className="mt-4 max-w-xl text-fg2">The page may have moved. Try the Help Center, or head back home.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className={btnPrimary}>Go to Home</Link><Link href="/help-center" className={btnSecondary}>Help Center</Link></div>
        </div>
      </div>
    </Band>
  );
}
