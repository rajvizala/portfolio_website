"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { personal } from "@/lib/data";

const roles = [
  "AI Engineer",
  "Full-Stack Developer",
  "ML Systems Builder",
  "Distributed Systems Architect",
];

const stats = [
  { value: "3.75", label: "Masters GPA" },
  { value: "9.99", label: "Undergrad · Gold Medalist" },
  { value: "55%+", label: "Inference cost reduced" },
  { value: "6+", label: "End-to-end projects" },
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28">
      {/* Very subtle orange ambient glow top-left */}
      <div className="pointer-events-none absolute -left-48 -top-48 h-[500px] w-[500px] rounded-full bg-[var(--orange)]/6 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Availability tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex items-center gap-2.5"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--orange)] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--orange)]" />
          </span>
          <span className="label text-[var(--fg-2)]">
            {personal.location} &nbsp;·&nbsp; Open to opportunities
          </span>
        </motion.div>

        {/* Giant name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-display text-[var(--fg)]">RAJVI</h1>
          <h1 className="text-display">
            <span className="text-[var(--orange)]">ZALA</span>
            <span className="text-[var(--fg-2)]">.</span>
          </h1>
        </motion.div>

        {/* Animated role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-8 flex items-center gap-3"
        >
          <span className="h-px w-8 shrink-0 bg-[var(--orange)]" />
          <div className="h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={idx}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                className="text-sm font-medium text-[var(--fg-2)] sm:text-base"
              >
                {roles[idx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Separator line — animates in */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
          className="mt-10 h-px origin-left bg-[var(--border)]"
        />

        {/* Description + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.7 }}
          className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-sm leading-relaxed text-[var(--fg-2)] sm:text-base">
            Masters in AI from University at Buffalo. Building production-grade
            distributed systems, RAG pipelines, and ML inference infrastructure
            that ships and scales.
          </p>

          <div className="flex flex-shrink-0 flex-wrap items-center gap-6">
            <Link
              href="/#projects"
              className="group flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:text-[var(--orange)]"
            >
              View work
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={`mailto:${personal.email}`}
              className="border-b border-[var(--orange)] pb-px text-sm font-semibold text-[var(--orange)]"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.9 }}
          className="mt-20 grid grid-cols-2 gap-8 border-t border-[var(--border)] pt-10 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-extrabold text-[var(--fg)] sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 label text-[var(--fg-2)]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
