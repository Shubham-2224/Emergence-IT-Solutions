import Link from "next/link";
import { industries } from "@/data/industries";
import { getSolution } from "@/data/solutions";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IndustryCard } from "@/components/ui/Cards";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Software and automation for retail, education, healthcare, real estate, manufacturing, logistics, hospitality, fitness, professional services, startups and SMBs.",
  path: "/industries/",
  keywords: ["industry software solutions", "software for small businesses India", "custom software development India"],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Technology Tailored to <span className="text-gradient">Your Industry</span>
          </>
        }
        description="Every industry runs on different workflows, customers and regulations. We design software and automation that fit the realities of your sector."
        crumbs={[{ name: "Industries", href: "/industries/" }]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Discuss Your Requirements
        </ButtonLink>
      </PageHero>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Who We Serve"
            title="How Software and Automation Help Each Industry"
            description="Explore common needs in each sector and how a custom solution can address them."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 3) * 0.05}>
                <IndustryCard industry={ind} detailed>
                  <div className="mt-auto pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Relevant solutions</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {ind.relatedSolutions.map((slug) => {
                        const s = getSolution(slug);
                        return s ? (
                          <li key={slug}>
                            <Link href={`/solutions/${slug}/`} className="inline-block rounded-full bg-electric/10 px-3 py-1 text-xs font-semibold text-electric hover:bg-electric hover:text-white">
                              {s.title}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </IndustryCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Don't See Your Industry?"
        description="We work with businesses of all kinds. Share your workflow and challenges, and we'll suggest a practical software solution."
      />
    </>
  );
}
