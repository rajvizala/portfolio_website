"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-indigo-500 to-transparent" />
            <span className="font-mono text-sm text-[var(--accent)]">
              {"// education"}
            </span>
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Academic Background
          </h2>
          <p className="max-w-2xl text-[var(--foreground-secondary)]">
            Foundations in AI, distributed systems, and computer engineering.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[var(--border)] to-transparent opacity-100 transition-opacity group-hover:from-indigo-500/30 group-hover:to-purple-500/10" />
              <div className="relative flex h-full flex-col rounded-2xl bg-[var(--card)] p-6 sm:p-8">
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                    <GraduationCap size={24} className="text-[var(--accent)]" />
                  </div>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-xs text-[var(--muted)]">
                    {edu.date}
                  </span>
                </div>

                <h3 className="mb-1 text-lg font-bold text-[var(--foreground)]">
                  {edu.institution}
                </h3>
                <p className="mb-4 text-sm font-semibold text-[var(--accent)]">
                  {edu.degree}
                </p>
                <p className="mb-4 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                  {edu.notes}
                </p>

                {edu.highlight && (
                  <div className="mt-auto inline-flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-sm text-amber-400">
                    <Award size={14} />
                    {edu.highlight}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
