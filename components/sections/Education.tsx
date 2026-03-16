"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [06]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Education
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Academic foundation in AI, distributed systems, and software engineering.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((edu, i) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex border border-[var(--border)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
                    {edu.date}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold uppercase leading-[1.02] tracking-[-0.04em] text-[var(--foreground)]">
                    {edu.institution}
                  </h3>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                    {edu.degree}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">{edu.notes}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
