import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { company } from "@/config/company";
import { contactChannels, mailtoLink, whatsappLink } from "@/lib/contact";
import { ogImage, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { brandLogos } from "@/data/brand-logos";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `Software Development Company in ${company.location.city} | ${company.name}`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.founder }],
  creator: company.name,
  publisher: company.name,
  keywords: [
    "software development company in Pune",
    "IT company in Pune",
    "website development company Pune",
    "web application development Pune",
    "custom software development Pune",
    "ERP software development Pune",
    "CRM software development Pune",
    "mobile app development Pune",
    "SaaS development India",
    "AI development services Pune",
    "business automation services India",
    "ERPNext development India",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    title: `Software Development Company in ${company.location.city} | ${company.name}`,
    description: company.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Software Development Company in ${company.location.city} | ${company.name}`,
    description: company.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#081426",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const serviceLinks = services.map((s) => ({ title: s.title, href: `/services/${s.slug}/`, icon: s.icon }));
  const solutionLinks = solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}/`, icon: s.icon }));

  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <MotionProvider>
          <Header services={serviceLinks} solutions={solutionLinks} />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact
            whatsappHref={whatsappLink(`Hello ${company.name}, I would like to make an enquiry about your services.`)}
            phoneHref={contactChannels.phoneHref}
            emailHref={mailtoLink(`Project enquiry for ${company.name}`)}
            whatsappIconPath={brandLogos.whatsapp.path}
          />
        </MotionProvider>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
