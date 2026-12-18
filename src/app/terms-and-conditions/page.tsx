import { LegalPage, List, type LegalSection } from "@/components/ui/LegalPage";
import { businessConfig } from "@/config/business";
import { legalConfig } from "@/config/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions | Shopping Helpdesk",
  description: "The terms that apply to your use of the Shopping Helpdesk website and independent assistance services.",
  path: "/terms-and-conditions",
});

const sections: LegalSection[] = [
  { title: "Acceptance of Terms", body: [`By using ${businessConfig.domain} or contacting ${businessConfig.name}, you agree to these Terms and Conditions. If you do not agree, please do not use the Website or our services.`] },
  { title: "Independent Business Status", body: ["Shopping Helpdesk is an independent third-party assistance service. It is not affiliated with, endorsed by, sponsored by or officially connected to any retailer, marketplace or shopping platform, and does not act on behalf of any of them."] },
  { title: "Description of Services", body: ["We provide general, informational guidance about common online shopping questions, including shopping processes, order information resources, delivery information resources, purchase processes and marketplace navigation."] },
  { title: "Scope of Assistance", body: ["Our assistance is limited to explaining general processes and pointing to the kinds of resources where information is commonly found. It is not legal, financial or professional advice."] },
  { title: "Service Limitations", body: [<List key="l" items={["We do not access third-party shopping accounts.", "We do not request or use account passwords or verification codes.", "We do not process payments or issue refunds.", "We do not cancel or modify purchases.", "We do not control deliveries.", "We cannot override retailer or marketplace decisions."]} />] },
  { title: "User Responsibilities", body: ["You agree to provide accurate information, to keep your own accounts secure, and not to send us passwords, one-time verification codes, payment card information or sensitive account credentials. You are responsible for decisions you make about your own purchases and accounts."] },
  { title: "Prohibited Activities", body: [<List key="p" items={["Using the Website unlawfully or to harm others.", "Submitting false, misleading or abusive content.", "Attempting to disrupt, probe or gain unauthorized access to the Website.", "Using automated tools to submit forms or scrape content.", "Impersonating Shopping Helpdesk, or representing it as an official retailer service."]} />] },
  { title: "Telephone Communications, Monitoring and Recording", body: [
    "To evaluate and improve the quality of advertising programs and our service, telephone calls, text messages, live chats and other communications initiated through our advertisements or our Website (for example, click-to-call and click-to-message) may be monitored or recorded by the advertising platform provider, and recordings may be used by that provider, by us, or by a third party approved by that provider or by us.",
    "By initiating or continuing such a communication, you acknowledge this notice and expressly consent to the monitoring, recording and use described above. If you do not consent, do not call or text us; use the contact form instead. We provide this notice to our agents, employees and any other party that may participate in communications, and obtain their consent to monitoring and recording.",
  ] },
  { title: "Health Information (HIPAA) Notice", body: [
    "Shopping Helpdesk is not a Covered Entity or Business Associate under the Health Insurance Portability and Accountability Act (HIPAA), and we do not provide services involving Protected Health Information. Our communication features are not intended to create obligations under HIPAA, and we make no representation that they satisfy HIPAA requirements.",
    "Please do not share Protected Health Information or other medical information with us by telephone, text, chat or form.",
  ] },
  { title: "Compliance with Telephone and Messaging Laws", body: [
    "We and any other party that may participate in communications with you will comply with the Telephone Consumer Protection Act and other applicable laws when using calls, text messages and similar features. We do not make autodialed or prerecorded marketing calls or send marketing text messages without the consent required by law, and you may ask us to stop contacting you at any time.",
  ] },
  { title: "Third-Party Websites", body: ["The Website may refer to or link to third-party websites. We do not control them and are not responsible for their content, policies or actions. All third-party trademarks and brand names remain the property of their respective owners."] },
  { title: "Intellectual Property", body: ["The Website's text, design and original materials are owned by or licensed to us and may not be copied or reused without permission, except for personal, non-commercial use."] },
  { title: "Limitation of Liability", body: ["To the fullest extent permitted by law, Shopping Helpdesk and its operators are not liable for indirect, incidental, special or consequential damages, or for losses arising from your reliance on general information, third-party actions, or your use of the Website. The Website and services are provided “as is” without warranties of any kind, to the extent permitted by law."] },
  { title: "No Guarantee of Third-Party Outcomes", body: ["Outcomes regarding orders, deliveries, refunds, cancellations and account matters are determined by sellers, marketplaces, carriers and payment providers. We cannot and do not guarantee any particular result."] },
  { title: "Changes to Services", body: ["We may change, suspend or discontinue any part of the Website or services, and may update these terms. Continued use after changes are posted means you accept the updated terms."] },
  { title: "Governing Law", body: [`These terms are governed by the laws of ${legalConfig.governingJurisdiction}, without regard to conflict-of-law rules. [Business to confirm jurisdiction and venue before launch.]`] },
  { title: "Contact Information", body: [`${legalConfig.legalEntityName}, doing business as ${businessConfig.name}. Use the contact details at the bottom of this page.`] },
];

export default function Page() {
  return <LegalPage title="Terms and Conditions" path="/terms-and-conditions" intro="Please read these terms before using the Shopping Helpdesk website or services." sections={sections} />;
}
