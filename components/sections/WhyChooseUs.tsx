import { whyChooseUs } from "@/data/home";
import { IconBadge } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="section bg-surface" id="why-choose-us">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A Technology Partner Focused on Your Success"
          description="We combine modern engineering practices with a practical, business-first mindset, so the software we build is useful, maintainable and right-sized for you."
        />
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={(i % 5) * 0.05} className="card card-hover p-6">
              <IconBadge name={item.icon} size="sm" />
              <h3 className="mt-5 text-base font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
