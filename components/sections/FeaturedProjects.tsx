"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";

const categoryLabel: Record<string, string> = {
  "ai-ml": "AI / ML",
  fullstack: "Full Stack",
  "distributed-systems": "Distributed Systems",
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 flex items-end justify-between border-b border-[var(--border)] pb-6"
        >
          <div>
            <span className="label mb-2 block text-[var(--fg-2)]">
              Selected Work
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
              Projects
            </h2>
          </div>
          <span className="label text-[var(--fg-2)] sm:block">
            {projects.length} total
          </span>
        </motion.div>

        {/* Project rows */}
        <div>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group -mx-4 cursor-default border-b border-[var(--border)] px-4 py-6 transition-colors duration-200 hover:bg-[var(--orange-dim)] sm:-mx-6 sm:px-6 sm:py-7 lg:-mx-8 lg:px-8"
            >
              <div className="flex items-start gap-4 sm:gap-6">
                {/* Number */}
                <span className="mono w-8 shrink-0 pt-0.5 text-[var(--fg-2)] transition-colors group-hover:text-[var(--orange)]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    {/* Left: name + meta */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-bold text-[var(--fg)] transition-colors group-hover:text-[var(--orange)] sm:text-lg">
                          {project.title}
                        </h3>
                        <span
                          className={`label ${
                            project.status === "production"
                              ? "text-[var(--orange)]"
                              : "text-[var(--fg-2)]"
                          }`}
                        >
                          {project.status === "production"
                            ? "● Live"
                            : "○ In Dev"}
                        </span>
                      </div>

                      <p className="mb-3 text-sm text-[var(--fg-2)]">
                        {project.subtitle}
                      </p>

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="mono rounded bg-[var(--border)] px-2 py-0.5 text-[0.65rem] text-[var(--fg-2)]"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="mono rounded bg-[var(--border)] px-2 py-0.5 text-[0.65rem] text-[var(--fg-2)]">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right: category + arrow */}
                    <div className="flex items-center gap-3 self-start sm:shrink-0">
                      <span className="label hidden text-[var(--fg-2)] sm:block">
                        {categoryLabel[project.category] ?? project.category}
                      </span>
                      <span className="text-[var(--fg-2)] opacity-0 transition-all group-hover:translate-x-1 group-hover:text-[var(--orange)] group-hover:opacity-100">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
