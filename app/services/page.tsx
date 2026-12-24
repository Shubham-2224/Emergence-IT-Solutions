import { services } from "@/data/services";
import type { Service } from "@/data/types";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/Cards";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development Services in Pune, India",
  description:
    "Website development, custom software, SaaS, ERP, CRM, mobile apps, AI, generative AI, business automation, cloud and data services from Emergence IT Solutions, Pune.",
  path: "/services/",
  keywords: ["software development services", "website development company Pune", "custom software development India", "AI development services"],
});

const groups: { key: Service["group"]; title: string; description: string }[] = [
  { key: "Build", title: "Build & Engineer", description: "Websites, applications, mobile apps, APIs and cloud infrastructure." },
  { key: "Platform", title: "Business Platforms", description: "SaaS products, ERP, CRM and business management systems." },
  { key: "Intelligence", title: "AI, Data & Automation", description: "Machine learning, generative AI, automation and analytics." },
  { key: "Experience", title: "Design & Support", description: "User experience design and long-term maintenance." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            End-to-End Software Development <span className="text-gradient">Services</span>
          </>
        }
        description="We design, build, deploy and support digital solutions for startups, small businesses and growing enterprises, from a single landing page to complete ERP and AI systems."
        crumbs={[{ name: "Services", href: "/services/" }]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Get a Free Quote
        </ButtonLink>
        <ButtonLink href="/solutions/" variant="ghost-dark">
          View Business Solutions
        </ButtonLink>
      </PageHero>

      {groups.map((g, gi) => {
        const items = services.filter((s) => s.group === g.key);
        if (!items.length) return null;
        return (
          <section key={g.key} className={`section ${gi % 2 ? "bg-surface" : "bg-white"}`} id={g.key.toLowerCase()}>
            <div className="container-x">
              <SectionHeading align="left" eyebrow={`0${gi + 1} · ${g.key}`} title={g.title} description={g.description} />
              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s, i) => (
                  <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                    <ServiceCard service={s} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <ProcessSteps />
      <CtaSection />
    </>
  );
}
