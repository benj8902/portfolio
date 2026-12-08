import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { TiltCard } from "@/components/ui/tilt-card";
import { saucedemo } from "@/lib/content";

export function SaucedemoSection() {
  return (
    <Section id="testing" aria-labelledby="testing-heading">
      <Eyebrow>Testing</Eyebrow>
      <SectionTitle id="testing-heading" className="mt-2">
        {saucedemo.name}
      </SectionTitle>

      <TiltCard className="mt-8">
        <div className="p-8">
          <p className="max-w-2xl text-balance text-lg text-text-muted">{saucedemo.oneLiner}</p>
          <ul className="mt-6 space-y-3 text-text-muted">
            {saucedemo.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={saucedemo.repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            View repo
          </a>
        </div>
      </TiltCard>
    </Section>
  );
}
