import { technologyCategories } from "@/data/technologies";
import { IconBadge } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechBadge";

export function TechnologyGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`grid gap-6 ${detailed ? "lg:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
      {technologyCategories.map((cat, i) => (
        <Reveal key={cat.slug} delay={(i % 3) * 0.06} className="card p-6 sm:p-7">
          <section id={cat.slug} aria-labelledby={`tech-${cat.slug}`}>
            <div className="flex items-center gap-4">
              <IconBadge name={cat.icon} size="sm" />
              <h3 id={`tech-${cat.slug}`} className="text-lg font-bold text-ink">
                {cat.title}
              </h3>
            </div>
            {detailed && <p className="mt-4 text-sm leading-relaxed text-muted">{cat.description}</p>}
            <ul className={`mt-6 grid gap-3 ${detailed ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
              {cat.items.map((t) => (
                <li
                  key={t.name}
                  className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-surface px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-electric/30 hover:bg-white hover:shadow-sm"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-slate-100 transition-transform group-hover:scale-110">
                    <TechLogo name={t.name} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium leading-tight text-slate-700">{t.name}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
