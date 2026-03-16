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
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative pl-8 pb-12 last:pb-0 md:pl-10"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center">
        <div className="h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_8px_var(--accent)]" />
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-[var(--border)] bg-white/[0.025] p-6 transition-all duration-200 hover:border-[var(--accent)]/20 hover:shadow-lg hover:shadow-[var(--accent)]/5">
        {/* Header */}
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-base font-bold text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
              >
                {experience.company}
                <ExternalLink
                  size={13}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </a>
            </div>
            <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
              {experience.role}
            </p>
          </div>
          <div className="flex flex-col gap-1 text-xs text-[var(--fg-2)] sm:items-end">
            <span className="font-medium">{experience.dateRange}</span>
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {experience.location}
            </span>
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-2.5">
          {experience.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-[var(--fg-2)]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/60" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
