import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleAlert, CircleCheck, Info, Settings2 } from "lucide-react";
import { getSolution, solutions } from "@/data/solutions";
import { getService } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, IconBadge } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMetadata({
    title: `${solution.title} Development`,
    description: solution.metaDescription,
    path: `/solutions/${solution.slug}/`,
    keywords: solution.keywords,
  });
}

export default async function SolutionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedServices = solution.relatedServices.map(getService).filter((s) => s !== undefined);
  const relatedIndustries = solution.industries.map(getIndustry).filter((s) => s !== undefined);
  const enquiry = encodeURIComponent(solution.title);
  const demoHref = `/contact/?solution=${enquiry}&type=demo#enquiry`;
  const quoteHref = `/contact/?solution=${enquiry}#enquiry`;
  const others = solutions.filter((s) => s.slug !== solution.slug);

  return (
    <>
      <PageHero
        eyebrow={solution.title}
        title={solution.headline}
        description={solution.summary}
        crumbs={[
          { name: "Solutions", href: "/solutions/" },
          { name: solution.title, href: `/solutions/${solution.slug}/` },
        ]}
      >
        <ButtonLink href={demoHref} arrow>
          Request a Demo
        </ButtonLink>
        <ButtonLink href={quoteHref} variant="ghost-dark">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <div className="bg-surface">
        <div className="container-x pt-10">
          <p className="mx-auto flex max-w-4xl gap-3 rounded-2xl border border-electric/20 bg-electric/5 p-4 text-sm leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
            <span>
              <strong className="text-ink">Customizable development solution:</strong> we design and build this software for your business and
              tailor it to your processes. It is not a pre-packaged product, and the preview below uses illustrative sample data.
            </span>
          </p>
        </div>
      </div>

      {/* Challenges */}
      <section className="section bg-surface !pt-14">
        <div className="container-x">
          <SectionHeading eyebrow="Business Challenges" title="Common Problems We Solve" />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solution.challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="card p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <CircleAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solution + preview */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading align="left" eyebrow="Proposed Solution" title={`A ${solution.title} Built Around Your Business`} />
            <Reveal delay={0.1} className="mt-6 space-y-4 leading-relaxed text-muted">
              {solution.solution.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative">
            <div className="absolute inset-0 rounded-[2rem] sm:-inset-6 bg-gradient-to-br from-electric/15 via-sky/10 to-transparent blur-2xl" aria-hidden="true" />
            <div className="relative">
              <DashboardPreview preview={solution.preview} icon={solution.icon} appName={solution.title} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Core Features" title="Features Your System Can Include" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solution.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.05} className="card card-hover p-6">
                <CircleCheck className="h-6 w-6 text-electric" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Customization + Benefits */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-navy p-8 text-white sm:p-10">
            <div className="flex items-center gap-3">
              <Settings2 className="h-6 w-6 text-sky" aria-hidden="true" />
              <h2 className="text-2xl font-bold">Available Customization</h2>
            </div>
            <ul className="mt-7 space-y-4">
              {solution.customization.map((c) => (
                <li key={c} className="flex gap-3 text-slate-300">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-slate-200 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">Business Benefits</h2>
            <ul className="mt-7 space-y-6">
              {solution.benefits.map((b) => (
                <li key={b.title}>
                  <h3 className="flex items-center gap-2.5 text-base font-bold text-ink">
                    <span className="h-2 w-2 rounded-full bg-electric" aria-hidden="true" />
                    {b.title}
                  </h3>
                  <p className="mt-1.5 pl-4.5 text-sm leading-relaxed text-muted">{b.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Related links */}
      <section className="section bg-surface">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-xl font-bold text-ink">Related Services</h2>
            <ul className="mt-5 space-y-2">
              {relatedServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="flex items-center gap-3 rounded-xl bg-white p-3 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition-colors hover:text-electric hover:ring-electric/40">
                    <IconBadge name={s.icon} size="sm" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Industries</h2>
            <ul className="mt-5 space-y-2">
              {relatedIndustries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/#${ind.slug}`} className="flex items-center gap-3 rounded-xl bg-white p-3 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition-colors hover:text-electric hover:ring-electric/40">
                    <IconBadge name={ind.icon} size="sm" />
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Other Solutions</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}/`} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-electric hover:text-electric">
                    <Icon name={s.icon} className="h-3.5 w-3.5" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection
        title={`Let's Build Your ${solution.title}`}
        description="Request a walkthrough of how the system could work for your business, or ask for a development quote based on your requirements."
        primary={{ label: "Request a Demo", href: demoHref }}
        secondary={{ label: "Request a Quote", href: quoteHref }}
      />
      <JsonLd data={serviceJsonLd({ name: `${solution.title} Development`, description: solution.metaDescription, path: `/solutions/${solution.slug}/`, type: "Custom software development" })} />
    </>
  );
}
