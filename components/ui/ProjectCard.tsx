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
      className={`group flex h-full flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_90px_-44px_rgb(var(--shadow-color)/0.7)] backdrop-blur transition hover:border-[var(--ring)] hover:translate-y-[-3px] ${
        featured ? "md:p-8" : "md:p-7"
      }`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
              project.status === "Built"
                ? "bg-[var(--accent)]/12 text-[var(--accent)]"
                : "bg-[var(--accent-muted)]/12 text-[var(--accent-muted)]"
            }`}
          >
            {project.status}
          </span>
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
            {project.category}
          </span>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
          {project.year}
        </span>
      </div>

      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">{project.subtitle}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
          {project.title}
          </h3>
        </div>
        {project.link && (
          <span className="rounded-full border border-[var(--border)] p-2 text-[var(--muted)] transition group-hover:text-[var(--accent)]">
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>

      <p
        className={`text-[var(--muted)] ${
          featured ? "text-base leading-8 sm:text-lg" : "text-sm leading-7 sm:text-base"
        }`}
      >
        {project.description}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="mt-6 space-y-3 text-sm text-[var(--foreground)]/92">
          {project.highlights.slice(0, featured ? 3 : 2).map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))]" />
              <span className="leading-7">{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap gap-2.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/88 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5 text-sm">
        <span className="font-medium text-[var(--muted)]">
          {project.status === "Built"
            ? "Shipped as a hands-on portfolio build"
            : "Intentional roadmap project for the next build cycle"}
        </span>
        <span className="font-semibold text-[var(--accent)]">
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
