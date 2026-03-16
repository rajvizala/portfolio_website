"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Server, Cloud, Database, Activity } from "lucide-react";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code2 size={18} />,
  brain: <Brain size={18} />,
  server: <Server size={18} />,
  cloud: <Cloud size={18} />,
  database: <Database size={18} />,
  activity: <Activity size={18} />,
};

const accentColors = [
  "text-[var(--accent)] bg-[var(--accent)]/10",
  "text-[var(--accent-2)] bg-[var(--accent-2)]/10",
  "text-[var(--accent-3)] bg-[var(--accent-3)]/10",
  "text-sky-400 bg-sky-400/10",
  "text-pink-400 bg-pink-400/10",
  "text-orange-400 bg-orange-400/10",
];

const pillColors = [
  "ring-[var(--accent)]/15 text-[var(--fg-2)] hover:ring-[var(--accent)]/35 hover:text-[var(--fg)]",
  "ring-[var(--accent-2)]/15 text-[var(--fg-2)] hover:ring-[var(--accent-2)]/35 hover:text-[var(--fg)]",
  "ring-[var(--accent-3)]/15 text-[var(--fg-2)] hover:ring-[var(--accent-3)]/35 hover:text-[var(--fg)]",
  "ring-sky-400/15 text-[var(--fg-2)] hover:ring-sky-400/35 hover:text-[var(--fg)]",
  "ring-pink-400/15 text-[var(--fg-2)] hover:ring-pink-400/35 hover:text-[var(--fg)]",
  "ring-orange-400/15 text-[var(--fg-2)] hover:ring-orange-400/35 hover:text-[var(--fg)]",
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Toolkit</span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
            Skills
          </h2>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Technologies, tools, and frameworks I use to build production-ready
            systems and AI applications.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group rounded-2xl border border-[var(--border)] bg-white/[0.025] p-6 transition-all duration-300 hover:border-[var(--accent)]/15 hover:shadow-lg hover:shadow-black/20"
            >
              {/* Icon + name */}
              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${accentColors[i % accentColors.length]}`}
                >
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-sm font-semibold text-[var(--fg)]">
                  {category.name}
                </h3>
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`cursor-default rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs font-medium ring-1 transition-all duration-150 ${pillColors[i % pillColors.length]}`}
                  >
                    {skill}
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
