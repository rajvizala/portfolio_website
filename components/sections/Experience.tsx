"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Career</span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
            Experience
          </h2>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Roles where I shipped production systems, optimized for scale, and
            drove measurable impact.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[9px] top-2 bottom-0 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/30 to-transparent md:left-[9px]" />

          {experiences.map((exp, i) => (
            <ExperienceCard
              key={`${exp.company}-${exp.role}`}
              experience={exp}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
