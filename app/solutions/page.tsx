import { Info } from "lucide-react";
import { solutions } from "@/data/solutions";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SolutionCard } from "@/components/ui/Cards";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Management Software Solutions",
  description:
    "Customizable CRM, ERP, HRMS, attendance, school, gym, inventory, billing, POS and appointment software developed for your business by Emergence IT Solutions.",
  path: "/solutions/",
  keywords: ["business management software", "CRM software development", "ERP software development", "custom HRMS software"],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Solutions"
        title={
          <>
            Smart Software. <span className="text-gradient">Seamless Operations.</span>
          </>
        }
        description="Management software for sales, operations, HR, education, fitness, retail and manufacturing, developed and customized around your processes instead of forcing you into a rigid off-the-shelf tool."
        crumbs={[{ name: "Solutions", href: "/solutions/" }]}
      >
        <ButtonLink href="/contact/?type=demo#enquiry" arrow>
          Request a Demo
        </ButtonLink>
        <ButtonLink href="/contact/#enquiry" variant="ghost-dark">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="mx-auto flex max-w-4xl gap-4 rounded-2xl border border-electric/20 bg-electric/5 p-5 text-sm leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
            <p>
              <strong className="text-ink">Customizable development solutions.</strong> Each solution below describes software we design and develop
              for your business. Features, workflows, branding and integrations are tailored to your requirements. They are not pre-packaged
              products, and dashboard previews use illustrative sample data.
            </p>
          </Reveal>
          <div className="mt-14">
            <SectionHeading eyebrow="All Solutions" title="Choose a Solution to Explore" />
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Need Software That Fits the Way You Work?"
        description="Tell us about your process and challenges. We will recommend the right modules and share a transparent development estimate."
        primary={{ label: "Request a Quote", href: "/contact/#enquiry" }}
      />
    </>
  );
}
