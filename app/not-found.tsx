import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy pt-24 text-white">
      <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-electric/25 blur-[120px]" aria-hidden="true" />
      <div className="container-x relative text-center">
        <p className="font-display text-8xl font-extrabold text-gradient sm:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-lg text-slate-300">The page you are looking for may have moved or no longer exists.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact/" variant="ghost-dark">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
