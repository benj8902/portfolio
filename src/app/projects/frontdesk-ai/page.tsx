import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Footer } from "@/components/footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/ui/container";
import { Eyebrow, Section, SectionTitle, TraceConnector } from "@/components/ui/section";
import { frontdeskAI, frontdeskCaseStudy, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `${frontdeskAI.name} — Case Study`,
  description: frontdeskCaseStudy.problem,
};

export default function FrontdeskCaseStudyPage() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-sm">
        <Container className="flex items-center justify-between py-4">
          <Link
            href="/"
            className="font-mono text-sm text-text-muted transition-colors hover:text-accent"
          >
            ← {site.name}
          </Link>
          <ThemeToggle />
        </Container>
      </header>

      <main id="main">
        <Section id="overview" aria-labelledby="overview-heading" className="pt-16 sm:pt-20">
          <Eyebrow>Case study</Eyebrow>
          <SectionTitle id="overview-heading" className="mt-2">
            {frontdeskAI.name}
          </SectionTitle>
          <p className="mt-5 max-w-2xl text-balance text-lg text-text-muted">
            {frontdeskAI.oneLiner}
          </p>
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
          </div>
        </Section>

        <TraceConnector />

        <Section id="problem" aria-labelledby="problem-heading">
          <Eyebrow>The problem</Eyebrow>
          <SectionTitle id="problem-heading" className="mt-2">
            After-hours leads were falling through
          </SectionTitle>
          <p className="mt-5 max-w-2xl text-balance text-text-muted">{frontdeskCaseStudy.problem}</p>
        </Section>

        <TraceConnector />

        <Section id="architecture" aria-labelledby="architecture-heading">
          <Eyebrow>Architecture</Eyebrow>
          <SectionTitle id="architecture-heading" className="mt-2">
            Widget in, grounded answer out
          </SectionTitle>
          <p className="mt-5 max-w-2xl text-balance text-text-muted">
            Every tenant shares the same Next.js API and Claude integration, but no tenant can see
            another&rsquo;s data: Postgres row-level security scopes both the live conversation and
            the owner dashboard to a single business.
          </p>
          <div className="mt-10 max-w-3xl rounded-xl border border-border bg-surface p-6 sm:p-8">
            <ArchitectureDiagram />
          </div>
        </Section>

        <TraceConnector />

        <Section id="debugging" aria-labelledby="debugging-heading" className="bg-surface/40">
          <Eyebrow>Debugging story</Eyebrow>
          <SectionTitle id="debugging-heading" className="mt-2">
            {frontdeskCaseStudy.debuggingStory.title}
          </SectionTitle>
          <div className="mt-6 max-w-2xl space-y-4 text-balance text-text-muted">
            {frontdeskCaseStudy.debuggingStory.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <TraceConnector />

        <Section id="wrap-up" aria-labelledby="wrap-up-heading">
          <SectionTitle id="wrap-up-heading">Try it yourself</SectionTitle>
          <div className="mt-6 flex flex-wrap gap-4">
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
              href="/"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Back to home
            </Link>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
