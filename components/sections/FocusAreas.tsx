"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, Database } from "lucide-react";
import { focusAreas } from "@/lib/data";

const icons = [BrainCircuit, Database, Code2];

export default function FocusAreas() {
  return (
    <section id="expertise" className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [01]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Capabilities
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              The three lanes I keep returning to.
            </p>
          </motion.div>
        </div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="max-w-3xl text-sm leading-8 text-[var(--muted)] sm:text-base"
          >
            The strongest engineers are not trapped in one layer of the stack. I like moving from
            model behavior to backend mechanics to the final interface, so the product works as a
            coherent whole instead of a pile of isolated decisions.
          </motion.p>

          <div className="mt-10 border-t border-[var(--border)]">
          {focusAreas.map((area, index) => {
            const Icon = icons[index] ?? BrainCircuit;

            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="grid gap-5 border-b border-[var(--border)] py-7 md:grid-cols-[72px_minmax(0,220px)_minmax(0,1fr)] md:gap-8"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[var(--border)] bg-[rgba(255,122,0,0.06)] text-[var(--accent)]">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold uppercase tracking-[-0.03em] text-[var(--foreground)]">
                    {area.title}
                  </h3>
                </div>
                <div>
                  <p className="text-sm leading-8 text-[var(--muted)] sm:text-base">{area.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {area.chips.map((chip) => (
                      <span
                        key={chip}
                        className="border border-[var(--border)] bg-[rgba(255,122,0,0.04)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--foreground)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
