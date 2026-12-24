/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EMERGENCE IT SOLUTIONS — CENTRAL CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit this one file to update contact details, social links and the
 *  website URL everywhere on the site.
 *
 *  • Leave a value as an empty string ("") to hide it. Contact buttons,
 *    floating actions and enquiry options only appear for valid values.
 *  • Phone and WhatsApp numbers: include the country code, digits only or
 *    with spaces/plus sign, e.g. "+91 98765 43210".
 *  • siteUrl: your live address without a trailing slash. You can also set
 *    the NEXT_PUBLIC_SITE_URL environment variable in Vercel instead.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const company = {
  name: "Emergence IT Solutions",
  shortName: "EITS",
  tagline: "Innovate. Build. Transform.",
  founder: "Shubham Desai",
  description:
    "Emergence IT Solutions is a software development company in Pune, building websites, custom software, ERP/CRM systems, SaaS and AI automation for businesses across India.",

  /** Public website URL — used for canonical links, sitemap and social previews. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://emergence-it-solutions.vercel.app").replace(/\/+$/, ""),

  location: {
    city: "Pune",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
    display: "Pune, Maharashtra, India",
  },
  serviceArea: "India and international clients",

  contact: {
    /** e.g. "hello@yourdomain.com" */
    email: "emergenceitsolutions@gmail.com",
    /** e.g. "+91 98765 43210" */
    phone: "",
    /** WhatsApp number with country code, e.g. "+91 98765 43210" */
    whatsapp: "+91 73504 29987",
    /** Shown on the contact page, e.g. "Monday – Saturday, 10:00 AM – 7:00 PM IST". Leave empty to hide. */
    hours: "",
  },

  /** Full profile URLs. Leave empty to hide an icon. */
  social: {
    linkedin: "",
    github: "",
    instagram: "",
    x: "",
    facebook: "",
    youtube: "",
  },
} as const;

export type Company = typeof company;
