import Link from "next/link";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { btnPrimary, container } from "@/components/ui/styles";

export function ContactBand({ title = "Have a general shopping question?", label = "Submit an Inquiry" }: { title?: string; label?: string }) {
  return (
    <section className="tex border-t border-line bg-mintsoft">
      <div className={`${container} flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h2 className="text-2xl font-semibold text-fg">{title}</h2>
          <p className="mt-2 text-fg2">Shopping Helpdesk provides independent, general guidance only.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/contact" className={btnPrimary}>{label}</Link>
          <PhoneCTA />
        </div>
      </div>
    </section>
  );
}
