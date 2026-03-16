"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects, categoryLabels } from "@/lib/data";
import type { ProjectCategory } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

type FilterKey = "all" | ProjectCategory;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: "All" },
    { key: "ai-ml", label: "AI / ML" },
    { key: "full-stack", label: "Full Stack" },
    { key: "backend", label: "Backend" },
    { key: "research", label: "Research" },
  ];

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="relative min-h-screen px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 dot-background" />
      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/"
          className="group mb-10 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            All Projects
          </h1>
          <p className="max-w-2xl text-[var(--foreground-secondary)]">
            Systems and applications I have built and am building &mdash; from
            production RAG pipelines to distributed training infrastructure.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10 flex flex-wrap gap-2"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                filter === f.key
                  ? "bg-[var(--accent)]/10 text-[var(--accent)]"
                  : "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--foreground)]"
              }`}
            >
              {f.label}
              <span className="ml-1.5 text-xs text-[var(--muted)]">
                (
                {f.key === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === f.key).length}
                )
              </span>
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-[var(--muted)]">
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
