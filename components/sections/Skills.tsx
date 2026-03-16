"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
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
            STACK
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--white)] sm:text-4xl lg:text-5xl">
            Tech I use
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-lg border border-[var(--gray-800)]"
        >
          <div className="flex items-center gap-2 border-b border-[var(--gray-800)] bg-[var(--gray-950)] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-4 font-mono text-xs text-[var(--gray-600)]">
              rajvi@portfolio ~ $
            </span>
          </div>

          <div className="bg-black p-5 sm:p-6 lg:p-8">
            <div className="mb-6 font-mono text-sm text-[var(--gray-400)]">
              <span className="text-[var(--green)]">$</span> skills --list
              --verbose
            </div>

            <div className="space-y-5">
              {skillCategories.map((category, i) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                >
                  <div className="mb-2 font-mono text-xs text-[var(--green)]">
                    {">"} {category.name}
                  </div>
                  <div className="flex flex-wrap gap-x-1 gap-y-1 pl-4">
                    {category.skills.map((skill, j) => (
                      <span key={skill} className="font-mono text-sm text-[var(--gray-400)]">
                        {skill}
                        {j < category.skills.length - 1 && (
                          <span className="text-[var(--gray-700)]">
                            {" / "}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 font-mono text-sm">
              <span className="text-[var(--green)]">$</span>
              <span className="animate-blink text-[var(--green)]"> _</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
