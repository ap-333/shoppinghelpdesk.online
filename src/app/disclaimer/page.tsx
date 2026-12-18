import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Disclaimer | Shopping Helpdesk",
  description: "Important disclosures about Shopping Helpdesk's independent status and the limits of its informational assistance.",
  path: "/disclaimer",
});

const sections: LegalSection[] = [
  { title: "Independent Business Disclosure", body: ["Shopping Helpdesk is an independently operated third-party assistance service."] },
  { title: "No Official Retailer Affiliation", body: ["We are not affiliated with, authorized by or officially connected to any retailer, marketplace or shopping platform. We are not an official customer support department."] },
  { title: "No Endorsement or Sponsorship", body: ["No retailer, marketplace or brand endorses or sponsors Shopping Helpdesk, and nothing on this Website implies otherwise."] },
  { title: "No Direct Account Access", body: ["We cannot and do not access, view or log in to third-party shopping accounts. We will never ask for your passwords or verification codes."] },
  { title: "No Refund or Payment Processing", body: ["We do not process payments, collect payments for third-party purchases, or issue refunds."] },
  { title: "No Control Over Purchases", body: ["We cannot cancel, modify, expedite or redirect orders or deliveries. Those actions are controlled by the seller, marketplace or carrier."] },
  { title: "No Guarantee of Results", body: ["We do not guarantee any outcome. Decisions about orders, refunds and deliveries are made by third parties."] },
  { title: "Informational Nature of Assistance", body: ["Everything we provide is general information. It is not legal, financial or professional advice, and may not apply to your specific situation."] },
  { title: "Call Monitoring and Recording Notice", body: ["Telephone calls, text messages, chats and other communications initiated through our advertisements or Website may be monitored or recorded by the advertising platform provider, and recordings may be used by that provider, by us, or by an approved third party, to evaluate and improve quality. By calling or texting, you consent to this monitoring and recording."] },
  { title: "No Health Information or HIPAA Services", body: ["Shopping Helpdesk is not a Covered Entity or Business Associate under HIPAA and does not handle Protected Health Information. Please do not share health or medical information with us. We make no representation that our communication features meet HIPAA requirements."] },
  { title: "Third-Party Website Disclaimer", body: ["Any third-party websites referred to are outside our control. We are not responsible for their content, availability or practices."] },
  { title: "Intellectual Property", body: ["All third-party trademarks and brand names remain the property of their respective owners. Any reference to a third party's name is for identification only and does not imply affiliation."] },
];

export default function Page() {
  return <LegalPage title="Disclaimer" path="/disclaimer" intro="What Shopping Helpdesk is, and what it is not." callout="Shopping Helpdesk is an independent third-party assistance service. It does not operate, represent or act on behalf of any retailer or online marketplace." sections={sections} />;
}
