"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-indigo-500 to-transparent" />
            <span className="font-mono text-sm text-[var(--accent)]">
                {"// experience"}
            </span>
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Where I have
              <br />
              <span className="text-gradient">shipped impact</span>
            </h2>
            <p className="text-[var(--foreground-secondary)]">
              From AI engineering at scale to research on generative
              models &mdash; building production systems that matter.
            </p>
          </motion.div>

          <div>
            {experiences.map((exp, i) => (
              <ExperienceCard
                key={`${exp.company}-${exp.role}`}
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
