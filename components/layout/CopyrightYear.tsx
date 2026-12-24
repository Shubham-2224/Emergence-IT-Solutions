"use client";

import { useEffect, useState } from "react";

/**
 * The site is statically generated, so the year is rendered at build time and
 * then refreshed in the browser. This keeps it current without rebuilding.
 */
export function CopyrightYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
