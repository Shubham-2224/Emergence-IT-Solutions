import Link from "next/link";
import { CircleCheck, Eye, Target } from "lucide-react";
import { company } from "@/config/company";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IconBadge } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaSection } from "@/components/sections/CtaSection";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { IconName } from "@/lib/icons";

export const metadata = pageMetadata({
  title: "About Us — Software Development Company in Pune",
  description:
    "Learn about Emergence IT Solutions, a Pune-based software development business founded by Shubham Desai, delivering websites, custom software, ERP, CRM and AI solutions.",
  path: "/about/",
  keywords: ["IT solutions company in Pune", "software development company in Pune", "about Emergence IT Solutions"],
});

const values: { icon: IconName; title: string; description: string }[] = [
  { icon: "Lightbulb", title: "Innovation", description: "We look for smarter, simpler ways to solve problems with technology." },
  { icon: "BadgeCheck", title: "Quality", description: "Clean code, careful testing and attention to detail in everything we deliver." },
  { icon: "ShieldCheck", title: "Integrity", description: "Honest advice, realistic commitments and responsible handling of your data." },
  { icon: "Eye", title: "Transparency", description: "Clear estimates, open communication and visible progress throughout the project." },
  { icon: "Timer", title: "Reliability", description: "Dependable delivery and support you can count on after launch." },
  { icon: "HeartHandshake", title: "Customer Satisfaction", description: "Your business outcome is the measure of a successful project." },
];

const expertise = [
  "Web development with React, Next.js and TypeScript",
  "Backend engineering with Python, FastAPI, Django and Node.js",
  "ERPNext and Frappe implementation and customization",
  "AI, OCR and generative AI applications with LLMs",
  "Business process automation and data pipelines",
  "Cloud deployment with Docker, Linux, AWS and CI/CD",
];

const approach = [
  { title: "Understand first", description: "We start by learning how your business works before suggesting any technology." },
  { title: "Build in milestones", description: "Work is delivered in small, reviewable steps with regular demos and feedback." },
  { title: "Keep it maintainable", description: "Well-structured code and documentation make future changes faster and safer." },
  { title: "Right-size the solution", description: "We recommend what you need now and design it to grow, avoiding unnecessary cost." },
];

const commitments = [
  "Clear scope and transparent estimates before work begins",
  "Direct communication with the person building your software",
  "Ownership of your source code and data on project completion, as agreed",
  "Responsible handling of confidential business information",
  "Support and enhancements after launch",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Empowering Businesses <span className="text-gradient">Through Technology</span>
          </>
        }
        description={`${company.name} is a technology-driven software development business based in ${company.location.display}, building innovative, reliable and scalable digital solutions for clients in India and around the world.`}
        crumbs={[{ name: "About Us", href: "/about/" }]}
      >
        <ButtonLink href="/contact/#enquiry" arrow>
          Start Your Project
        </ButtonLink>
        <ButtonLink href="/services/" variant="ghost-dark">
          Explore Our Services
        </ButtonLink>
      </PageHero>

      {/* Introduction */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading align="left" eyebrow="Who We Are" title="An Emerging Technology Partner for Growing Businesses" />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              {company.name} ({company.shortName}) is a software development and technology solutions business focused on helping
              organizations work smarter. We build websites, custom software, SaaS applications, ERP and CRM systems, AI-powered tools and
              business automation.
            </p>
            <p>
              We help businesses simplify operations, improve productivity and achieve digital transformation, with solutions that are
              practical, affordable and designed to scale as they grow.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-surface">
        <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-3xl bg-navy p-9 text-white sm:p-11">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-electric/40 blur-3xl" aria-hidden="true" />
            <Target className="relative h-9 w-9 text-sky" aria-hidden="true" />
            <h2 className="relative mt-6 text-2xl font-bold">Our Mission</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-slate-300">
              To empower businesses with innovative, affordable and reliable technology solutions.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-electric to-electric-600 p-9 text-white sm:p-11">
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sky/40 blur-3xl" aria-hidden="true" />
            <Eye className="relative h-9 w-9 text-white" aria-hidden="true" />
            <h2 className="relative mt-6 text-2xl font-bold">Our Vision</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-blue-50">
              To become a trusted technology partner delivering intelligent software solutions and digital products globally.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Core Values" title="The Principles Behind Our Work" />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.06} className="card card-hover p-7">
                <IconBadge name={v.icon} />
                <h3 className="mt-5 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section bg-surface" id="founder">
        <div className="container-x">
          <Reveal className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-14">
            <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-3xl bg-gradient-to-br from-navy to-electric-600 font-display text-5xl font-extrabold text-white shadow-[0_25px_50px_-20px_rgb(37_99_235/0.6)]" aria-hidden="true">
              SD
            </div>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-electric" aria-hidden="true" />
                Founder
              </p>
              <h2 className="mt-3 text-3xl font-bold text-ink">{company.founder}</h2>
              <p className="mt-1 font-medium text-electric">Founder, {company.name}</p>
              <p className="mt-5 leading-relaxed text-muted">
                {company.founder} founded {company.name} with a simple goal: to make dependable, modern software accessible to businesses of
                every size. The founder&apos;s focus spans full-stack web development, Python engineering, ERPNext, AI applications and business
                automation, with an emphasis on understanding each client&apos;s operations before writing a line of code.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                {company.founder} works directly with clients, from requirement discussions through development and support, so every project
                gets hands-on technical ownership and clear, honest communication.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Expertise & approach */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-slate-200 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">Technical Expertise</h2>
            <ul className="mt-7 space-y-4">
              {expertise.map((e) => (
                <li key={e} className="flex gap-3 text-slate-700">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-muted">
              We offer {services.length} service areas.{" "}
              <Link href="/technologies/" className="font-semibold text-electric hover:underline">
                View our technology stack
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-navy p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold">Development Approach</h2>
            <ul className="mt-7 space-y-6">
              {approach.map((a, i) => (
                <li key={a.title} className="flex gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 font-display text-sm font-bold text-sky">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">{a.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{a.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Commitment */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Customer Commitment"
            title="What You Can Expect from Us"
            description="We are building our reputation one project at a time, and that starts with keeping these commitments."
          />
          <Reveal className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {commitments.map((c) => (
              <div key={c} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-slate-700">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                {c}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <ProcessSteps />
      <CtaSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl("/about/"),
          name: `About ${company.name}`,
          about: { "@id": `${company.siteUrl}/#organization` },
        }}
      />
    </>
  );
}
