import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { Band } from "@/components/ui/Band";
import { Mail, Phone } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { IndependentNotice } from "@/components/ui/IndependentNotice";
import { PageHero } from "@/components/ui/PageHero";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { card, container } from "@/components/ui/styles";
import { businessConfig, getEmailHref, isAddressConfigured } from "@/config/business";
import { buildMetadata, webPageSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Shopping Helpdesk | Customer Assistance",
  description: "Send a general online shopping inquiry to Shopping Helpdesk, an independent assistance service, by form or telephone.",
  path: "/contact",
});

export default function ContactPage() {
  const emailHref = getEmailHref();
  return (
    <>
      <PageHero icon="Headset" title="Contact Shopping Helpdesk" intro="Have a general online shopping inquiry? Reach out to learn more about our independent assistance services." trail={[{ name: "Contact", href: "/contact" }]} />
      <Band tone="lilac"><div className={`${container} grid gap-10 py-12 lg:grid-cols-[1fr_22rem]`}>
        <div className={`${card} min-w-0 p-6 sm:p-8`}>
          <h2 className="mb-6 text-2xl font-semibold text-fg">Submit an Inquiry</h2>
          <InquiryForm kind="contact" />
        </div>
        <aside className="min-w-0 space-y-5 [overflow-wrap:anywhere]" aria-label="Contact details">
          <div className={`${card} p-6`}>
            <h2 className="font-semibold text-fg">Speak With Our Team</h2>
            <ul className="mt-4 space-y-4 text-fg2">
              <li className="flex items-start gap-3"><Phone aria-hidden className="mt-1 size-4 text-accent2" /><span><span className="block text-xs uppercase tracking-wider text-muted">Phone</span><PhoneCTA className="!min-h-0" /></span></li>
              <li className="flex items-start gap-3"><Mail aria-hidden className="mt-1 size-4 text-accent2" /><span><span className="block text-xs uppercase tracking-wider text-muted">Email</span>{emailHref ? <a className="hover:text-fg underline underline-offset-4" href={emailHref}>{businessConfig.email}</a> : businessConfig.email}</span></li>
              {isAddressConfigured() && <li className="text-sm">{businessConfig.address}</li>}
            </ul>
          </div>
          <div className={`${card} p-6`}>
            <h2 className="font-semibold text-fg">Before you contact us</h2>
            <p className="mt-2 text-sm text-fg2">Calls, texts and chats may be monitored or recorded to evaluate and improve quality; by contacting us this way you consent. See our <Link className="text-fg underline underline-offset-4" href="/privacy-policy">Privacy Policy</Link>. We are not subject to HIPAA, so please do not share health information.</p>
            <p className="mt-3 text-sm text-fg2">We provide general guidance only. We cannot access accounts, change or cancel orders, issue refunds, process payments or control deliveries.</p>
            <IndependentNotice className="mt-4" />
          </div>
        </aside>
      </div>
    </Band>
        <JsonLd data={webPageSchema({ type: "ContactPage", name: "Contact Shopping Helpdesk", description: metadata.description as string, path: "/contact" })} />
    </>
  );
}
