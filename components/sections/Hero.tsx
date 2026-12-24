import { ButtonLink } from "@/components/ui/Button";
import { HeroIllustration } from "./HeroIllustration";

const highlights = ["Websites", "Custom Software", "SaaS", "ERP & CRM", "AI & Automation"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pb-20 pt-32 text-white sm:pt-36 lg:pb-28 lg:pt-40">
      <div className="grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" aria-hidden="true" />
      <div className="absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-electric/25 blur-[130px]" aria-hidden="true" />
      <div className="absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-sky/15 blur-[130px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-sky/25 bg-sky/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-sky">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-sky" aria-hidden="true" />
            Your Partner in Digital Innovation
          </p>
          <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
            Building Smart Software for a <span className="text-gradient">Smarter Future.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
            Emergence IT Solutions helps businesses grow through professional websites, customized software, intelligent automation, SaaS
            applications and enterprise management solutions.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact/#enquiry" arrow>
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href="/services/" variant="ghost-dark">
              Explore Our Services
            </ButtonLink>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400" aria-label="Core capabilities">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-fade-up [animation-delay:200ms]">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
