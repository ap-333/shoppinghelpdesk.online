import { JsonLd } from "@/components/ui/JsonLd";
import { Band } from "@/components/ui/Band";
import Link from "next/link";
import { ContactBand } from "@/components/sections/ContactBand";
import { HelpSearch } from "@/components/helpdesk/HelpSearch";
import { PageHero } from "@/components/ui/PageHero";
import { SecurityNotice } from "@/components/ui/IndependentNotice";
import { container } from "@/components/ui/styles";
import { buildMetadata, webPageSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shopping Help Center | Shopping Helpdesk",
  description: "Browse general articles about online shopping processes, order information, delivery information and account safety.",
  path: "/help-center",
});

export default function HelpCenterPage() {
  return (
    <>
      <PageHero icon="Compass" title="How Can We Help You Today?" intro="Browse general information and guidance for common online shopping questions." trail={[{ name: "Help Center", href: "/help-center" }]} />
      <Band tone="mint"><div className={`${container} py-12`}>
        <HelpSearch />
        <SecurityNotice className="mt-14 max-w-3xl">
          Articles are general information only. Shopping Helpdesk is independent and has no access to third-party systems, accounts or orders. Need to talk it through? <Link className="text-fg underline underline-offset-4" href="/contact">Contact Our Helpdesk</Link>.
        </SecurityNotice>
      </div>
      </Band>
      <ContactBand title="Prefer to speak with our team?" label="Speak With Our Team" />
      <JsonLd data={webPageSchema({ type: "CollectionPage", name: "Shopping Help Center", description: metadata.description as string, path: "/help-center" })} />
    </>
  );
}
