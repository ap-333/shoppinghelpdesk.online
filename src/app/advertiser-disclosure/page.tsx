import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Advertiser Disclosure | Shopping Helpdesk",
  description: "How Shopping Helpdesk may be promoted through paid advertising, and why advertising does not imply any third-party affiliation.",
  path: "/advertiser-disclosure",
});

const sections: LegalSection[] = [
  { title: "Paid Advertising", body: ["Shopping Helpdesk may be promoted through paid advertising, such as search advertisements, that lead to this Website."] },
  { title: "No Affiliation Implied", body: ["Advertising does not imply any affiliation with, endorsement by or sponsorship from any retailer, marketplace or other third party."] },
  { title: "Independent Operation", body: ["Shopping Helpdesk is independently operated and is not an official customer support service for any company."] },
  { title: "Accurate Representation", body: ["We are responsible for representing our services accurately. Our advertisements and landing pages are intended to describe general, independent, informational assistance only."] },
  { title: "Third-Party Trademarks", body: ["All third-party trademarks and brand names remain the property of their respective owners."] },
  { title: "Advertising Relationships", body: ["We have not established, and do not claim, any advertising partnerships with retailers or marketplaces. Should this change, we will update this page."] },
];

export default function Page() {
  return <LegalPage title="Advertiser Disclosure" path="/advertiser-disclosure" intro="Transparency about how this Website may be promoted." sections={sections} />;
}
