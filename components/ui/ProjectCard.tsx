"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Zap } from "lucide-react";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

const categoryLabel: Record<string, string> = {
  "ai-ml": "AI / ML",
  fullstack: "Full Stack",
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      className={`group flex h-full flex-col border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--orange)]/40 ${
        featured ? "md:p-7" : ""
      }`}
    >
      {/* Status + category */}
      <div className="mb-4 flex items-center justify-between">
        <span className="label text-[var(--fg-2)]">
          {categoryLabel[project.category] ?? project.category}
        </span>
        <span
          className={`label flex items-center gap-1 ${
            isInDev ? "text-[var(--fg-2)]" : "text-[var(--orange)]"
          }`}
        >
          {isInDev ? (
            <>
              <Zap size={10} /> In Dev
            </>
          ) : (
            <>● Live</>
          )}
        </span>
      </div>

      {/* Title */}
      <h3 className="mb-1 text-base font-bold text-[var(--fg)] transition-colors group-hover:text-[var(--orange)] sm:text-lg">
        {project.title}
      </h3>
      <p className="mb-3 text-xs font-medium text-[var(--orange)]">
        {project.subtitle}
      </p>

      {/* Description */}
      <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--fg-2)]">
        {project.description}
      </p>

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <ul className="mb-5 space-y-2">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-[var(--fg-2)]">
              <span className="mt-0.5 shrink-0 text-[var(--orange)]">—</span>
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* Tech + link */}
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="mono rounded bg-[var(--border)] px-2 py-0.5 text-[0.65rem] text-[var(--fg-2)]"
            >
              {t}
            </span>
          ))}
        </div>
        {project.link && (
          <ExternalLink
            size={14}
            className="shrink-0 text-[var(--fg-2)] transition-colors group-hover:text-[var(--orange)]"
          />
        )}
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
