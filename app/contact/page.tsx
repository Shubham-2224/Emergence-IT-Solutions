import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/config/company";
import { contactChannels, mailtoLink, whatsappLink } from "@/lib/contact";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { brandLogos } from "@/data/brand-logos";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us — Get a Free Quote",
  description:
    "Contact Emergence IT Solutions in Pune for website development, custom software, ERP, CRM, AI and automation. Share your requirements for a free project quote.",
  path: "/contact/",
  keywords: ["contact software company Pune", "get a free quote software development", "website development company Pune"],
});

export default function ContactPage() {
  const details = [
    { icon: MapPin, label: "Location", value: company.location.display, href: "" },
    { icon: Globe, label: "Service area", value: `Serving ${company.serviceArea}`, href: "" },
    contactChannels.email && { icon: Mail, label: "Email", value: contactChannels.email, href: mailtoLink() },
    contactChannels.phone && { icon: Phone, label: "Phone", value: contactChannels.phone, href: contactChannels.phoneHref },
    contactChannels.whatsapp && { icon: MessageCircle, label: "WhatsApp", value: contactChannels.whatsapp, href: whatsappLink(), external: true },
    company.contact.hours && { icon: Clock, label: "Working hours", value: company.contact.hours, href: "" },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href: string; external?: boolean }[];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s Discuss Your <span className="text-gradient">Next Project</span>
          </>
        }
        description="Tell us about your idea or business challenge. Fill in the enquiry form and send it to us on WhatsApp or by email, and we will get back to you to discuss your requirements."
        crumbs={[{ name: "Contact Us", href: "/contact/" }]}
      />

      <section className="section bg-surface">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <Reveal className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-electric/40 blur-3xl" aria-hidden="true" />
              <h2 className="relative text-2xl font-bold">{company.name}</h2>
              <p className="relative mt-2 text-sm text-slate-300">{company.tagline}</p>
              <ul className="relative mt-8 space-y-6">
                {details.map((d) => (
                  <li key={d.label} className="flex gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky">
                      <d.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{d.label}</p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="mt-1 block break-words font-medium text-white hover:text-sky"
                          {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-medium text-white">{d.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <h2 className="text-lg font-bold text-ink">How the enquiry works</h2>
              <ol className="mt-5 space-y-4 text-sm text-slate-700">
                {[
                  "Fill in the form with your project details.",
                  contactChannels.whatsapp
                    ? "Submitting the form opens WhatsApp with your details formatted as an enquiry."
                    : "Submitting the form prepares a formatted enquiry message for you to review.",
                  contactChannels.whatsapp
                    ? "Review the message in WhatsApp and press Send to complete your enquiry."
                    : `Send it to us via ${contactChannels.email ? "email" : "the contact options shown"}. Your enquiry is only complete once you press send.`,
                  "We reply to discuss your requirements and next steps.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric/10 text-xs font-bold text-electric">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_60px_-35px_rgb(8_20_38/0.3)] sm:p-10">
            <div id="enquiry" className="scroll-mt-28">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">Project Enquiry</h2>
              <p className="mt-2 text-muted">Share a few details and get a free, no-obligation quote.</p>
            </div>
            <div className="mt-8">
              <EnquiryForm
                companyName={company.name}
                serviceOptions={services.map((s) => s.title)}
                solutionOptions={solutions.map((s) => s.title)}
                whatsappDigits={contactChannels.whatsappDigits}
                email={contactChannels.email}
                whatsappIconPath={brandLogos.whatsapp.path}
              />
            </div>
          </Reveal>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact/"),
          name: `Contact ${company.name}`,
          about: { "@id": `${company.siteUrl}/#organization` },
        }}
      />
    </>
  );
}
