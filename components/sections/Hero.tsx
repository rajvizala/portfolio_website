"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { hero, personal } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex flex-wrap items-center gap-3 border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--foreground)]"
          >
            <span className="h-2.5 w-2.5 bg-[var(--accent)]" />
            <span className="font-semibold text-[var(--accent)]">{hero.eyebrow}</span>
            <span className="hidden text-[var(--muted)] sm:inline">{personal.location}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)] sm:text-[11px]"
          >
            {personal.name} / available for ambitious AI, backend, and product engineering work
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 max-w-5xl text-[clamp(3.2rem,9vw,7.4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.06em] text-[var(--foreground)]"
          >
            <span className="block">Systems that</span>
            <span className="block text-[var(--accent)]">reason, scale,</span>
            <span className="block">and feel sharp.</span>
          </motion.h1>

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
            className="mt-10 border-t border-[var(--border)]"
          >
            {hero.valueProps.map((prop, i) => (
              <div
                key={prop}
                className="grid gap-4 border-b border-[var(--border)] py-5 md:grid-cols-[72px_minmax(0,1fr)]"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  0{i + 1}
                </span>
                <p className="max-w-2xl text-sm leading-7 text-[var(--foreground)]/92 sm:text-base">{prop}</p>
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
              className="group inline-flex items-center justify-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-black transition hover:bg-[var(--accent-muted)]"
            >
              Explore work
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
          <div className="absolute -right-8 top-10 -z-10 hidden text-[10rem] font-semibold uppercase leading-none tracking-[-0.08em] text-[rgba(255,122,0,0.07)] lg:block">
            DOSSIER
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface-strong)] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                  Current snapshot
                </p>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--muted)]">
                  Graduate-level AI depth, backend engineering instincts, and a product eye that pushes for more than functional output.
                </p>
              </div>
              <span className="border border-[var(--accent)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                Available
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border border-[var(--border)] bg-[rgba(255,122,0,0.04)] p-5"
                >
                  <p className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border border-[var(--border)] p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                Signature stack
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                {hero.signatureStack.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[var(--foreground)]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border border-[var(--border)] p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                Current aim
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Building products where serious engineering does not excuse forgettable design, and strong design does not hide weak systems.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
