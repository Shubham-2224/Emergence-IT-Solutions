"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article";
}

/** Subtle rise on scroll while keeping server-rendered content visible before hydration. */
export function Reveal({ children, className, delay = 0, y = 22, as = "div" }: Props) {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
