"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import {
  Code2,
  Brain,
  Server,
  Cloud,
  Database,
  Activity,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  Languages: Code2,
  "AI / ML": Brain,
  "Backend & Distributed": Server,
  "Cloud & DevOps": Cloud,
  "Databases & Search": Database,
  "Observability & Tools": Activity,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 dot-background" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-indigo-500 to-transparent" />
            <span className="font-mono text-sm text-[var(--accent)]">
              {"// tech stack"}
            </span>
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Skills & Technologies
          </h2>
          <p className="max-w-2xl text-[var(--foreground-secondary)]">
            The tools I use to build scalable, production-ready systems.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.name] || Code2;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative"
              >
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[var(--border)] to-transparent transition-opacity group-hover:from-indigo-500/20 group-hover:to-transparent" />
                <div className="relative rounded-2xl bg-[var(--card)] p-6 transition-colors group-hover:bg-[var(--card-hover)]">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)]/20">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--foreground)]">
                      {category.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 font-mono text-xs text-[var(--foreground-secondary)] transition-colors hover:border-[var(--accent)]/30 hover:text-[var(--accent)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
