import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, IconBadge } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { automationProcess, automationServicePages, getAutomationServicePage } from "@/data/automation";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return automationServicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getAutomationServicePage(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/automation/${service.slug}/`,
    keywords: service.keywords,
  });
}

export default async function AutomationServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getAutomationServicePage(slug);
  if (!service) notFound();

  const consultationHref = `/automation/?service=${encodeURIComponent(service.title)}#consultation`;

  return (
    <>
      <PageHero
        eyebrow="AI & Automation"
        title={service.headline}
        description={service.summary}
        crumbs={[
          { name: "AI & Automation", href: "/automation/" },
          { name: service.title, href: `/automation/${service.slug}/` },
        ]}
        aside={
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-white backdrop-blur">
            <IconBadge name={service.icon} dark size="lg" />
            <p className="mt-5 font-display text-lg font-bold">Designed around the real workflow</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              We assess your process, current software, permissions and exception cases before recommending an implementation.
            </p>
          </div>
        }
      >
        <ButtonLink href={consultationHref} arrow>Discuss this automation</ButtonLink>
        <ButtonLink href="/automation/#services" variant="ghost-dark">Explore all automation services</ButtonLink>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="Overview" title={`How ${service.title} Can Help`} />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {service.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we can build"
            title="Capabilities Scoped to Your Systems"
            description="The right implementation depends on the information available, the actions that are authorized and how exceptions should be handled."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={index * 0.04} className="card h-full p-6">
                <IconBadge name={service.icon} size="sm" />
                <h3 className="mt-4 font-bold text-ink">{capability.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{capability.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Good candidates"
              title="Start With a Clear, Repeatable Need"
              description="These are example use cases, not promises of fit. We confirm feasibility and constraints during discovery."
            />
            <ul className="mt-8 space-y-4">
              {service.useCases.map((useCase) => (
                <li key={useCase} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-navy p-7 text-white sm:p-9">
            <p className="eyebrow-dark"><span className="h-px w-6 bg-sky" aria-hidden="true" />A responsible approach</p>
            <h2 className="mt-4 text-2xl font-bold">People stay in control</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              Automation should make routine work easier to manage, not hide important decisions. We plan access boundaries, validation, failure notifications and human review for uncertain or consequential steps.
            </p>
            <ol className="mt-7 space-y-4">
              {automationProcess.slice(0, 3).map((step, index) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky">
                    <Icon name={step.icon} className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-sm">{step.title}</strong>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-400">{step.description}</span>
                  </span>
                  {index === 2 && <ArrowRight className="ml-auto mt-1 hidden h-4 w-4 text-sky sm:block" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12">
            <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold sm:text-4xl">Explore a Practical Next Step</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-300">
                Share your process, applications and constraints. We can discuss whether this type of automation is a suitable fit.
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink href={consultationHref} arrow>Get an Automation Consultation</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: service.metaDescription,
          path: `/automation/${service.slug}/`,
          type: "AI and Business Automation",
        })}
      />
    </>
  );
}
