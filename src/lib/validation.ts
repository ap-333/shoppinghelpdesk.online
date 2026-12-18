export const inquiryCategories = [
  "General Shopping Inquiry",
  "Order Information Guidance",
  "Delivery Information Guidance",
  "Shopping Navigation",
  "General Assistance",
  "Other",
] as const;

export const privacyRequestTypes = [
  "Do Not Sell or Share My Personal Information",
  "Access My Personal Information",
  "Delete My Personal Information",
  "Correct My Personal Information",
  "Other Privacy Request",
] as const;

export type InquiryKind = "contact" | "privacy";

export interface InquiryInput {
  kind: InquiryKind;
  name: string;
  email: string;
  category: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
  startedAt: number;
}

export type FieldErrors = Partial<Record<"name" | "email" | "category" | "message" | "consent", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(input: Partial<InquiryInput>): FieldErrors {
  const errors: FieldErrors = {};
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const message = (input.message ?? "").trim();
  const allowed: readonly string[] = input.kind === "privacy" ? privacyRequestTypes : inquiryCategories;

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 120) errors.name = "Name must be 120 characters or fewer.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";

  if (!input.category || !allowed.includes(input.category)) errors.category = "Please choose an option.";

  if (message.length < 10) errors.message = "Please enter at least 10 characters.";
  else if (message.length > 4000) errors.message = "Message must be 4,000 characters or fewer.";

  if (!input.consent) errors.consent = "Please confirm you have read the Privacy Policy.";
  return errors;
}

/** Light-touch check for the sensitive data we ask visitors not to send. */
export function looksSensitive(message: string): boolean {
  const digitsOnly = message.replace(/[\s-]/g, "");
  if (/\b\d{13,19}\b/.test(digitsOnly)) return true;
  return /\b(password|passcode|verification code|one[- ]time code|otp)\s*(is|:|=)/i.test(message);
}
