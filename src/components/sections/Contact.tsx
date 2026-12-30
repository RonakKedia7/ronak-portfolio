import { BallStop } from "@/components/cricket/BallStop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { PitchMap } from "@/components/cricket/PitchMap";
import { SectionHeading } from "@/components/layout/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" data-section aria-labelledby="contact-title" className="section on-pink finale">
      {/* The last shot: a dark stage that floods pink (motion/scenes/finish.ts). Without it, simply pink. */}
      <div className="six-track">
        <div aria-hidden="true" className="six-back">
          <div className="six-wash" />
        </div>
        <div className="six-front">
          <BallStop scene="finish" />
          <SectionHeading id="contact" heading="Open to internships and freelance work." />
          <div className="actions">
            <ButtonLink href={site.resume}>View resume</ButtonLink>
            <ButtonLink href={site.resume} download="Ronak-Kedia-Resume.pdf" outline>
              Download PDF
            </ButtonLink>
          </div>
          <p className="mt-8">
            <a href={`mailto:${site.email}`} className="text-link text-[clamp(1.35rem,2.1vw,1.9rem)] font-bold tracking-tight">
              {site.email}
            </a>
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-8">
            {site.profiles.map(({ label, href }) => (
              <li key={label}>
                <SmartLink href={href} rel="me" className="text-link font-semibold">
                  {label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="contact">
        <h3 className="form-intro">Or write to me here.</h3>
        <ContactForm />
        <PitchMap />
        {/* Between the columns on wide screens, down the margin on phones. */}
        <BallStop at={0.6} className="bottom-8 left-[45%] w-14 max-lg:left-auto max-lg:right-[calc(var(--gutter)*-0.5-0.5rem)] max-lg:w-4" />
      </div>
      <Footer />
    </section>
  );
}
