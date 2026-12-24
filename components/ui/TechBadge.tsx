import { brandLogos } from "@/data/brand-logos";
import { getTechnology } from "@/data/technologies";

/** Logo tile for a technology. Uses the brand mark where available, otherwise a monogram. */
export function TechLogo({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const tech = getTechnology(name);
  const logo = tech.logo ? brandLogos[tech.logo] : undefined;
  if (logo) {
    // Logos come from a cached SVG sprite (public/icons/brands.svg) to keep pages light.
    // Very dark brand colours are lifted slightly so they remain visible.
    const color = logo.hex === "#000000" || logo.hex === "#181717" ? "#0F172A" : logo.hex;
    return (
      <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden="true" focusable="false">
        <use href={`/icons/brands.svg#${tech.logo}`} />
      </svg>
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md font-display text-[0.6rem] font-extrabold text-white ${className}`}
      style={{ backgroundColor: tech.color ?? "#2563EB" }}
      aria-hidden="true"
    >
      {tech.monogram}
    </span>
  );
}

export function TechChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3.5 text-sm font-medium text-slate-700">
      <TechLogo name={name} className="h-4.5 w-4.5" />
      {name}
    </span>
  );
}
