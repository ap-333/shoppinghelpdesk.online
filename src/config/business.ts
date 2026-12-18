/**
 * Central business configuration.
 * Every phone, email and address reference on the site reads from this file.
 */
export const businessConfig = {
  name: "Shopping Helpdesk",
  domain: "https://shoppinghelpdesk.online",
  /** E.164-style number used for tel: links. Set to "+1 (XXX) XXX-XXXX" style placeholder to disable. */
  phone: "+1 (888) 614-2897",
  /** Text shown to visitors. */
  phoneDisplay: "+1 (888) 614-2897",
  /** Replace with the real address. While it contains "[INSERT", no mailto: link is rendered. */
  email: "contact@shoppinghelpdesk.online",
  /** Replace with a verified business address. Hidden from the site until configured. */
  address: "[INSERT VERIFIED BUSINESS ADDRESS]",
  country: "United States",
  year: 2026,
  tagline: "Your Independent Helpdesk for Online Shopping Questions.",
} as const;

const PLACEHOLDER = /\[INSERT|X{3}/i;

/** True only when a real, complete US number is configured. */
export function isPhoneConfigured(): boolean {
  if (PLACEHOLDER.test(businessConfig.phone)) return false;
  const digits = businessConfig.phone.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("1");
}

/** tel: href, or null while the number is a placeholder. */
export function getPhoneHref(): string | null {
  if (!isPhoneConfigured()) return null;
  return `tel:+${businessConfig.phone.replace(/\D/g, "")}`;
}

export function isEmailConfigured(): boolean {
  return !PLACEHOLDER.test(businessConfig.email) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessConfig.email);
}

export function getEmailHref(): string | null {
  return isEmailConfigured() ? `mailto:${businessConfig.email}` : null;
}

export function isAddressConfigured(): boolean {
  return !PLACEHOLDER.test(businessConfig.address);
}
