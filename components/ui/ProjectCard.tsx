"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, GitBranch, Zap } from "lucide-react";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

const categoryColors: Record<string, string> = {
  "ai-ml": "text-[var(--accent)] bg-[var(--accent)]/10 border-[var(--accent)]/20",
  "fullstack": "text-[var(--accent-2)] bg-[var(--accent-2)]/10 border-[var(--accent-2)]/20",
  "distributed-systems": "text-[var(--accent-3)] bg-[var(--accent-3)]/10 border-[var(--accent-3)]/20",
};

const categoryLabels: Record<string, string> = {
  "ai-ml": "AI / ML",
  "fullstack": "Full Stack",
  "distributed-systems": "Distributed Systems",
};

export default function ProjectCard({
  project,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  const isInDev = project.status === "in-development";

  const content = (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white/[0.025] transition-all duration-300 hover:border-[var(--accent)]/25 hover:shadow-xl hover:shadow-[var(--accent)]/5"
    >
      {/* Gradient top bar */}
      <div
        className={`h-px w-full transition-opacity duration-300 ${
          isInDev
            ? "bg-gradient-to-r from-transparent via-[var(--accent-2)] to-transparent opacity-40 group-hover:opacity-80"
            : "bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40 group-hover:opacity-80"
        }`}
      />

      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:p-7" : ""}`}>
        {/* Header row */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-[var(--fg)] sm:text-lg">
                {project.title}
              </h3>
              {isInDev && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-400">
                  <Zap size={10} />
                  In Dev
                </span>
              )}
              {!isInDev && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-3)]/25 bg-[var(--accent-3)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent-3)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-3)]" />
                  Live
                </span>
              )}
            </div>
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
                categoryColors[project.category] ?? categoryColors["ai-ml"]
              }`}
            >
              {categoryLabels[project.category] ?? project.category}
            </span>
          </div>

          {project.link && (
            <ExternalLink
              size={16}
              className="mt-1 shrink-0 text-[var(--fg-2)] transition-colors group-hover:text-[var(--accent)]"
            />
          )}
        </div>

        {/* Subtitle */}
        <p className="mb-3 text-sm font-medium text-[var(--accent)]">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--fg-2)]">
          {project.description}
        </p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="mb-5 space-y-2">
            {project.highlights.slice(0, 2).map((h, i) => (
              <li key={i} className="flex gap-2.5 text-xs text-[var(--fg-2)]">
                <GitBranch
                  size={12}
                  className="mt-0.5 shrink-0 text-[var(--accent)]/70"
                />
                {h}
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-[var(--fg-2)] ring-1 ring-white/[0.07]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );

  if (project.link) {
    return (
      <Link
        href={project.link}
        className="block h-full"
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </Link>
    );
  }

  return content;
}
