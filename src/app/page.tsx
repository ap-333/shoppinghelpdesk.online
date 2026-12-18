import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaqs } from "@/lib/faqs";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { FaqPreview, FinalCta, HelpPreview, Hero, HowItWorks, IndependentBadges, Intro, Scope, ServicesGrid, WhyUs } from "@/components/sections/Home";

export const metadata = buildMetadata({
  title: "Shopping Helpdesk | Independent Online Shopping Assistance",
  description: "Get independent guidance for online shopping questions, purchase-related inquiries, order information and delivery resources.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <IndependentBadges />
      <Intro />
      <ServicesGrid />
      <HowItWorks />
      <WhyUs />
      <Scope />
      <HelpPreview />
      <FaqPreview />
      <FinalCta />
      <JsonLd data={webPageSchema({ name: "Shopping Helpdesk", description: metadata.description as string, path: "/" })} /><JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
