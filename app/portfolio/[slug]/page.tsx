import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck, Info } from "lucide-react";
import { getProject, projects } from "@/data/portfolio";
import { getService } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TechChip } from "@/components/ui/TechBadge";
import { ProjectCard } from "@/components/ui/Cards";
import { ProjectIllustration } from "@/components/sections/ProjectIllustration";
import { CtaSection } from "@/components/sections/CtaSection";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} (Demo Project)`,
    description: `${project.description} An original concept demo by Emergence IT Solutions.`,
    path: `/portfolio/${project.slug}/`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const service = getService(project.relatedService);
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Demo Project · ${project.category}`}
        title={project.name}
        description={project.description}
        crumbs={[
          { name: "Portfolio", href: "/portfolio/" },
          { name: project.name, href: `/portfolio/${project.slug}/` },
        ]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Build Something Similar
        </ButtonLink>
        <ButtonLink href="/portfolio/" variant="ghost-dark">
          All Projects
        </ButtonLink>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <ProjectIllustration project={project} />
              <p className="mt-3 text-center text-xs text-slate-500">Illustrative preview of a concept demo. Not a client project.</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <h2 className="text-2xl font-bold text-ink">Project Overview</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {project.overview.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <h2 className="mt-10 text-2xl font-bold text-ink">Key Features</h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
                    <CircleCheck className="h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-7">
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-slate-500">Category</dt>
                  <dd className="mt-1 font-medium text-ink">{project.category}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-slate-500">Project status</dt>
                  <dd className="mt-1">
                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">Demo · {project.status}</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-slate-500">Technology stack</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <TechChip key={t} name={t} />
                    ))}
                  </dd>
                </div>
                {service && (
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-slate-500">Related service</dt>
                    <dd className="mt-1">
                      <Link href={`/services/${service.slug}/`} className="font-semibold text-electric hover:underline">
                        {service.title}
                      </Link>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
            <p className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              This is an original demonstration concept created by Emergence IT Solutions to illustrate capabilities. It does not represent work for
              a client.
            </p>
            <Link href="/portfolio/" className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:underline">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
            </Link>
          </aside>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <h2 className="text-2xl font-bold text-ink">More Demo Projects</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Want Something Like This for Your Business?" />
    </>
  );
}
