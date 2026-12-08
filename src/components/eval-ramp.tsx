"use client";

import { motion, useReducedMotion as useMotionReducedMotion } from "motion/react";
import type { frontdeskAI } from "@/lib/content";

export function EvalRamp({
  steps,
}: {
  steps: (typeof frontdeskAI)["evalProgression"];
}) {
  const reduceMotion = useMotionReducedMotion();

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <p className="font-mono text-xs text-text-muted">eval suite · pass rate per revision</p>
      <div className="mt-5 flex items-end gap-6">
        {steps.map((step, i) => {
          const pct = Math.round((step.score / step.total) * 100);
          const isFull = step.score === step.total;
          return (
            <div key={step.label} className="flex flex-1 flex-col items-center gap-2">
              <span className="font-mono text-sm text-text">
                {step.score}/{step.total}
              </span>
              <div className="flex h-28 w-full items-end overflow-hidden rounded-md bg-bg">
                <motion.div
                  initial={reduceMotion ? { height: `${pct}%` } : { height: 0 }}
                  whileInView={{ height: `${pct}%` }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full"
                  style={{ background: isFull ? "var(--color-pass)" : "var(--color-accent)" }}
                />
              </div>
              <span className="font-mono text-xs text-text-muted">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
