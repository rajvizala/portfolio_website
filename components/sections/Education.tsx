"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Education
          </p>
          <h2 className="mt-3 mb-2 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl">
            Education
          </h2>
          <p className="max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Academic grounding in artificial intelligence, distributed systems, and software engineering,
            paired with strong performance and consistent technical rigor.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((edu, i) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_80px_-42px_rgb(var(--shadow-color)/0.58)] backdrop-blur sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    {edu.date}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[var(--foreground)]">
                  {edu.institution}
                  </h3>
                  <p className="mt-3 text-base font-medium text-[var(--accent)]">{edu.degree}</p>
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
