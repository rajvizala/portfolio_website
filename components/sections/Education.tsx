"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-[var(--green)]">
            EDUCATION
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--white)] sm:text-4xl lg:text-5xl">
            Background
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group border border-[var(--gray-800)] p-6 transition-colors hover:border-[var(--gray-700)] sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between">
                <span className="font-mono text-xs text-[var(--gray-600)]">
                  {edu.date}
                </span>
                <span className="rounded-full bg-[var(--green)] px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider text-black">
                  {edu.highlight}
                </span>
              </div>

              <h3 className="mb-1 font-display text-xl font-bold text-[var(--white)]">
                {edu.institution}
              </h3>
              <p className="mb-1 text-sm text-[var(--gray-400)]">
                {edu.location}
              </p>
              <p className="mb-4 text-sm font-medium text-[var(--green)]">
                {edu.degree}
              </p>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-[var(--white)]">
                  {edu.gpa}
                </span>
                <span className="font-mono text-xs text-[var(--gray-600)]">
                  GPA
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--gray-600)]">
                {edu.notes}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
