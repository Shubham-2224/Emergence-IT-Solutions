import { Info } from "lucide-react";
import { projectCategories, projects } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/Cards";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio — Demo Projects & Sample Applications",
  description:
    "Explore original demo concepts by Emergence IT Solutions: business websites, CRM and ERP dashboards, attendance and library systems, AI chatbots and analytics.",
  path: "/portfolio/",
  keywords: ["software development portfolio", "CRM dashboard demo", "ERP demo", "AI chatbot demo"],
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Demo Projects & <span className="text-gradient">Sample Applications</span>
          </>
        }
        description="Original concept demonstrations that show the kind of websites, business software and AI solutions we design and develop."
        crumbs={[{ name: "Portfolio", href: "/portfolio/" }]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Start Your Project
        </ButtonLink>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          <p className="mx-auto mb-12 flex max-w-4xl gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Demonstration projects:</strong> every item on this page is an original concept demo or prototype created to illustrate our
              capabilities. They are not client projects, and previews are illustrative graphics rather than screenshots of client work.
            </span>
          </p>
          <PortfolioGrid
            categories={projectCategories}
            items={projects.map((p) => ({ slug: p.slug, category: p.category, card: <ProjectCard project={p} /> }))}
          />
        </div>
      </section>

      <CtaSection
        title="Have a Project in Mind?"
        description="Whether it resembles one of these demos or is something completely new, we would be glad to discuss your idea."
      />
    </>
  );
}
