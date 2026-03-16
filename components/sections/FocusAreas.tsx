"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, Database } from "lucide-react";
import { focusAreas } from "@/lib/data";

const icons = [BrainCircuit, Database, Code2];

export default function FocusAreas() {
  return (
    <section id="expertise" className="scroll-mt-24 px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Focus areas
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl">
              End-to-end engineering across AI, backend infrastructure, and polished product delivery.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base"
          >
            The strongest teams need engineers who can move fluidly between experimentation,
            architecture, and user-facing execution. That is the lens I bring to every build.
          </motion.p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {focusAreas.map((area, index) => {
            const Icon = icons[index] ?? BrainCircuit;

            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_80px_-40px_rgb(var(--shadow-color)/0.6)] backdrop-blur transition hover:border-[var(--ring)] hover:translate-y-[-2px] sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] text-white shadow-lg">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--foreground)]">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
                  {area.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {area.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/88 px-3 py-2 text-sm font-medium text-[var(--foreground)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
