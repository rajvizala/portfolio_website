"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <div className="border border-[var(--border)] bg-[rgba(255,122,0,0.04)] p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            {experience.dateRange}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-[var(--muted)]">
            <MapPin size={14} />
            {experience.location}
          </span>
        </div>

        <div>
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)] transition hover:text-[var(--accent)]"
              >
                {experience.company}
              </a>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                {experience.role}
              </p>
            </div>
            <span className="border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              Experience
            </span>
          </div>

          <ul className="mt-6 border-t border-[var(--border)]">
            {experience.bullets.map((bullet) => (
              <li
                key={bullet}
                className="grid gap-3 border-b border-[var(--border)] py-4 md:grid-cols-[22px_minmax(0,1fr)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                  ++
                </span>
                <span className="text-sm leading-7 text-[var(--foreground)]/92 sm:text-base">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
