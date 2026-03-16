"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Background</span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
            Education
          </h2>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Academic foundation in artificial intelligence, algorithms, and
            computer engineering.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white/[0.025] p-7 transition-all duration-300 hover:border-[var(--accent)]/20 hover:shadow-xl hover:shadow-[var(--accent)]/5"
            >
              {/* Gradient corner accent */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--accent)]/5 blur-2xl transition-all duration-500 group-hover:bg-[var(--accent)]/10" />

              {/* Icon */}
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <GraduationCap size={22} />
              </div>

              {/* Institution */}
              <h3 className="mb-1 text-lg font-bold text-[var(--fg)]">
                {edu.institution}
              </h3>

              {/* Degree */}
              <p className="mb-1 text-sm font-medium text-[var(--accent)]">
                {edu.degree}
              </p>

              {/* GPA / date */}
              <div className="mb-4 flex items-center gap-3 text-sm text-[var(--fg-2)]">
                <span>{edu.notes}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--fg-2)]/40" />
                <span>{edu.date}</span>
              </div>

              {/* Highlights / tags */}
              <div className="flex flex-wrap gap-2">
                {edu.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[var(--fg-2)]"
                  >
                    {tag === "Gold Medalist" || tag === "Rank 1" ? (
                      <Award size={10} className="text-amber-400" />
                    ) : (
                      <BookOpen size={10} />
                    )}
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
