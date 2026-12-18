export interface Service {
  slug: string;
  title: string;
  icon: "ShoppingBag" | "ClipboardList" | "Package" | "CreditCard" | "Compass" | "Headset";
  short: string;
  covers: string;
  inquiries: string[];
  youLocate: string[];
  limits: string[];
}

export const services: Service[] = [
  {
    slug: "shopping-process-guidance",
    title: "Shopping Process Guidance",
    icon: "ShoppingBag",
    short: "Understand common online shopping procedures and the steps involved in navigating purchases.",
    covers:
      "General explanations of how online shopping typically works, from browsing and comparing items to checkout and post-purchase steps. We describe common processes in plain language so you know what to look for.",
    inquiries: [
      "What are the usual steps between choosing an item and receiving a confirmation?",
      "How do online checkout and review screens generally work?",
      "Where do shoppers commonly find policy and help pages on a shopping website?",
    ],
    youLocate: ["The website or app you used for your purchase", "Any confirmation message you received", "The policy or help pages published by the seller"],
    limits: ["We do not complete purchases for you", "We cannot see or change what is on your shopping account", "Guidance is general and not specific to any seller's internal systems"],
  },
  {
    slug: "order-information-assistance",
    title: "Order Information Assistance",
    icon: "ClipboardList",
    short: "Learn where to find relevant order details and understand common purchase-related information.",
    covers:
      "Help understanding where order details are commonly kept and what typical order information means, such as confirmation messages, order summaries and receipts.",
    inquiries: [
      "Where is order information usually found after a purchase?",
      "What does a typical purchase confirmation contain?",
      "How can I tell which message or page holds my order details?",
    ],
    youLocate: ["Your order confirmation email or message", "Your order history inside your own account", "Receipts or summaries from the seller"],
    limits: ["We cannot look up, retrieve or verify your order", "We cannot modify or cancel an order", "Only the seller can answer questions about a specific order's status"],
  },
  {
    slug: "delivery-information-guidance",
    title: "Delivery Information Guidance",
    icon: "Package",
    short: "Find relevant resources for understanding delivery information and shipment-related procedures.",
    covers:
      "General explanations of delivery and shipment information, such as tracking references, delivery estimates and where carriers and sellers usually publish updates.",
    inquiries: [
      "What is a tracking reference and where does it normally appear?",
      "How do delivery estimates generally work?",
      "Who is usually the right contact for a shipment question: the seller or the carrier?",
    ],
    youLocate: ["Your shipment or tracking notification", "The carrier's own tracking page", "The seller's delivery policy"],
    limits: ["We cannot track, redirect, expedite or locate a package", "We have no control over carriers or deliveries", "We cannot confirm delivery dates"],
  },
  {
    slug: "purchase-process-guidance",
    title: "Purchase Process Guidance",
    icon: "CreditCard",
    short: "Get guidance on common purchase processes and online shopping navigation.",
    covers:
      "General information on how purchases are typically structured online, including what review screens, confirmations and receipts usually show, and good practices for safe checkout.",
    inquiries: [
      "What should I review before confirming an online purchase?",
      "What is the difference between an order confirmation and a receipt?",
      "What are safe practices when entering payment details on a shopping website?",
    ],
    youLocate: ["The checkout and receipt information from your purchase", "Your payment provider's own statements", "The seller's published purchase terms"],
    limits: ["We do not process or handle payments", "We do not issue refunds", "We never ask for full card numbers, passwords or verification codes"],
  },
  {
    slug: "marketplace-navigation",
    title: "Marketplace Navigation",
    icon: "Compass",
    short: "Understand how to navigate online marketplaces and locate relevant help resources.",
    covers:
      "General orientation for online marketplaces, including how marketplaces commonly separate seller information, help pages and account areas, and how to find the appropriate help resource for a question.",
    inquiries: [
      "How do I tell whether a question is for the marketplace or for an individual seller?",
      "Where do marketplaces usually keep their help and policy pages?",
      "How do I find my own account's order history and messages?",
    ],
    youLocate: ["The help or contact section of the marketplace you used", "The seller's profile or policy information", "Your own account's order and message areas"],
    limits: ["We do not represent any marketplace or seller", "We cannot access your marketplace account", "We cannot override a marketplace or seller decision"],
  },
  {
    slug: "general-shopping-inquiries",
    title: "General Shopping Inquiries",
    icon: "Headset",
    short: "Get independent guidance for common consumer questions relating to online shopping.",
    covers:
      "A place to ask general, non-account-specific questions about online shopping when your question does not fit another category. We will tell you plainly if it is outside what we can help with.",
    inquiries: [
      "I am not sure where to start. Which resource fits my question?",
      "Can you explain a shopping term or process I have seen?",
      "Is my question something your helpdesk can help with?",
    ],
    youLocate: ["A short description of your question", "Any general details you are comfortable sharing, excluding sensitive information"],
    limits: ["We cannot guarantee any particular outcome", "We do not provide legal, financial or investment advice", "Some questions can only be answered by the seller or provider involved"],
  },
];

export const serviceByTitle = (title: string) => services.find((s) => s.title === title);
