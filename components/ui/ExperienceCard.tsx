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
      className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_80px_-42px_rgb(var(--shadow-color)/0.62)] backdrop-blur sm:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--background-elevated)]/92 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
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
                className="text-xl font-semibold tracking-tight text-[var(--foreground)] transition hover:text-[var(--accent)]"
              >
                {experience.company}
              </a>
              <p className="mt-2 text-base font-medium text-[var(--accent)]">{experience.role}</p>
            </div>
            <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Experience
            </span>
          </div>

          <ul className="mt-6 space-y-3">
            {experience.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background-elevated)]/72 p-4"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))]" />
                <span className="text-sm leading-7 text-[var(--foreground)]/92 sm:text-base">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
