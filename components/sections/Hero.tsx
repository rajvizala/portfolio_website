"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { hero, personal } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] shadow-[0_18px_48px_-30px_rgb(var(--shadow-color)/0.45)] backdrop-blur"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <span className="font-medium text-[var(--accent)]">{hero.eyebrow}</span>
            <span className="hidden text-[var(--muted)] sm:inline">{personal.location}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="max-w-4xl text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl xl:text-7xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 max-w-4xl text-xl font-semibold leading-tight text-[var(--foreground)]/95 sm:text-2xl lg:text-3xl"
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-8 space-y-4"
          >
            {hero.valueProps.map((prop, i) => (
              <div
                key={prop}
                className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_20px_60px_-38px_rgb(var(--shadow-color)/0.55)] backdrop-blur"
              >
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] text-sm font-semibold text-white">
                  0{i + 1}
                </span>
                <p className="text-sm leading-7 text-[var(--foreground)]/92 sm:text-base">{prop}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] px-6 py-3 text-sm font-semibold text-white shadow-[0_24px_50px_-24px_rgb(var(--shadow-color)/0.7)] transition hover:translate-y-[-1px]"
            >
              Explore projects
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] backdrop-blur transition hover:border-[var(--accent)]/30 hover:text-[var(--accent)]"
            >
              <Mail size={16} />
              Contact me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-x-10 top-4 -z-10 h-56 rounded-full bg-[radial-gradient(circle,rgba(109,94,252,0.28),transparent_68%)] blur-3xl" />
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_32px_120px_-48px_rgb(var(--shadow-color)/0.8)] backdrop-blur sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  Impact at a glance
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Graduate-level AI experience paired with product-oriented engineering across backend systems and modern interfaces.
                </p>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Available
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--background-elevated)]/88 p-5"
                >
                  <p className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-[var(--border)] bg-[linear-gradient(135deg,rgba(109,94,252,0.12),rgba(56,189,248,0.12))] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                Signature stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {hero.signatureStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/92 px-3 py-2 text-sm font-medium text-[var(--foreground)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-[var(--ring)] bg-[var(--background-elevated)]/88 p-5">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                Currently optimizing for
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Product-quality AI experiences, dependable platform architecture, and web interfaces that still feel strong on mobile while becoming far more compelling on desktop.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
