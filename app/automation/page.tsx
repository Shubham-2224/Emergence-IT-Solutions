import type { Metadata } from "next";
import { ArrowRight, CircleCheck } from "lucide-react";
import { AutomationConsultationForm } from "@/components/forms/AutomationConsultationForm";
import { AutomationNetworkIllustration } from "@/components/sections/AutomationNetworkIllustration";
import { AutomationWorkflowShowcase } from "@/components/sections/AutomationWorkflowShowcase";
import { ButtonLink } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Icon, IconBadge } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  automationBenefits,
  automationFaqs,
  automationIndustries,
  automationProcess,
  automationReasons,
  automationServices,
  automationTechnologyGroups,
} from "@/data/automation";
import { brandLogos } from "@/data/brand-logos";
import { company } from "@/config/company";
import { contactChannels } from "@/lib/contact";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI and Business Automation Services in Pune",
  description:
    "Practical AI and business automation in Pune: Python, n8n, document processing, CRM and ERP integrations, workflow automation and AI assistants.",
  path: "/automation/",
  keywords: [
    "business automation services Pune",
    "AI automation company Pune",
    "workflow automation services",
    "Python automation services",
    "n8n workflow development",
    "CRM ERP automation",
    "document OCR automation",
  ],
});

const consultationHref = (service: string) => `/automation/?service=${encodeURIComponent(service)}#consultation`;

export default function AutomationPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & Automation"
        title={
          <>
            Automate Smarter. Work Faster. <span className="text-gradient">Grow Bigger.</span>
          </>
        }
        description="Transform your business with intelligent AI-powered automation solutions. Emergence IT Solutions helps organizations eliminate repetitive tasks, streamline workflows, reduce operational costs and improve productivity through customized automation systems."
        crumbs={[{ name: "AI & Automation", href: "/automation/" }]}
        aside={<AutomationNetworkIllustration />}
      >
        <ButtonLink href="#consultation" arrow>
          Get a Free Automation Consultation
        </ButtonLink>
        <ButtonLink href="#services" variant="ghost-dark">
          Explore Automation Solutions
        </ButtonLink>
      </PageHero>

      <section id="services" className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Automation services"
            title="Practical Automation for the Work Your Team Does Every Day"
            description="Choose a focused service or combine several into a workflow that fits your existing systems, controls and operating needs."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {automationServices.map((service, index) => (
              <Reveal
                as="article"
                key={service.slug}
                delay={(index % 3) * 0.04}
                className="card card-hover flex h-full flex-col p-6 sm:p-7"
              >
                <IconBadge name={service.icon} />
                <h3 className="mt-5 text-lg font-bold text-ink">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-2 text-sm text-slate-700">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <a
                  href={consultationHref(service.title)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-electric transition-colors hover:text-electric-600"
                >
                  Enquire about this service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Example workflows"
            title="See How an Automated Process Could Flow"
            description="Explore illustrative workflow patterns. These are examples, not completed client projects; each implementation is scoped around your systems and approvals."
          />
          <div className="mt-12">
            <AutomationWorkflowShowcase />
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Business benefits"
            title="Make Routine Work Easier to Manage"
            description="Automation is most useful when it improves a real process without removing the checks and judgment your business needs."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {automationBenefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={(index % 5) * 0.04} className="rounded-2xl border border-slate-200 bg-white p-5">
                <IconBadge name={benefit.icon} size="sm" />
                <h3 className="mt-4 font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries"
            title="Automation That Respects How Your Industry Works"
            description="Use cases vary by process, application access and compliance needs. We assess each workflow with your team before recommending automation."
          />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {automationIndustries.map((industry, index) => (
              <Reveal key={industry.title} delay={(index % 4) * 0.04} className="card flex h-full gap-4 p-5">
                <IconBadge name={industry.icon} size="sm" />
                <div>
                  <h3 className="font-bold text-ink">{industry.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{industry.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Technology"
            title="A Practical Stack, Chosen for the Workflow"
            description="We select from technologies already represented in our software, AI, OCR, data and integration work. The exact tools depend on your systems, access and support requirements."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {automationTechnologyGroups.map((group) => (
              <article key={group.title} className="card p-6">
                <IconBadge name={group.icon} size="sm" />
                <h3 className="mt-4 font-bold text-ink">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li key={tool} className="rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-xs font-medium text-slate-700">
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
            We confirm platform availability, account requirements and integration limits during discovery; no partner or certification status is implied.
          </p>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-navy text-white">
        <div className="grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Our automation process"
            title="From Process Discovery to Supported Workflows"
            description="A six-stage approach keeps the solution scoped, testable and understandable for the people who will use it."
          />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {automationProcess.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={(index % 3) * 0.05}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-sky/30 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-sky text-white">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-white/10">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Emergence IT Solutions"
            title="Automation Built Around Your Business, Not the Other Way Around"
            description="We explain trade-offs, work with the software you already use where practical, and include review paths for decisions that should stay with people."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {automationReasons.map((reason) => (
              <article key={reason.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <IconBadge name={reason.icon} size="sm" />
                <div>
                  <h3 className="font-bold text-ink">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{reason.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="consultation" className="section scroll-mt-24 bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow"><span className="h-px w-6 bg-electric" aria-hidden="true" />Start a conversation</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">Get a Free Automation Consultation</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Tell us what your team does today, which applications are involved and where work gets stuck. We will use your notes to start a practical requirements discussion, not to promise a predetermined solution.
            </p>
            <ul className="mt-7 space-y-3">
              {["No backend storage on this website", "Choose WhatsApp or email after reviewing your message", "A person reviews scope, access and exceptions with you"].map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_30px_60px_-35px_rgb(8_20_38/0.3)] sm:p-8">
            <AutomationConsultationForm
              companyName={company.name}
              whatsappDigits={contactChannels.whatsappDigits}
              email={contactChannels.email}
              whatsappIconPath={brandLogos.whatsapp.path}
            />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="AI and Business Automation FAQs"
            description="Understand the opportunities, constraints and practical considerations before planning an automation project."
          />
          <div className="mx-auto mt-12 max-w-4xl">
            <FaqAccordion faqs={automationFaqs} />
          </div>
        </div>
        <JsonLd data={faqJsonLd(automationFaqs)} />
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 lg:py-20">
            <div className="grid-pattern absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-electric/35 blur-[100px]" aria-hidden="true" />
            <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sky/20 blur-[100px]" aria-hidden="true" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Stop Doing Repetitive Work. <span className="text-gradient">Start Automating.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Tell us which business processes consume the most time. We will help you explore practical automation opportunities based on your workflow, systems and requirements.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <ButtonLink href="#consultation" arrow>Get a Free Automation Consultation</ButtonLink>
                <ButtonLink href="/contact/" variant="ghost-dark">Contact Us</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
