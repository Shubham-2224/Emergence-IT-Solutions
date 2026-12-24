import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Globe } from "lucide-react";
import { company } from "@/config/company";
import { contactChannels, socialLinks, whatsappLink } from "@/lib/contact";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyrightYear } from "./CopyrightYear";

const quickLinks = [
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Solutions", href: "/solutions/" },
  { label: "AI & Automation", href: "/automation/" },
  { label: "Industries", href: "/industries/" },
  { label: "Technologies", href: "/technologies/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Get a Free Quote", href: "/contact/#enquiry" },
];

function FooterList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-slate-400 transition-colors hover:text-sky">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-electric/10 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative pb-28 pt-16 sm:pb-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.3fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
              {company.name} is a software development company in {company.location.city}, India, building websites, custom software, ERP
              and CRM systems, AI solutions and business automation for growing businesses.
            </p>
            <p className="mt-5 font-display text-sm font-semibold tracking-wide text-sky">{company.tagline}</p>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {socialLinks.map((s) => (
                  <SocialIcon key={s.network} network={s.network} url={s.url} />
                ))}
              </div>
            )}
          </div>

          <FooterList title="Quick Links" links={quickLinks} />
          <FooterList
            title="Services"
            links={services.slice(0, 8).map((s) => ({ label: s.title, href: `/services/${s.slug}/` }))}
          />
          <FooterList
            title="Solutions"
            links={solutions.slice(0, 8).map((s) => ({ label: s.title, href: `/solutions/${s.slug}/` }))}
          />

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                <span className="text-slate-400">{company.location.display}</span>
              </li>
              <li className="flex gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                <span className="text-slate-400">Serving {company.serviceArea}</span>
              </li>
              {contactChannels.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <a href={`mailto:${contactChannels.email}`} className="break-all text-slate-400 hover:text-sky">
                    {contactChannels.email}
                  </a>
                </li>
              )}
              {contactChannels.phone && (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <a href={contactChannels.phoneHref} className="text-slate-400 hover:text-sky">
                    {contactChannels.phone}
                  </a>
                </li>
              )}
              {contactChannels.whatsapp && (
                <li className="flex gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky">
                    WhatsApp: {contactChannels.whatsapp}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {company.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy/" className="hover:text-sky">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-sky">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
