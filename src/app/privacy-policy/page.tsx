import Link from "next/link";
import { LegalPage, List, type LegalSection } from "@/components/ui/LegalPage";
import { businessConfig } from "@/config/business";
import { legalConfig } from "@/config/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Shopping Helpdesk",
  description: "How Shopping Helpdesk collects, uses, shares and protects personal information, and the choices available to you.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  { title: "Introduction", body: [
    `This Privacy Policy describes how ${businessConfig.name} (“we,” “us”), operated by ${legalConfig.legalEntityName}, handles personal information collected through ${businessConfig.domain} (the “Website”).`,
    "Shopping Helpdesk is an independent assistance service. We are not a retailer or marketplace and we do not receive information from any retailer or marketplace about you or your orders.",
  ] },
  { title: "Information Collected", body: [
    "We collect information you choose to give us and limited technical information generated when you use the Website. We do not ask for, and ask you not to send, passwords, one-time verification codes, payment card numbers or sensitive account credentials.",
  ] },
  { title: "Contact Form Information", body: [
    "When you submit the contact form or a privacy request form, we receive your name, email address, selected category and the message you write. If you contact us by telephone, we may receive your telephone number and the details you choose to share.",
  ] },
  { title: "Telephone Calls and Other Communications", body: [
    "If you call us, send a text message, use a live chat or use a click-to-call or click-to-message feature in one of our advertisements (together, “Communications”), we receive your telephone number and whatever you choose to tell us.",
    "To evaluate and improve the quality of advertising programs and our own service, Communications may be monitored or recorded. Recordings may be made by the advertising platform provider that delivers our advertisements, and may be used by that provider, by us, or by a third party approved by that provider or by us. By initiating or continuing a Communication, you acknowledge this notice and consent to the monitoring, recording and use described here. If you do not consent, please do not call or text; use the contact form instead.",
    "Please do not share health information, passwords, one-time verification codes or payment card details during any Communication. Recordings are handled under this policy, and you may submit a privacy request about them through our Do Not Sell or Share page.",
  ] },
  { title: "Automatically Collected Information", body: [
    "Like most websites, our servers and hosting provider may automatically record technical information such as IP address, browser type, device type, pages requested and date and time of access. This is used to operate, secure and troubleshoot the Website, including rate limiting and spam prevention.",
  ] },
  { title: "Cookies and Similar Technologies", body: [
    "The Website does not require advertising or analytics cookies to function. If analytics or advertising measurement tags are enabled, they are loaded only after you select “Accept” in the cookie preferences panel. You can decline, and you can change your choice at any time using “Cookie Preferences” in the footer.",
    "Your choice is stored in your browser's local storage so we can remember it.",
  ] },
  { title: "How Information Is Used", body: [
    <List key="u" items={["To respond to your inquiries and requests.", "To operate, maintain and secure the Website, and to prevent spam and abuse.", "To understand how the Website is used and measure advertising performance, only where you have accepted such technologies.", "To comply with legal obligations and to establish or defend legal claims."]} />,
  ] },
  { title: "Information Sharing", body: [
    "We do not sell your personal information for money. We share information only with service providers that help us operate the Website and respond to you (for example, hosting and email delivery), where required by law, or in connection with a business transfer.",
    "Service providers are permitted to use information only to provide services to us.",
  ] },
  { title: "Third-Party Services", body: [
    `We use ${legalConfig.hostingProvider} for hosting and ${legalConfig.emailProvider} to deliver form submissions. If enabled and accepted by you, analytics and advertising measurement providers may collect information about your visit under their own privacy practices. The Website may link to third-party websites that we do not control; their privacy practices are their own.`,
  ] },
  { title: "Data Retention", body: [
    `We keep personal information only as long as needed for the purposes described above, or as required by law. Unless a different period is required, inquiry information is retained for ${legalConfig.retentionPeriod}.`,
  ] },
  { title: "Data Security", body: [
    "We use reasonable administrative and technical measures to protect information, including encrypted connections and limited access. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
  ] },
  { title: "Children's Privacy", body: [
    "The Website is intended for adults and is not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us information, please contact us so we can delete it.",
  ] },
  { title: "Applicable US Consumer Privacy Rights", body: [
    "Depending on your state of residence and whether a law applies to our business, you may have the right to know, access, correct and delete personal information, to opt out of its sale or sharing for cross-context behavioral advertising, and not to be discriminated against for exercising these rights. You may also be able to appeal a decision on your request.",
    "Whether and how any specific state law applies to Shopping Helpdesk has not been confirmed. We will honor valid requests as required by applicable law.",
  ] },
  { title: "Data Sale and Sharing Disclosures", body: [
    "We do not sell personal information for monetary consideration. If you accept advertising or analytics technologies, information about your browsing may be made available to those providers, which some laws describe as “sharing” for cross-context behavioral advertising. You can opt out by declining cookies or changing your Cookie Preferences, or by using our Do Not Sell or Share page.",
    <span key="l">See: <Link className="text-fg underline underline-offset-4" href="/do-not-sell">Do Not Sell or Share My Personal Information</Link>.</span>,
  ] },
  { title: "Privacy Requests", body: [
    <span key="r">To make a privacy request, use our <Link className="text-fg underline underline-offset-4" href="/do-not-sell">privacy request form</Link>, email us, or call us. Where required, we will verify your identity before acting on a request. Contact for privacy matters: {legalConfig.privacyOfficerContact}.</span>,
  ] },
  { title: "Policy Updates", body: [
    "We may update this policy from time to time. The “Last updated” date at the top shows the latest revision. Material changes will be posted on this page.",
  ] },
  { title: "Contact Details", body: [
    `${legalConfig.legalEntityName}, doing business as ${businessConfig.name}. Website: ${businessConfig.domain}. Use the contact details at the bottom of this page.`,
  ] },
];

export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy" intro="How we handle personal information, written to match what this Website actually does." sections={sections} />;
}
