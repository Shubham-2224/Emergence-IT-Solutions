"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/data/types";

interface Props {
  categories: ProjectCategory[];
  /** Pre-rendered project cards keyed by category (rendered on the server). */
  items: { slug: string; category: ProjectCategory; card: ReactNode }[];
}

export function PortfolioGrid({ categories, items }: Props) {
  const [active, setActive] = useState<ProjectCategory | "All">("All");
  const filters: (ProjectCategory | "All")[] = ["All", ...categories];
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter projects by category">
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.category === f).length;
          const on = active === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                on ? "bg-navy text-white shadow-lg shadow-navy/20" : "border border-slate-200 bg-white text-slate-600 hover:border-electric hover:text-electric"
              }`}
            >
              {f} <span className={on ? "text-sky" : "text-slate-400"}>({count})</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((i) => (
          <div key={i.slug} className="animate-fade-up">
            {i.card}
          </div>
        ))}
      </div>
    </>
  );
}
