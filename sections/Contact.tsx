import { BallStop } from "@/components/BallStop";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { SmartLink } from "@/components/SmartLink";
import { site } from "@/content/site";

export function Contact() {
  return (
    <Section id="contact" className="on-pink" heading="Open to internships and freelance work.">
      <BallStop at={0.6} className="top-10 left-[56%] w-14 max-lg:left-[80%] max-md:left-auto max-md:right-1 max-md:w-4" />
      <div className="contact">
        <div>
          <div className="actions mt-0">
            <ButtonLink href={site.resume}>View resume</ButtonLink>
            <ButtonLink href={site.resume} download="Ronak-Kedia-Resume.pdf" outline>
              Download PDF
            </ButtonLink>
          </div>
          <p className="mt-10">
            <a href={`mailto:${site.email}`} className="text-link text-[clamp(1.35rem,2.1vw,1.9rem)] font-bold tracking-tight">
              {site.email}
            </a>
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-8">
            {site.profiles.map(({ label, href }) => (
              <li key={label}>
                <SmartLink href={href} className="text-link font-semibold">
                  {label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
        {/* Between the columns on wide screens, down the margin on phones. */}
        <BallStop at={0.6} className="bottom-8 left-[51%] w-14 max-lg:left-auto max-lg:right-[calc(var(--gutter)*-0.5-0.5rem)] max-lg:w-4" />
      </div>
      <Footer />
    </Section>
  );
}
