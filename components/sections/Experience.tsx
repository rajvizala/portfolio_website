"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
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
            EXPERIENCE
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--white)] sm:text-4xl lg:text-5xl">
            Where I shipped
          </h2>
        </motion.div>

        <div className="border-t border-[var(--gray-800)]">
          {experiences.map((exp, i) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group border-b border-[var(--gray-800)] py-10 lg:py-12"
            >
              <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-12">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-lg font-bold text-[var(--white)] transition-colors hover:text-[var(--green)] sm:text-xl"
                    >
                      {exp.company}
                    </a>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--gray-700)]"
                    />
                  </div>
                  <p className="mb-2 text-sm font-medium text-[var(--green)]">
                    {exp.role}
                  </p>
                  <p className="font-mono text-xs text-[var(--gray-600)]">
                    {exp.dateRange}
                  </p>
                  <p className="font-mono text-xs text-[var(--gray-700)]">
                    {exp.location}
                  </p>
                </div>

                <ul className="space-y-3">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-4 text-sm leading-relaxed text-[var(--gray-400)] sm:text-base"
                    >
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-[var(--gray-700)] transition-colors group-hover:bg-[var(--green)]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
