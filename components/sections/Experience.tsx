"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 flex items-end justify-between border-b border-[var(--border)] pb-6"
        >
          <div>
            <span className="label mb-2 block text-[var(--fg-2)]">Career</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
              Experience
            </h2>
          </div>
          <span className="label text-[var(--fg-2)]">
            {experiences.length} roles
          </span>
        </motion.div>

        <div>
          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${i}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="border-b border-[var(--border)] py-10 last:border-0"
            >
              {/* Row header */}
              <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="mono label mb-1.5 text-[var(--fg-2)]">
                    {exp.dateRange}
                  </p>
                  <h3 className="text-lg font-bold text-[var(--fg)] sm:text-xl">
                    {exp.company}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--orange)]">
                    {exp.role}
                  </p>
                </div>
                <span className="label mt-1 shrink-0 text-[var(--fg-2)] sm:text-right">
                  {exp.location}
                </span>
              </div>

              {/* Bullets */}
              <ul className="space-y-3">
                {exp.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-sm leading-relaxed text-[var(--fg-2)]"
                  >
                    <span className="mt-0.5 shrink-0 text-[var(--orange)]">
                      —
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
