import { company } from "@/config/company";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());

/** Digits only, keeping the country code. Returns "" when the number is not plausible. */
export function normalizePhone(value: string): string {
  const digits = value.replace(/[^\d]/g, "");
  return digits.length >= 10 && digits.length <= 15 ? digits : "";
}

const email = isValidEmail(company.contact.email) ? company.contact.email.trim() : "";
const phoneDigits = normalizePhone(company.contact.phone);
const whatsappDigits = normalizePhone(company.contact.whatsapp);

/** Only contact methods with valid values are exposed to the UI. */
export const contactChannels = {
  email,
  phone: phoneDigits ? company.contact.phone.trim() : "",
  phoneHref: phoneDigits ? `tel:+${phoneDigits}` : "",
  whatsapp: whatsappDigits ? company.contact.whatsapp.trim() : "",
  whatsappDigits,
  hasAny: Boolean(email || phoneDigits || whatsappDigits),
};

export function whatsappLink(message?: string): string {
  if (!whatsappDigits) return "";
  const base = `https://wa.me/${whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(subject?: string, body?: string): string {
  if (!email) return "";
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}${params.length ? `?${params.join("&")}` : ""}`;
}

export const socialLinks = (
  Object.entries(company.social) as [keyof typeof company.social, string][]
)
  .filter(([, url]) => /^https?:\/\/\S+$/.test(url))
  .map(([network, url]) => ({ network, url }));
