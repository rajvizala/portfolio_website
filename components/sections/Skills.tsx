"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [04]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Stack
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              The toolset behind the systems, services, and interfaces I build.
            </p>
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="mb-10 border border-[var(--border)] bg-[rgba(255,122,0,0.04)] p-6"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              Filter
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              I tend to favor stacks that make systems observable, evolvable, and pleasant to operate.
              That applies as much to AI infrastructure as it does to product-facing code.
            </p>
          </motion.div>

          <div className="border-t border-[var(--border)]">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="grid gap-4 border-b border-[var(--border)] py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8"
            >
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
