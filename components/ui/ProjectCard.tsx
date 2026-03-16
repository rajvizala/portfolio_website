"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, CheckCircle2, Sparkles } from "lucide-react";
import type { Project } from "@/lib/data";
import { categoryLabels, categoryColors } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

const statusConfig = {
  completed: { icon: CheckCircle2, label: "Completed", color: "text-emerald-400" },
  "in-progress": { icon: Clock, label: "In Progress", color: "text-amber-400" },
  planned: { icon: Sparkles, label: "Coming Soon", color: "text-indigo-400" },
};

export default function ProjectCard({
  project,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  const status = statusConfig[project.status];
  const StatusIcon = status.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[var(--border)] to-transparent opacity-100 transition-opacity group-hover:from-indigo-500/30 group-hover:to-purple-500/10" />
      <div
        className={`relative flex h-full flex-col rounded-2xl bg-[var(--card)] transition-colors group-hover:bg-[var(--card-hover)] ${
          featured ? "p-6 sm:p-8" : "p-5 sm:p-6"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block rounded-md bg-gradient-to-r ${
                categoryColors[project.category]
              } px-2.5 py-1 text-xs font-semibold text-white`}
            >
              {categoryLabels[project.category]}
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${status.color}`}>
              <StatusIcon size={12} />
              {status.label}
            </span>
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-1.5 text-[var(--muted)] transition hover:bg-[var(--background)] hover:text-[var(--accent)]"
            >
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        <h3
          className={`mb-1 font-bold text-[var(--foreground)] ${
            featured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {project.title}
        </h3>
        <p className="mb-3 text-sm font-medium text-[var(--accent)]">
          {project.subtitle}
        </p>
        <p
          className={`mb-5 leading-relaxed text-[var(--foreground-secondary)] ${
            featured ? "text-sm sm:text-base" : "text-sm"
          }`}
        >
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <ul className="mb-5 space-y-2">
            {project.highlights
              .slice(0, featured ? 2 : 1)
              .map((h, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[var(--foreground-secondary)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {h}
                </li>
              ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-xs text-[var(--foreground-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
