import { developmentProcess } from "@/data/home";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSteps() {
  return (
    <section className="section relative overflow-hidden bg-navy text-white" id="process">
      <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="absolute left-1/2 top-0 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-electric/20 blur-[130px]" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="How We Work"
          title="A Clear, Six-Step Development Process"
          description="A structured approach that keeps you informed at every stage, from the first conversation to long-term support."
        />
        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {developmentProcess.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06} className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-sky/40 hover:bg-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-sky text-white shadow-[0_10px_30px_-10px_rgb(56_189_248/0.6)]">
                  <Icon name={step.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-5xl font-extrabold text-white/[0.07] transition-colors group-hover:text-sky/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
