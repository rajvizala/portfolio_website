"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Download } from "lucide-react";
import Link from "next/link";
import { hero, personal } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-grid px-4 pb-24 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute -left-48 -top-48 h-[700px] w-[700px] rounded-full bg-[var(--accent)]/8 blur-[120px]" />
        <div className="animate-blob-2 animation-delay-2000 absolute -right-48 top-1/4 h-[600px] w-[600px] rounded-full bg-[var(--accent-2)]/8 blur-[120px]" />
        <div className="animate-blob-3 animation-delay-4000 absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-[var(--accent-3)]/5 blur-[120px]" />
      </div>

      {/* Radial fade at bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--bg)] to-transparent" />

      <div className="relative mx-auto max-w-5xl">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-3)]/25 bg-[var(--accent-3)]/8 px-4 py-2 text-sm font-medium text-[var(--accent-3)]"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-3)] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-3)]" />
          </span>
          Open to new opportunities
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="mb-5 flex items-center gap-1.5 text-sm text-[var(--fg-2)]"
        >
          <MapPin size={13} />
          {personal.location}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-gradient mb-5 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {personal.name}
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6 text-xl font-medium text-[var(--fg-2)] sm:text-2xl lg:text-3xl"
        >
          {hero.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mb-10 max-w-2xl text-base leading-relaxed text-[var(--fg-2)] sm:text-lg"
        >
          {hero.description}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mb-20 flex flex-wrap gap-4"
        >
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/20 transition-all duration-200 hover:opacity-90 hover:shadow-[var(--accent)]/30 hover:shadow-xl"
          >
            View My Work
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white/[0.04] px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-all duration-200 hover:border-[var(--accent)]/30 hover:bg-white/[0.07]"
          >
            <Download size={15} />
            Get In Touch
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.46 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-white/[0.025] p-5 text-center backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent)]/20"
            >
              <div className="text-gradient mb-1 text-3xl font-extrabold sm:text-4xl">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--fg-2)]">{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
