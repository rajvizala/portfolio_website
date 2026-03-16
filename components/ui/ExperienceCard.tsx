"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import type { experiences } from "@/lib/data";

type Experience = (typeof experiences)[number];

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
}

export default function ExperienceCard({
  experience,
  index = 0,
}: ExperienceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative pl-8 sm:pl-10"
    >
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent" />
      <div className="absolute left-0 top-2 -translate-x-[4.5px] sm:-translate-x-[4px]">
        <div className="h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] transition-colors group-hover:bg-[var(--accent)]" />
      </div>

      <div className="pb-10 last:pb-0 sm:pb-12">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lg font-bold text-[var(--foreground)] transition hover:text-[var(--accent)]"
              >
                {experience.company}
                <ExternalLink size={14} className="text-[var(--muted)]" />
              </a>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-[var(--accent)] sm:text-base">
              {experience.role}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
            <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-1 font-mono text-xs">
              {experience.dateRange}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} />
              {experience.location}
            </span>
          </div>
        </div>

        <ul className="space-y-3">
          {experience.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed text-[var(--foreground-secondary)] sm:text-base"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
