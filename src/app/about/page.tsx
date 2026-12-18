import { JsonLd } from "@/components/ui/JsonLd";
import { Band } from "@/components/ui/Band";
import { PageHero } from "@/components/ui/PageHero";
import { ContactBand } from "@/components/sections/ContactBand";
import { container } from "@/components/ui/styles";
import { buildMetadata, webPageSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Shopping Helpdesk | Independent Assistance",
  description: "Learn about Shopping Helpdesk, an independent consumer assistance service that offers general guidance for common online shopping inquiries.",
  path: "/about",
});

const sections = [
  ["Who We Are", ["Shopping Helpdesk is an independently operated consumer assistance service, operated by BEATRIX SERVICES. We are a third-party business, not a retailer, marketplace or official customer support department.", "Our website is designed to feel like a structured helpdesk: clear categories, plain language and honest descriptions of what we can and cannot do."]],
  ["Our Purpose", ["Online shopping involves many processes and information resources, and it is not always obvious where to look. Our purpose is to help consumers understand common questions and identify appropriate information channels."]],
  ["Our Assistance Approach", ["We listen to your general question, explain relevant processes in plain language and point you toward the kinds of resources where answers are usually found, such as confirmation messages, your own account's order history and the seller's published help pages.", "Our assistance is informational. We do not act inside your accounts or on your behalf with any seller."]],
  ["Our Service Boundaries", ["We do not access third-party shopping accounts, request passwords, process payments, issue refunds, cancel or modify purchases, control deliveries or override retailer or marketplace decisions.", "We cannot guarantee any particular outcome, because decisions about orders, deliveries and refunds belong to the sellers, marketplaces, carriers and payment providers involved."]],
  ["Our Commitment to Transparency", ["We state our independent status and our limitations clearly on every page. We will never ask for your passwords, one-time verification codes or full payment card details, and we ask that you never send them.", "We do not claim affiliations or endorsements, and any third-party names that might appear in your own questions remain the property of their owners."]],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero icon="LifeBuoy" title="About Shopping Helpdesk" intro="Shopping Helpdesk is an independent consumer assistance service focused on providing guidance for common online shopping inquiries." trail={[{ name: "About Us", href: "/about" }]} />
      <Band tone="mint"><div className={`${container} grid gap-12 py-14 lg:grid-cols-[14rem_1fr]`}>
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-2 text-sm">
            {sections.map(([t]) => (<li key={t}><a className="text-fg2 hover:text-fg" href={`#${t.toLowerCase().replace(/\W+/g, "-")}`}>{t}</a></li>))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-6">
          {sections.map(([t, ps]) => (
            <section key={t} id={t.toLowerCase().replace(/\W+/g, "-")} className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-fg">{t}</h2>
              {ps.map((p) => (<p key={p} className="mt-4 text-fg2">{p}</p>))}
            </section>
          ))}
        </div>
      </div>
      </Band>
      <ContactBand />
      <JsonLd data={webPageSchema({ type: "AboutPage", name: "About Shopping Helpdesk", description: metadata.description as string, path: "/about" })} />
    </>
  );
}
