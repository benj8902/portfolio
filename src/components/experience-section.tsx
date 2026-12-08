import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { experience } from "@/lib/content";

export function ExperienceSection() {
  return (
    <Section id="experience" aria-labelledby="experience-heading" className="bg-surface/40">
      <Eyebrow>Experience</Eyebrow>
      <SectionTitle id="experience-heading" className="mt-2">
        Where I&rsquo;ve worked
      </SectionTitle>

      <div className="mt-10 space-y-10">
        {experience.map((job) => (
          <div key={job.company} className="grid gap-4 sm:grid-cols-[220px_1fr]">
            <div>
              <h3 className="font-display text-xl">{job.title}</h3>
              <p className="mt-1 text-text-muted">{job.company}</p>
              <p className="mt-1 font-mono text-xs text-text-muted">
                {job.location} · {job.period}
              </p>
            </div>
            <ul className="space-y-3 text-text-muted">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
