import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyGrid } from "@/components/sections/TechnologyGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal } from "@/components/ui/Reveal";
import { IconBadge } from "@/components/ui/Icon";
import { pageMetadata } from "@/lib/seo";
import type { IconName } from "@/lib/icons";

export const metadata = pageMetadata({
  title: "Technologies We Use",
  description:
    "Our technology stack: React, Next.js, TypeScript, Python, FastAPI, Django, Node.js, Frappe, ERPNext, PostgreSQL, OpenAI, LangChain, Docker, AWS and more.",
  path: "/technologies/",
  keywords: ["Python development services", "Next.js development", "ERPNext development services", "AI development services"],
});

const principles: { icon: IconName; title: string; description: string }[] = [
  { icon: "Target", title: "Fit for purpose", description: "We choose technology based on your requirements, not trends." },
  { icon: "ShieldCheck", title: "Secure & supported", description: "Mature, actively maintained tools with strong security track records." },
  { icon: "Gauge", title: "Performance first", description: "Fast load times and efficient backends for a better user experience." },
  { icon: "RefreshCw", title: "Easy to maintain", description: "Popular, well-documented stacks that any skilled developer can work with." },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologies"
        title={
          <>
            Modern Technology Stack for <span className="text-gradient">Reliable Software</span>
          </>
        }
        description="We work with proven frontend, backend, database, AI, cloud and business platforms to build software that is fast, secure and easy to maintain."
        crumbs={[{ name: "Technologies", href: "/technologies/" }]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Discuss Your Project
        </ButtonLink>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Our Stack" title="Technologies by Category" description="These represent our development service capabilities." />
          <div className="mt-14">
            <TechnologyGrid detailed />
          </div>
          <p className="mt-10 text-center text-xs text-slate-500">
            All product names, logos and brands are property of their respective owners and are used for identification purposes only.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="How We Choose" title="Our Technology Principles" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="card card-hover p-6">
                <IconBadge name={p.icon} />
                <h3 className="mt-5 text-base font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
