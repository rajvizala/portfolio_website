"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 border-b border-[var(--border)] pb-6"
        >
          <span className="label mb-2 block text-[var(--fg-2)]">Background</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
            Education
          </h2>
        </motion.div>

        <div>
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="border-b border-[var(--border)] py-10 last:border-0"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[var(--fg)] sm:text-xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--orange)]">
                    {edu.degree}
                  </p>
                  <p className="mt-1 text-sm text-[var(--fg-2)]">{edu.notes}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {edu.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="mono label rounded bg-[var(--border)] px-2.5 py-1 text-[var(--fg-2)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="label mt-1 shrink-0 text-[var(--fg-2)] sm:text-right">
                  {edu.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
