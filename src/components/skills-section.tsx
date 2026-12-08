"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Eyebrow, Section, SectionTitle } from "@/components/ui/section";
import { skills } from "@/lib/content";

function SkillGroup({ group, items }: { group: string; items: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <h3 className="font-mono text-xs text-text-muted">{group}</h3>
      <div
        ref={containerRef}
        className="mt-4 flex flex-wrap gap-2.5 rounded-xl border border-dashed border-border/70 p-4"
      >
        {items.map((item) => (
          <motion.div
            key={item}
            drag
            dragConstraints={containerRef}
            dragElastic={0.15}
            dragMomentum={!reduceMotion}
            whileHover={{ scale: 1.06 }}
            whileDrag={{ scale: 1.12, zIndex: 10, cursor: "grabbing" }}
            className="relative cursor-grab touch-none select-none whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1.5 text-sm shadow-sm active:cursor-grabbing"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" aria-labelledby="skills-heading">
      <Eyebrow>Skills</Eyebrow>
      <SectionTitle id="skills-heading" className="mt-2">
        What I work with
      </SectionTitle>
      <p className="mt-3 max-w-xl text-text-muted">Drag them around — they don&rsquo;t bite.</p>

      <div className="mt-8 grid gap-10 sm:grid-cols-2">
        {skills.map((group) => (
          <SkillGroup key={group.group} group={group.group} items={group.items} />
        ))}
      </div>
    </Section>
  );
}
