export interface HelpArticle {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
}

export const helpCategories = [
  { id: "shopping-basics", name: "Shopping Basics", icon: "ShoppingBag", blurb: "General online shopping processes and navigation." },
  { id: "order-information", name: "Order Information", icon: "ClipboardList", blurb: "Where order details are commonly found." },
  { id: "delivery-information", name: "Delivery Information", icon: "Package", blurb: "Shipment and delivery information resources." },
  { id: "account-safety", name: "Account Safety", icon: "ShieldCheck", blurb: "Protecting your accounts and personal details." },
  { id: "helpdesk-information", name: "Helpdesk Information", icon: "LifeBuoy", blurb: "What our independent service does and does not do." },
] as const;

const reminder = "Reminder: Shopping Helpdesk is independent and cannot access your accounts or orders. Questions about a specific order must go to the seller or marketplace involved.";

export const helpArticles: HelpArticle[] = [
  {
    slug: "understanding-online-shopping-processes",
    title: "Understanding Online Shopping Processes",
    category: "Shopping Basics",
    summary: "A plain-language overview of how online purchases generally work.",
    body: [
      "Most online purchases follow a similar pattern: you browse or search, choose an item, review a cart or summary, provide delivery and payment details, and receive some form of confirmation.",
      "Each seller or marketplace organizes these steps differently, and the wording of screens varies. If a step is unclear, the seller's own help or policy pages are the most reliable place to confirm how that particular seller works.",
      "Before confirming any purchase, take a moment to read the summary screen. It usually lists the item, quantity, price, delivery details and any applicable terms.",
      reminder,
    ],
  },
  {
    slug: "general-purchase-navigation",
    title: "General Purchase Navigation",
    category: "Shopping Basics",
    summary: "How to find your way around a typical shopping website or app.",
    body: [
      "Shopping websites commonly place account features, order history, help pages and policies in a header menu, a footer or an account area. Looking in each of these places usually locates what you need.",
      "Search boxes inside help sections can be a quick way to find a topic. Using simple keywords such as the topic you are interested in often works better than a long sentence.",
      reminder,
    ],
  },
  {
    slug: "finding-shopping-information-resources",
    title: "Finding Shopping Information Resources",
    category: "Shopping Basics",
    summary: "Where sellers and marketplaces usually publish help and policy information.",
    body: [
      "Sellers and marketplaces typically publish help pages, policy documents and contact options on their own websites or apps. These are the authoritative sources for questions about that seller.",
      "When searching for a resource, look for sections labeled help, support, policies, shipping information or contact. Be cautious of search results or messages that look like help pages but are not on the seller's own website.",
      reminder,
    ],
  },
  {
    slug: "understanding-common-shopping-procedures",
    title: "Understanding Common Shopping Procedures",
    category: "Shopping Basics",
    summary: "An introduction to terms and procedures that appear in many online purchases.",
    body: [
      "Terms such as order confirmation, receipt, tracking reference and return policy appear across many shopping websites, though their exact meaning can differ by seller.",
      "An order confirmation generally acknowledges that an order was placed. A receipt generally records the payment details. A tracking reference is generally issued once an order is handed to a carrier.",
      "Always rely on the seller's own definitions and policies for how these terms apply to your purchase.",
      reminder,
    ],
  },
  {
    slug: "where-to-find-order-information",
    title: "Where to Find Order Information",
    category: "Order Information",
    summary: "Common places to look for the details of a purchase you made.",
    body: [
      "Order details are commonly found in three places: the confirmation message sent after purchase, the order history section of your own account, and any receipt provided by the seller.",
      "If you cannot find a confirmation message, check the folders of the email address you used when purchasing, including spam or junk folders.",
      "Only you can view your own account. Shopping Helpdesk cannot see or retrieve your order information.",
    ],
  },
  {
    slug: "understanding-purchase-confirmations",
    title: "Understanding Purchase Confirmations",
    category: "Order Information",
    summary: "What a purchase confirmation usually tells you.",
    body: [
      "A purchase confirmation commonly includes an order reference, a list of items, a price summary, delivery details and a way to contact the seller.",
      "Keep confirmations until your purchase is complete and any return or warranty period has passed.",
      "Be careful with unexpected messages claiming to be confirmations for purchases you do not recognize. Do not click links in those messages; instead, check your own account directly.",
    ],
  },
  {
    slug: "locating-relevant-order-resources",
    title: "Locating Relevant Order Resources",
    category: "Order Information",
    summary: "Finding the right place to take a question about an order.",
    body: [
      "Questions about a specific order are normally handled by the seller or marketplace where it was placed. Their contact options are usually in the order details page or the help section.",
      "Having your order reference and a short description of your question ready can make that conversation clearer. Do not share passwords or verification codes with anyone.",
      reminder,
    ],
  },
  {
    slug: "common-order-information-questions",
    title: "Common Order Information Questions",
    category: "Order Information",
    summary: "Short answers to frequent questions about finding and understanding orders.",
    body: [
      "Where is my confirmation? Check the email address used at purchase, including spam folders, and the order history in your own account.",
      "Can Shopping Helpdesk change my order? No. Changes and cancellations are handled by the seller or marketplace.",
      "Who decides about my order? The seller or marketplace, under their published policies.",
    ],
  },
  {
    slug: "understanding-delivery-information",
    title: "Understanding Delivery Information",
    category: "Delivery Information",
    summary: "How delivery estimates and shipment details are generally presented.",
    body: [
      "Delivery information usually includes an estimated delivery window, a carrier name and a tracking reference once the order has shipped.",
      "Estimates are provided by sellers and carriers and may change. The seller's shipping policy explains how estimates are determined and what to do if a delivery is delayed.",
      reminder,
    ],
  },
  {
    slug: "finding-shipment-resources",
    title: "Finding Shipment Resources",
    category: "Delivery Information",
    summary: "Where shipment information is typically published.",
    body: [
      "Shipment notifications from the seller commonly include a link to the carrier's tracking page. The carrier's own website is the best source for the current status of a shipment.",
      "If a link in a message looks unfamiliar, open the carrier's website directly rather than following the link.",
    ],
  },
  {
    slug: "locating-delivery-updates",
    title: "Locating Delivery Updates",
    category: "Delivery Information",
    summary: "How to check for updates on an order that has shipped.",
    body: [
      "Delivery updates are normally available through the tracking reference provided by the seller, through your own account's order details, or through notifications you opted into.",
      "Shopping Helpdesk cannot track or locate packages and has no control over carriers.",
    ],
  },
  {
    slug: "common-delivery-questions",
    title: "Common Delivery Questions",
    category: "Delivery Information",
    summary: "Short answers to frequent questions about deliveries.",
    body: [
      "Who should I contact about a late delivery? Usually the seller first, then the carrier if the seller directs you to them.",
      "Can Shopping Helpdesk redirect or expedite a package? No. We have no control over deliveries.",
      "Why does tracking show no updates? Updates can lag behind the physical movement of a package. The carrier or seller can explain what is normal for a given shipment.",
    ],
  },
  {
    slug: "protecting-your-shopping-account",
    title: "Protecting Your Shopping Account",
    category: "Account Safety",
    summary: "Practical habits that help keep a shopping account secure.",
    body: [
      "Use a strong, unique password for each shopping account, and consider a password manager. Turn on any extra sign-in protection the service offers.",
      "Sign in by typing the website address yourself or using a bookmark rather than following links in unexpected messages.",
      "Review your account's order history and saved payment methods periodically, and report anything unfamiliar to the seller or your payment provider.",
    ],
  },
  {
    slug: "why-you-should-never-share-passwords",
    title: "Why You Should Never Share Passwords",
    category: "Account Safety",
    summary: "Passwords are for you alone, and no legitimate helper needs them.",
    body: [
      "A password gives full access to an account, including saved addresses and payment methods. Anyone who has it can act as you.",
      "Shopping Helpdesk will never ask for your passwords. If anyone asks for one, even someone claiming to help, decline.",
    ],
  },
  {
    slug: "understanding-verification-codes",
    title: "Understanding Verification Codes",
    category: "Account Safety",
    summary: "One-time codes confirm it is really you. Keep them private.",
    body: [
      "A one-time verification code is sent to confirm a sign-in or a sensitive action. It works like a temporary key.",
      "Never read a code aloud or type it into a message for someone else. We will never request a verification code.",
    ],
  },
  {
    slug: "safe-online-shopping-practices",
    title: "Safe Online Shopping Practices",
    category: "Account Safety",
    summary: "A checklist for shopping online with more confidence.",
    body: [
      "Check that the website address is correct before entering any details. Be wary of deals that seem unrealistic, and of messages that create pressure to act quickly.",
      "Use payment methods that give you dispute options, keep your devices updated, and keep records of purchases.",
      "Do not share passwords, verification codes or full payment card details with anyone, including in messages to us.",
    ],
  },
  {
    slug: "about-shopping-helpdesk",
    title: "About Shopping Helpdesk",
    category: "Helpdesk Information",
    summary: "Who we are and how we are positioned.",
    body: [
      "Shopping Helpdesk is an independent consumer assistance service providing general guidance on common online shopping questions.",
      "We are not a retailer, marketplace or official customer support department, and we are not affiliated with any of them.",
    ],
  },
  {
    slug: "what-our-assistance-includes",
    title: "What Our Assistance Includes",
    category: "Helpdesk Information",
    summary: "The kinds of general guidance we can offer.",
    body: [
      "We can offer general online shopping guidance, help locating relevant information resources, explanations of purchase-related procedures, pointers to where order and delivery information is commonly found and general marketplace navigation guidance.",
    ],
  },
  {
    slug: "what-our-assistance-does-not-include",
    title: "What Our Assistance Does Not Include",
    category: "Helpdesk Information",
    summary: "The things we cannot do, stated plainly.",
    body: [
      "We cannot access third-party shopping accounts, request or use account passwords, process payments, issue refunds, cancel or modify purchases, control deliveries or override seller or marketplace decisions.",
      "We cannot guarantee any outcome. Our assistance is informational.",
    ],
  },
  {
    slug: "how-to-contact-our-team",
    title: "How to Contact Our Team",
    category: "Helpdesk Information",
    summary: "Ways to reach Shopping Helpdesk.",
    body: [
      "You can send an inquiry using the form on our Contact page or use the telephone number published on the site.",
      "Please do not include passwords, one-time verification codes, payment card information or sensitive account credentials in any message.",
    ],
  },
];

export const articleBySlug = (slug: string) => helpArticles.find((a) => a.slug === slug);
export const categoryIdFor = (name: string) => helpCategories.find((c) => c.name === name)?.id;
