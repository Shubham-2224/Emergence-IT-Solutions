import Link from "next/link";
import { company } from "@/config/company";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `Terms and conditions for using the ${company.name} website.`,
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" description="Please read these terms before using this website." crumbs={[{ name: "Terms and Conditions", href: "/terms/" }]} />
      <section className="section bg-white">
        <article className="container-x prose-legal max-w-3xl">
          <p>
            By accessing this website, you agree to these Terms and Conditions. If you do not agree, please do not use the website.
          </p>

          <h2>1. About this website</h2>
          <p>
            This website provides general information about the software development and technology services offered by {company.name}, based in{" "}
            {company.location.display}.
          </p>

          <h2>2. Information only, not an offer</h2>
          <p>
            Content on this website is for general information. Descriptions of services and business solutions explain what we can develop and do
            not constitute a binding offer. Scope, pricing, timelines, deliverables, intellectual property, payment terms and support are agreed
            separately in a written proposal or agreement for each project.
          </p>

          <h2>3. Demonstration content</h2>
          <p>
            Portfolio items are original demonstration concepts and prototypes. Dashboard previews and illustrations use sample data and are
            provided for illustration only. They do not represent client work or a finished product unless stated otherwise.
          </p>

          <h2>4. Enquiries</h2>
          <p>
            Submitting an enquiry through WhatsApp or email does not create a contract or obligation for either party. We will respond to discuss
            your requirements.
          </p>

          <h2>5. Intellectual property</h2>
          <p>
            The website design, text, logo and original illustrations are owned by {company.name} unless otherwise stated. Third-party product names
            and logos shown on the website are trademarks of their respective owners and are used for identification purposes only.
          </p>

          <h2>6. Acceptable use</h2>
          <p>You agree not to misuse this website, attempt to disrupt it, or use it for any unlawful purpose.</p>

          <h2>7. Limitation of liability</h2>
          <p>
            The website is provided &quot;as is&quot;. While we aim to keep information accurate and up to date, we make no warranties regarding its
            completeness or accuracy, and we are not liable for any loss arising from reliance on website content.
          </p>

          <h2>8. External links</h2>
          <p>Links to third-party websites are provided for convenience. We are not responsible for their content or availability.</p>

          <h2>9. Governing law</h2>
          <p>These terms are governed by the laws of India. Courts in Pune, Maharashtra shall have jurisdiction.</p>

          <h2>10. Changes and contact</h2>
          <p>
            We may update these terms at any time by publishing changes on this page. For questions, please visit our{" "}
            <Link href="/contact/" className="font-semibold text-electric">
              Contact page
            </Link>
            .
          </p>
        </article>
      </section>
    </>
  );
}
