import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, description, align = "center", dark = false, as = "h2" }: Props) {
  const Tag = as;
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={dark ? "eyebrow-dark" : "eyebrow"}>
          <span className={`h-px w-6 ${dark ? "bg-sky" : "bg-electric"}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-ink"}`}>{title}</Tag>
      {description && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-slate-300" : "text-muted"}`}>{description}</p>}
    </Reveal>
  );
}
