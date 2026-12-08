import Link from "next/link";
import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { EvalRamp } from "@/components/eval-ramp";
import { frontdeskAI } from "@/lib/content";

export function FrontDeskSection() {
  return (
    <Section id="frontdesk-ai" aria-labelledby="frontdesk-ai-heading" className="bg-surface/40">
      <Eyebrow>Featured project</Eyebrow>
      <SectionTitle id="frontdesk-ai-heading" className="mt-2">
        {frontdeskAI.name}
      </SectionTitle>
      <p className="mt-5 max-w-2xl text-balance text-lg text-text-muted">
        {frontdeskAI.oneLiner}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {frontdeskAI.stack.map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={frontdeskAI.demoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
        >
          Live demo
        </a>
        <a
          href={frontdeskAI.repoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Repo
        </a>
        <Link
          href={frontdeskAI.caseStudyHref}
          className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Read the case study
        </Link>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-4">
          <h3 className="font-display text-xl">What it does</h3>
          <ul className="space-y-3 text-text-muted">
            {frontdeskAI.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {frontdeskAI.videoUrl ? (
            <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-border">
              <iframe
                className="h-full w-full"
                src={frontdeskAI.videoUrl}
                title="FrontDesk AI demo video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="mt-6 flex aspect-video items-center justify-center rounded-xl border border-dashed border-border font-mono text-sm text-text-muted">
              [PLACEHOLDER: 2-minute demo video]
            </div>
          )}
        </div>

        <EvalRamp steps={frontdeskAI.evalProgression} />
      </div>
    </Section>
  );
}
