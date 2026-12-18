import { Band } from "@/components/ui/Band";
import Link from "next/link";
import { IconTile, toneTop } from "@/components/helpdesk/Icon";
import { ContactBand } from "@/components/sections/ContactBand";
import { PageHero } from "@/components/ui/PageHero";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { btnPrimary, card, container } from "@/components/ui/styles";
import { JsonLd } from "@/components/ui/JsonLd";
import { businessConfig } from "@/config/business";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = buildMetadata({
  title: "Online Shopping Assistance Services | Shopping Helpdesk",
  description: "Explore the general guidance Shopping Helpdesk offers for shopping processes, order information, delivery information, purchases and marketplace navigation.",
  path: "/services",
});

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg2 marker:text-accent2">{items.map((i) => (<li key={i}>{i}</li>))}</ul>
);

export default function ServicesPage() {
  return (
    <>
      <PageHero icon="ShoppingBag" title="Independent Online Shopping Helpdesk Services" intro="Explore the different ways Shopping Helpdesk can provide general guidance for common online shopping questions." trail={[{ name: "Services", href: "/services" }]}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/contact" className={btnPrimary}>Get Shopping Guidance</Link>
          <PhoneCTA />
        </div>
      </PageHero>
      <Band tone="sky"><div className={`${container} space-y-8 py-14`}>
        {services.map((s) => (
          <section key={s.slug} id={s.slug} className={`${card} ${toneTop(s.icon)} scroll-mt-24 p-6 sm:p-8`}>
            <div className="flex items-center gap-4">
              <IconTile name={s.icon} size="lg" />
              <h2 className="text-2xl font-semibold text-fg">{s.title}</h2>
            </div>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-semibold text-fg">What it covers</h3>
                <p className="mt-3 text-fg2">{s.covers}</p>
                <h3 className="mt-6 font-semibold text-fg">Common types of inquiries</h3>
                <List items={s.inquiries} />
              </div>
              <div>
                <h3 className="font-semibold text-fg">What you may need to locate yourself</h3>
                <List items={s.youLocate} />
                <h3 className="mt-6 font-semibold text-fg">Limitations</h3>
                <List items={s.limits} />
              </div>
            </div>
            <p className="mt-6 border-t border-line pt-5 text-sm text-fg2">
              To ask about this service, <Link className="text-fg underline underline-offset-4" href="/contact">submit an inquiry</Link> or use the telephone number shown on this site.
            </p>
          </section>
        ))}
      </div>
      </Band>
      <ContactBand title="Not sure which service fits?" />
    <JsonLd data={webPageSchema({ type: "CollectionPage", name: "Online Shopping Assistance Services", description: metadata.description as string, path: "/services" })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, n) => ({
            "@type": "ListItem",
            position: n + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.short,
              url: `${businessConfig.domain}/services#${s.slug}`,
              serviceType: "General online shopping guidance",
              areaServed: { "@type": "Country", name: "United States" },
              provider: { "@id": `${businessConfig.domain}/#organization` },
            },
          })),
        }}
      />
    </>
  );
}
