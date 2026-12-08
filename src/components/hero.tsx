import { site } from "@/lib/content";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <div className="absolute inset-0 -z-10">
          <HeroVisual />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-bg/10 sm:via-bg/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-8">
        <div className="max-w-xl">
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-4 text-lg text-text-muted sm:text-xl">{site.role}</p>
          <p className="mt-6 max-w-md text-balance text-base text-text sm:text-lg">
            {site.tagline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#frontdesk-ai"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              See FrontDesk AI
            </a>
            <a
              href={site.resumeHref}
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
