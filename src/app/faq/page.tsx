import { Band } from "@/components/ui/Band";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqExplorer } from "@/components/helpdesk/FaqExplorer";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/styles";
import { allFaqs, faqGroups } from "@/lib/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions | Shopping Helpdesk",
  description: "Answers about what Shopping Helpdesk does, what it cannot do, and how we handle your privacy and information.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero icon="Headset" title="Frequently Asked Questions" intro="Search common questions about our independent assistance service and its limitations." trail={[{ name: "FAQ", href: "/faq" }]} />
      <Band tone="sky"><div className={`${container} py-12`}><FaqExplorer groups={faqGroups} /></div>
      </Band>
      <ContactBand title="Didn't find your answer?" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
