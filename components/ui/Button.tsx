import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost-dark" | "white";

const styles: Record<Variant, string> = {
  primary:
    "bg-electric text-white shadow-[0_10px_30px_-10px_rgb(37_99_235/0.7)] hover:bg-electric-600 hover:shadow-[0_14px_34px_-10px_rgb(37_99_235/0.85)]",
  secondary: "bg-navy text-white hover:bg-navy-700",
  outline: "border border-slate-300 bg-white text-ink hover:border-electric hover:text-electric",
  "ghost-dark": "border border-white/20 bg-white/5 text-white backdrop-blur hover:border-sky/60 hover:bg-white/10",
  white: "bg-white text-navy hover:bg-sky-50",
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "", external }: Props) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-600 ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}
