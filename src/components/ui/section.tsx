import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

export function Section({
  id,
  children,
  className,
  containerClassName,
  "aria-labelledby": ariaLabelledBy,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("relative py-20 sm:py-28", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function TraceConnector() {
  return (
    <div className="mx-auto h-16 trace-line" aria-hidden="true" />
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs text-text-muted">{children}</p>
  );
}

export function SectionTitle({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-display text-3xl sm:text-4xl font-medium tracking-tight text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}
