export interface Faq { q: string; a: string }
export interface FaqGroup { group: string; items: Faq[] }

export const faqGroups: FaqGroup[] = [
  {
    group: "General",
    items: [
      { q: "What is Shopping Helpdesk?", a: "Shopping Helpdesk is an independently operated consumer assistance service. We provide general guidance on common online shopping questions, such as understanding purchase processes, finding order information resources and locating delivery information channels." },
      { q: "What services do you provide?", a: "We provide shopping process guidance, order information assistance, delivery information guidance, purchase process guidance, marketplace navigation and general shopping inquiry support. All assistance is informational. See the Services page for details and limitations." },
      { q: "Who operates Shopping Helpdesk?", a: "Shopping Helpdesk is operated as an independent third-party business. Verified business details are published on our Contact page as they are confirmed." },
      { q: "Are you affiliated with retailers?", a: "No. Shopping Helpdesk is not affiliated with, endorsed by, sponsored by or officially connected to any retailer, marketplace or shopping platform, and we are not an official customer support department." },
      { q: "Is Shopping Helpdesk an official retailer support service?", a: "No. We are an independent assistance service. We do not operate, represent or act on behalf of any retailer or online marketplace." },
      { q: "What types of assistance are available?", a: "General guidance on shopping procedures, locating order and delivery information resources, understanding purchase-related information and navigating online marketplaces." },
    ],
  },
  {
    group: "Shopping Assistance",
    items: [
      { q: "Can you help me understand shopping procedures?", a: "Yes. We can explain, in general terms, how common online shopping and checkout procedures work and where relevant information is usually published." },
      { q: "Can you guide me in locating purchase information?", a: "Yes. We can point you to the kinds of places purchase information is usually found, such as confirmation messages, receipts and your own account's order history. We cannot look up your order for you." },
      { q: "Can you help me find delivery information?", a: "We can explain where delivery and tracking information is commonly published and who is usually the right contact. We cannot track, redirect or control any delivery." },
      { q: "Can you provide general shopping navigation guidance?", a: "Yes. We can explain how online marketplaces and shopping websites commonly organize their help resources so you can find the right place to ask your question." },
    ],
  },
  {
    group: "Account and Transactions",
    items: [
      { q: "Can you access my shopping account?", a: "No. We do not access, log in to or view third-party shopping accounts." },
      { q: "Can you change my order?", a: "No. We cannot modify orders. Changes can only be made through the seller or marketplace where the order was placed." },
      { q: "Can you process refunds?", a: "No. We do not issue or process refunds. Refund decisions rest with the seller, marketplace or payment provider involved." },
      { q: "Can you cancel a purchase?", a: "No. We cannot cancel purchases. Cancellation requests must go to the seller or marketplace." },
      { q: "Can you process payments?", a: "No. We do not process, collect or handle payments of any kind." },
      { q: "Can you guarantee a particular shopping outcome?", a: "No. Our assistance is informational. We cannot guarantee any outcome, because decisions about orders, deliveries and refunds belong to third parties." },
      { q: "Can you issue refunds or cancel purchases?", a: "No. We cannot issue refunds, cancel purchases, change orders or control deliveries." },
    ],
  },
  {
    group: "Privacy",
    items: [
      { q: "Do I need to share my password?", a: "Never. We will never ask for your passwords, and you should not share them with anyone." },
      { q: "Should I share a verification code?", a: "No. One-time verification codes exist to protect your account. We will never ask for one." },
      { q: "Do you need my full payment information?", a: "No. We do not need full payment card details and we ask that you do not send them." },
      { q: "Do I need to share my payment information?", a: "No. Our assistance does not require payment information, so please do not share it." },
      { q: "How can I contact your team?", a: "Use the Contact page to send an inquiry, or use the telephone number published on the site." },
      { q: "Are calls and text messages recorded?", a: "Telephone calls, text messages, chats and other communications started through our advertisements or website may be monitored or recorded by the advertising platform provider, and recordings may be used by that provider, by us or by an approved third party to evaluate and improve quality. By calling or texting, you consent to this. Please do not share health information, passwords, verification codes or payment details." },
      { q: "How is contact form information handled?", a: "Information you submit is used to respond to your inquiry. See our Privacy Policy for details on use, sharing and retention." },
    ],
  },
];

export const homeFaqQuestions = [
  "What is Shopping Helpdesk?",
  "Is Shopping Helpdesk an official retailer support service?",
  "What types of assistance are available?",
  "Can you access my shopping account?",
  "Can you issue refunds or cancel purchases?",
  "Do I need to share my payment information?",
  "How can I contact your team?",
  "Can you guarantee a particular shopping outcome?",
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.items);
export const homeFaqs: Faq[] = homeFaqQuestions.map((q) => allFaqs.find((f) => f.q === q)!).filter(Boolean);
