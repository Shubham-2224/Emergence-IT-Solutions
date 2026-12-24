import Link from "next/link";
import { company } from "@/config/company";
import { contactChannels } from "@/lib/contact";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${company.name} handles information shared through this website and project enquiries.`,
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description={`How ${company.name} handles your information.`} crumbs={[{ name: "Privacy Policy", href: "/privacy-policy/" }]} />
      <section className="section bg-white">
        <article className="container-x prose-legal max-w-3xl">
          <p>
            This Privacy Policy explains how {company.name} (&quot;we&quot;, &quot;us&quot;) handles information when you visit this website or contact us
            about a project. We aim to collect as little personal information as possible.
          </p>

          <h2>1. Information collected by this website</h2>
          <p>
            This website is a static website. It has no user accounts, no database and no server-side form processing. The project enquiry and
            AI & Automation consultation forms run entirely in your browser: they format the details you enter into a message, which you can
            choose to send through WhatsApp or your email application. The website itself does not store, transmit or save the information you
            type into the forms, and it does not use browser local storage for form data.
          </p>

          <h2>2. Information you send to us</h2>
          <p>When you choose to send an enquiry via WhatsApp or email, we receive the information included in that message, such as:</p>
          <ul>
            <li>your name, company name, email address and phone number;</li>
            <li>the service or industry you are interested in and your estimated budget;</li>
            <li>your project or process description, current applications and any other details you choose to share.</li>
          </ul>
          <p>
            Messages sent through WhatsApp or email are also handled by those providers under their own privacy policies. We use this information
            only to respond to your enquiry, discuss your requirements, prepare proposals and provide our services.
          </p>

          <h2>3. Hosting and technical data</h2>
          <p>
            The website is served by a third-party hosting provider, which may automatically process technical information such as IP address,
            browser type and pages requested in order to deliver and secure the website. Fonts are bundled with the website and do not require
            requests to third-party font services. We do not use advertising cookies or tracking pixels.
          </p>

          <h2>4. Sharing of information</h2>
          <p>
            We do not sell or rent your personal information. We share it only when necessary to deliver a service you have requested, when
            required by law, or with your consent.
          </p>

          <h2>5. Data retention and security</h2>
          <p>
            We keep enquiry communications only for as long as needed to respond to you, deliver services or meet legal obligations, and we take
            reasonable measures to protect them. Information shared during a project, including confidential business data, is used solely for
            that project.
          </p>

          <h2>6. Your rights</h2>
          <p>
            You may ask us to access, correct or delete the personal information you have shared with us, subject to applicable law, including
            India&apos;s Digital Personal Data Protection Act, 2023.
          </p>

          <h2>7. Third-party links</h2>
          <p>This website may link to third-party websites and services. We are not responsible for their content or privacy practices.</p>

          <h2>8. Changes to this policy</h2>
          <p>We may update this policy from time to time. Changes take effect when published on this page.</p>

          <h2>9. Contact</h2>
          <p>
            For privacy questions, please reach us
            {contactChannels.email ? (
              <>
                {" "}at <a href={`mailto:${contactChannels.email}`} className="font-semibold text-electric">{contactChannels.email}</a>
              </>
            ) : (
              <>
                {" "}through our <Link href="/contact/" className="font-semibold text-electric">Contact page</Link>
              </>
            )}
            . {company.name}, {company.location.display}.
          </p>
        </article>
      </section>
    </>
  );
}
