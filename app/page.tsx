import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TechnologyGrid } from "@/components/sections/TechnologyGrid";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { IndustryCard, ProjectCard, ServiceCard } from "@/components/ui/Cards";
import { services } from "@/data/services";
import { solutions, getSolution } from "@/data/solutions";
import { industries } from "@/data/industries";
import { projects } from "@/data/portfolio";
import { homeFaqs } from "@/data/home";
import { company } from "@/config/company";
import { absoluteUrl, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `Software Development Company in ${company.location.city} | ${company.name}` },
  description: company.description,
  keywords: [
    "software development company in Pune",
    "custom software development Pune",
    "website development company Pune",
    "ERP and CRM development Pune",
    "AI automation services India",
  ],
  alternates: { canonical: absoluteUrl("/") },
};

const aboutPoints = ["Customized software built around your workflows", "Modern, scalable and secure architecture", "Transparent communication and ongoing support"];

export default function HomePage() {
  const featured = getSolution("crm-software") ?? solutions[0];

  return (
    <>
      <Hero />

      {/* About */}
      <section className="section bg-white" id="about">
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy-800 to-electric-600 p-5 text-white sm:p-10">
              <div className="grid-pattern absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                {(
                  [
                    ["CodeXml", "Engineering", "Clean, maintainable code"],
                    ["Workflow", "Automation", "Fewer manual tasks"],
                    ["Cloud", "Cloud-Ready", "Deploy anywhere"],
                    ["BrainCircuit", "Intelligence", "AI where it adds value"],
                  ] as const
                ).map(([icon, title, text]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur sm:p-5">
                    <Icon name={icon} className="h-6 w-6 text-sky" />
                    <p className="mt-4 font-display font-bold">{title}</p>
                    <p className="mt-1 text-sm text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
              <p className="relative mt-6 rounded-2xl border border-sky/20 bg-sky/10 p-5 font-display text-lg font-semibold">
                {company.tagline}
              </p>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading align="left" eyebrow="About Us" title="Empowering Businesses Through Technology" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Emergence IT Solutions is a technology-driven software development business focused on creating innovative, reliable and
                scalable digital solutions.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                We help businesses simplify operations, improve productivity and achieve digital transformation through customized software,
                modern websites, enterprise systems and intelligent automation.
              </p>
              <ul className="mt-7 space-y-3">
                {aboutPoints.map((p) => (
                  <li key={p} className="flex gap-3 text-slate-700">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <ButtonLink href="/about/" variant="secondary" arrow>
                  Learn More
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-surface" id="services">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title="Complete Technology Solutions for Your Business"
            description="From your first website to enterprise systems and AI-powered automation, we design, build and support software that helps your business grow."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Business solutions */}
      <section className="section bg-white" id="solutions">
        <div className="container-x">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Business Solutions"
                title="Smart Software. Seamless Operations."
                description="Customizable management systems for CRM, ERP, HR, inventory, billing, education, fitness and more, developed around how your business works."
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {solutions.slice(0, 10).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}/`}
                        className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-slate-700 transition-all hover:border-slate-200 hover:bg-surface hover:text-electric"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-electric/10 text-electric">
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <TextLink href="/solutions/">View all {solutions.length} business solutions</TextLink>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="relative">
              <div className="absolute inset-0 rounded-[2rem] sm:-inset-6 bg-gradient-to-br from-electric/15 via-sky/10 to-transparent blur-2xl" aria-hidden="true" />
              <div className="relative">
                <DashboardPreview preview={featured.preview} icon={featured.icon} appName={featured.title} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Industries */}
      <section className="section bg-white" id="industries">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries"
            title="Software Solutions for Every Industry"
            description="We understand that every industry has its own workflows, regulations and customer expectations, and we build software to match."
          />
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 4) * 0.05}>
                <IndustryCard industry={ind} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink href="/industries/" variant="outline" arrow>
              Explore Industries
            </ButtonLink>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Technologies */}
      <section className="section bg-surface" id="technologies">
        <div className="container-x">
          <SectionHeading
            eyebrow="Technologies"
            title="Built with Modern, Proven Technologies"
            description="We choose reliable, well-supported tools that keep your software fast, secure and easy to maintain."
          />
          <div className="mt-16">
            <TechnologyGrid />
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section bg-white" id="portfolio">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Portfolio"
              title="Demo Projects & Sample Applications"
              description="Original concept demos that show the kind of solutions we build. These are illustrative demonstrations, not client projects."
            />
            <ButtonLink href="/portfolio/" variant="outline" arrow className="shrink-0">
              View Portfolio
            </ButtonLink>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface" id="faq">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              description="Answers to common questions about our services, pricing, timelines and how to start a project."
            />
            <Reveal delay={0.1} className="mt-8">
              <ButtonLink href="/contact/" variant="secondary" arrow>
                Ask a Question
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <FaqAccordion faqs={homeFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaSection />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
