import type React from "react";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import type { Industry, Project, Service, Solution } from "@/data/types";
import { IconBadge } from "./Icon";
import { TechLogo } from "./TechBadge";
import { ProjectIllustration } from "@/components/sections/ProjectIllustration";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className="card card-hover group relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-electric to-sky transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
      <div className="flex items-start justify-between">
        <IconBadge name={service.icon} />
        <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-lg font-bold text-ink">{service.title}</h3>
      <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-5 text-sm font-semibold text-electric">Explore service</span>
    </Link>
  );
}

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link href={`/solutions/${solution.slug}/`} className="card card-hover group flex h-full flex-col p-6">
      <div className="flex items-center gap-4">
        <IconBadge name={solution.icon} />
        <h3 className="text-base font-bold leading-snug text-ink">{solution.title}</h3>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{solution.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric">
        View solution <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function IndustryCard({ industry, detailed = false, children }: { industry: Industry; detailed?: boolean; children?: React.ReactNode }) {
  return (
    <article id={industry.slug} className="card card-hover flex h-full flex-col p-6">
      <IconBadge name={industry.icon} />
      <h3 className="mt-5 text-lg font-bold text-ink">{industry.title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{industry.summary}</p>
      {detailed && (
        <>
          <ul className="mt-5 space-y-2">
            {industry.needs.map((n) => (
              <li key={n} className="flex gap-2.5 text-sm text-slate-700">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl bg-surface p-4 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-ink">How we help: </span>
            {industry.howWeHelp}
          </p>
        </>
      )}
      {children}
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="p-3 pb-0">
        <ProjectIllustration project={project} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-electric/10 px-2.5 py-1 text-xs font-semibold text-electric">{project.category}</span>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">Demo · {project.status}</span>
        </div>
        <h3 className="mt-4 text-lg font-bold text-ink">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 space-y-1.5">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="flex gap-2 text-sm text-slate-700">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600">
              <TechLogo name={t} className="h-3.5 w-3.5" />
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <Link
            href={`/portfolio/${project.slug}/`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-electric hover:text-electric"
            aria-label={`View details of the ${project.name} demo`}
          >
            View Details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
