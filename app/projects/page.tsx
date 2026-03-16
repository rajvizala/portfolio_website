"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, categoryLabels } from "@/lib/data";
import type { ProjectCategory } from "@/lib/data";

type FilterKey = "all" | ProjectCategory;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: "ALL" },
    { key: "ai-ml", label: "AI / ML" },
    { key: "full-stack", label: "FULL STACK" },
    { key: "backend", label: "BACKEND" },
    { key: "research", label: "RESEARCH" },
  ];

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="group mb-12 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--gray-600)] transition-colors hover:text-[var(--green)]"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-1"
          />
          BACK
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-[var(--green)]">
            ALL WORK
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--white)] sm:text-5xl lg:text-6xl">
            Projects
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12 flex flex-wrap gap-2"
        >
          {filters.map((f) => {
            const count =
              f.key === "all"
                ? projects.length
                : projects.filter((p) => p.category === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-wider transition-all ${
                  filter === f.key
                    ? "border-[var(--green)] text-[var(--green)]"
                    : "border-[var(--gray-800)] text-[var(--gray-600)] hover:border-[var(--gray-700)] hover:text-[var(--gray-400)]"
                }`}
              >
                {f.label}
                <span className="ml-1.5 text-[var(--gray-700)]">
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        <div className="border-t border-[var(--gray-800)]">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative border-b border-[var(--gray-800)]"
            >
              <div className="absolute inset-0 -z-10 bg-[var(--green)] opacity-0 transition-opacity duration-300 group-hover:opacity-[0.03]" />

              <div className="flex flex-col gap-4 py-8 lg:flex-row lg:items-start lg:gap-8">
                <div className="flex items-baseline gap-4 lg:w-16 lg:shrink-0">
                  <span className="font-mono text-xs text-[var(--gray-700)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-xl font-bold text-[var(--white)] transition-colors group-hover:text-[var(--green)] sm:text-2xl">
                      {project.title}
                    </h2>
                    <span className="rounded-full border border-[var(--gray-800)] px-3 py-0.5 font-mono text-[10px] tracking-wider text-[var(--gray-500)]">
                      {categoryLabels[project.category]}
                    </span>
                    {project.status === "planned" && (
                      <span className="rounded-full border border-[var(--green)]/30 px-3 py-0.5 font-mono text-[10px] tracking-wider text-[var(--green)]">
                        COMING SOON
                      </span>
                    )}
                  </div>

                  <p className="mb-3 font-mono text-sm text-[var(--gray-400)]">
                    {project.subtitle}
                  </p>

                  <p className="mb-4 max-w-2xl text-sm leading-relaxed text-[var(--gray-500)]">
                    {project.description}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="mb-4 space-y-1">
                      {project.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm text-[var(--gray-500)]"
                        >
                          <span className="mt-2 h-px w-2 shrink-0 bg-[var(--gray-700)]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--gray-800)] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[var(--gray-600)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--gray-600)] transition-colors group-hover:text-[var(--green)]"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-24 text-center font-mono text-xs text-[var(--gray-600)]">
            No projects in this category.
          </p>
        )}
      </div>
    </div>
  );
}
