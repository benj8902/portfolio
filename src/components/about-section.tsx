import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { about, site } from "@/lib/content";

export function AboutSection() {
  return (
    <Section id="about" aria-labelledby="about-heading" className="bg-surface/40">
      <Eyebrow>About</Eyebrow>
      <SectionTitle id="about-heading" className="mt-2">
        A little about me
      </SectionTitle>
      <div className="mt-6 max-w-2xl space-y-4 text-lg text-text-muted">
        {about.paragraphs.map((p) => (
          <p key={p} className="text-balance">
            {p}
          </p>
        ))}
      </div>
      <p className="mt-6 font-mono text-sm text-text-muted">{site.location}</p>
    </Section>
  );
}
