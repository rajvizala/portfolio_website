"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

export default function ProjectCard({
  project,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  const content = (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`group relative flex h-full flex-col overflow-hidden border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,122,0,0.05),rgba(255,122,0,0.01))] p-6 transition hover:border-[var(--accent)] ${
        featured ? "min-h-[520px] md:p-8" : "md:p-7"
      }`}
    >
      <div className="pointer-events-none absolute -right-4 top-4 font-mono text-[4.75rem] font-semibold leading-none tracking-[-0.08em] text-[rgba(255,122,0,0.08)] sm:text-[5.6rem]">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
              project.status === "Built"
                ? "border border-[var(--accent)] bg-[rgba(255,122,0,0.08)] text-[var(--accent)]"
                : "border border-[var(--border)] bg-[var(--background-elevated)] text-[var(--muted)]"
            }`}
          >
            {project.status}
          </span>
          <span className="border border-[var(--border)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
            {project.category}
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
          {project.year}
        </span>
      </div>

      <div className="relative mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
            {project.subtitle}
          </p>
          <h3 className="mt-3 max-w-[18rem] text-2xl font-semibold uppercase leading-[0.98] tracking-[-0.05em] text-[var(--foreground)] sm:max-w-none sm:text-3xl">
            {project.title}
          </h3>
        </div>
        {project.link && (
          <span className="border border-[var(--border)] p-2 text-[var(--muted)] transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>

      <p
        className={`relative text-[var(--muted)] ${
          featured ? "max-w-2xl text-base leading-8 sm:text-lg" : "text-sm leading-7 sm:text-base"
        }`}
      >
        {project.description}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="relative mt-7 space-y-3 text-sm text-[var(--foreground)]/92">
          {project.highlights.slice(0, featured ? 3 : 2).map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 bg-[var(--accent)]" />
              <span className="leading-7">{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="relative mt-7 flex flex-wrap gap-2.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="relative mt-auto flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5 text-sm">
        <span className="font-medium text-[var(--muted)]">
          {project.status === "Built"
            ? "Shipped as a hands-on portfolio build"
            : "Intentional roadmap project for the next build cycle"}
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          {project.link ? "View project" : project.status === "Built" ? "Case study" : "Planned build"}
        </span>
      </div>
    </motion.article>
  );

  if (project.link) {
    return (
      <Link href={project.link} className="block" target="_blank" rel="noopener noreferrer">
        {content}
      </Link>
    );
  }

  return content;
}
