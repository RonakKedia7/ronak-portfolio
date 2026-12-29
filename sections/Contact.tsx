import { ButtonLink } from "@/components/ButtonLink";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export function Contact() {
  return (
    <Section id="contact" className="on-pink" heading="Open to internships and freelance work.">
      <div className="mt-11 flex flex-wrap gap-3">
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
            <a href={href} className="text-link font-semibold">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <Footer />
    </Section>
  );
}
