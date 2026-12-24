import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface Props {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}

/** Dark navy page header used by all inner pages. */
export function PageHero({ eyebrow, title, description, crumbs, children, aside }: Props) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
      <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-electric/25 blur-[120px]" aria-hidden="true" />
      <div className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-sky/10 blur-[110px]" aria-hidden="true" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-8 grid items-center gap-12 ${aside ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow-dark">
              <span className="h-px w-6 bg-sky" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
            {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
          </div>
          {aside && <div className="animate-fade-up [animation-delay:150ms]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
