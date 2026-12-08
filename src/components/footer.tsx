import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 text-center font-mono text-xs text-text-muted sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href={site.resumeHref} className="transition-colors hover:text-accent">
          Resume (PDF)
        </a>
      </div>
    </footer>
  );
}
