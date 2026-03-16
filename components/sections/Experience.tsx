"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Experience
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl">
              Roles where I built production systems, reduced costs, and improved model and platform reliability.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              My experience sits at the intersection of machine learning systems, backend engineering,
              and applied product delivery. The work below reflects both technical depth and measurable
              execution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Throughline
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Build systems that are intelligent under the hood and calm, reliable, and measurable in production.
            </p>
          </motion.div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <ExperienceCard key={`${exp.company}-${exp.role}-${exp.dateRange}`} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
