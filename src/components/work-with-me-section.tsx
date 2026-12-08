import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { workWithMe } from "@/lib/content";

export function WorkWithMeSection() {
  return (
    <Section id="work-with-me" aria-labelledby="work-with-me-heading">
      <Eyebrow>For local businesses</Eyebrow>
      <SectionTitle id="work-with-me-heading" className="mt-2">
        Work with me
      </SectionTitle>
      <p className="mt-5 max-w-2xl text-balance text-lg text-text-muted">{workWithMe.body}</p>
      <a
        href="#contact"
        className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
      >
        {workWithMe.ctaLabel}
      </a>
    </Section>
  );
}
