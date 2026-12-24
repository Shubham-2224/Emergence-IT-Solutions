import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { getService, services } from "@/data/services";
import { getSolution } from "@/data/solutions";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, IconBadge } from "@/components/ui/Icon";
import { TechChip } from "@/components/ui/TechBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { SolutionCard } from "@/components/ui/Cards";
import { CtaSection } from "@/components/sections/CtaSection";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} Services`,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.relatedSolutions.map(getSolution).filter((s) => s !== undefined);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.headline}
        description={service.summary}
        crumbs={[
          { name: "Services", href: "/services/" },
          { name: service.title, href: `/services/${service.slug}/` },
        ]}
        aside={
          <div className="relative hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur lg:block">
            <div className="flex items-center gap-4">
              <IconBadge name={service.icon} dark size="lg" />
              <p className="font-display text-lg font-bold">What we deliver</p>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3">
              {service.capabilities.slice(0, 6).map((c) => (
                <li key={c.title} className="flex items-center gap-3 text-sm text-slate-300">
                  <CircleCheck className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  {c.title}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Get a Free Quote
        </ButtonLink>
        <ButtonLink href="#capabilities" variant="ghost-dark">
          View Capabilities
        </ButtonLink>
      </PageHero>

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading align="left" eyebrow="Overview" title={`${service.title} by Emergence IT Solutions`} />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            {service.overview.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-surface" id="capabilities">
        <div className="container-x">
          <SectionHeading
            eyebrow="Capabilities"
            title={`Our ${service.title} Capabilities`}
            description="Every engagement is scoped to your goals. Here is what we can design, build and deliver."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.05} className="card card-hover flex gap-4 p-6">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-electric/10 font-display text-sm font-bold text-electric">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Benefits" title={`Why Invest in ${service.title}?`} />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-navy-700 p-7 text-white">
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-electric/30 blur-2xl" aria-hidden="true" />
                <CircleCheck className="relative h-7 w-7 text-sky" aria-hidden="true" />
                <h3 className="relative mt-5 text-lg font-bold">{b.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-300">{b.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading eyebrow="Our Process" title={`How We Deliver ${service.title}`} />
          <ol className="relative mx-auto mt-14 max-w-4xl space-y-5">
            <span className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-electric via-sky to-transparent sm:left-7" aria-hidden="true" />
            {service.process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.06} className="relative flex gap-5 sm:gap-7">
                <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-electric font-display text-sm font-bold text-white ring-8 ring-surface sm:h-14 sm:w-14">
                  {i + 1}
                </span>
                <div className="card flex-1 p-5 sm:p-6">
                  <h3 className="text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Technologies */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Technologies"
            title="Relevant Technologies"
            description="We select the stack based on your requirements, budget and long-term maintenance needs."
          />
          <Reveal className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {service.technologies.map((t) => (
              <TechChip key={t} name={t} />
            ))}
          </Reveal>
          <p className="mt-8 text-center text-sm">
            <Link href="/technologies/" className="font-semibold text-electric hover:underline">
              See our full technology stack
            </Link>
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-surface">
          <div className="container-x">
            <SectionHeading eyebrow="Related Solutions" title="Business Solutions Built with This Service" />
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s) => (
                <SolutionCard key={s.slug} solution={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title={`${service.title} FAQs`} />
            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Other services</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}/`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-electric hover:text-electric"
                    >
                      <Icon name={s.icon} className="h-3.5 w-3.5" />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Reveal>
            <FaqAccordion faqs={service.faqs} />
          </Reveal>
        </div>
      </section>

      <CtaSection
        title={`Ready to Discuss Your ${service.title} Project?`}
        description="Share your requirements and we will suggest the right approach, technology and a transparent estimate, with no obligation."
        primary={{ label: "Get a Free Quote", href: "/contact/#enquiry" }}
      />
      <JsonLd data={[serviceJsonLd({ name: service.title, description: service.metaDescription, path: `/services/${service.slug}/` }), faqJsonLd(service.faqs)]} />
    </>
  );
}
