import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export function CtaSection({
  title = "Let's Build Something Extraordinary Together.",
  description = "Have a business idea or need a customized software solution? Let's discuss your requirements and transform your vision into reality.",
  primary = { label: "Start Your Project", href: "/contact/#enquiry" },
  secondary = { label: "Contact Us", href: "/contact/" },
}: Props) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 lg:py-20">
          <div className="grid-pattern absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-electric/35 blur-[100px]" aria-hidden="true" />
          <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sky/20 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <ButtonLink href={primary.href} arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="ghost-dark">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
