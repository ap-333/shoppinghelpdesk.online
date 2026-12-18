import { Band } from "@/components/ui/Band";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHero } from "@/components/ui/PageHero";
import { PhoneCTA } from "@/components/ui/PhoneCTA";
import { card, container } from "@/components/ui/styles";
import { businessConfig, getEmailHref } from "@/config/business";
import { buildMetadata } from "@/lib/seo";
import { CookiePreferencesButton } from "@/components/analytics/Consent";

export const metadata = buildMetadata({
  title: "Do Not Sell or Share My Information | Shopping Helpdesk",
  description: "Submit a privacy request, including a request to opt out of the sale or sharing of personal information, to Shopping Helpdesk.",
  path: "/do-not-sell",
});

export default function DoNotSellPage() {
  const emailHref = getEmailHref();
  return (
    <>
      <PageHero icon="ShieldCheck" title="Do Not Sell or Share My Personal Information" intro="Use this page to make a privacy request about personal information you have provided to Shopping Helpdesk." trail={[{ name: "Do Not Sell or Share My Personal Information", href: "/do-not-sell" }]} />
      <Band tone="rose"><div className={`${container} grid gap-10 py-12 lg:grid-cols-[1fr_24rem]`}>
        <div className="min-w-0 space-y-10 [overflow-wrap:anywhere]">
          <section>
            <h2 className="text-2xl font-semibold text-fg">Your privacy rights</h2>
            <p className="mt-4 text-fg2">Depending on where you live, US state privacy laws may give you rights over your personal information. These can include the right to know what we collect, to access, correct or delete it, and to opt out of its sale or sharing for cross-context behavioral advertising.</p>
            <p className="mt-4 text-fg2">Shopping Helpdesk does not sell personal information for money. If advertising or analytics technologies are enabled on this site, they run only after you accept them, and some laws treat that as “sharing.” You can decline or withdraw consent at any time.</p>
            <p className="mt-4 text-fg2">This page is provided so you can make a request. Applicability of any specific law to our business has not been confirmed, and nothing here is a statement of legal compliance.</p>
            <div className="mt-4"><CookiePreferencesButton className="text-fg underline underline-offset-4" /></div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-fg">Identity verification</h2>
            <p className="mt-4 text-fg2">Where the law requires it, we will verify your request by matching details you provide to information we hold, and may ask for limited additional details. We will not ask for passwords, verification codes, payment card numbers or government ID numbers. You may use an authorized agent where the law allows, and we may ask for proof of authorization.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-fg">Response expectations</h2>
            <p className="mt-4 text-fg2">We will acknowledge and respond to requests within the time required by applicable law. Where no legal period applies, we aim to respond within 45 days, and will tell you if we need more time.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-fg">Privacy contact</h2>
            <p className="mt-4 text-fg2">
              Email: {emailHref ? <a className="underline underline-offset-4" href={emailHref}>{businessConfig.email}</a> : businessConfig.email}. Phone: <PhoneCTA className="!min-h-0 text-fg2" />
            </p>
          </section>
        </div>
        <div className={`${card} h-fit min-w-0 p-6`}>
          <h2 className="mb-5 text-xl font-semibold text-fg">Privacy request form</h2>
          <InquiryForm kind="privacy" />
        </div>
      </div>
    </Band>
      </>
  );
}
