import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { site } from "@/lib/content";

export function ContactSection() {
  return (
    <Section id="contact" aria-labelledby="contact-heading" className="bg-surface/40">
      <Eyebrow>Contact</Eyebrow>
      <SectionTitle id="contact-heading" className="mt-2">
        Get in touch
      </SectionTitle>
      <div className="mt-6 flex flex-col gap-3 font-mono text-sm sm:flex-row sm:flex-wrap sm:gap-8">
        <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent">
          {site.email}
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          linkedin.com/in/benjaminjacobs8902
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          github.com/benj8902
        </a>
      </div>
    </Section>
  );
}
