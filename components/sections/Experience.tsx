"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [03]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Experience
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Work shaped around shipped systems, reliability, and measurable outcomes.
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
              Throughline
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              Most of my work lives where product ambition meets infrastructure reality: model quality,
              latency, retrieval relevance, operating cost, and platform reliability all matter at once.
            </p>
          </motion.div>

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <ExperienceCard
                key={`${exp.company}-${exp.role}-${exp.dateRange}`}
                experience={exp}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
