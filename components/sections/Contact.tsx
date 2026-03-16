"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[36px] border border-[var(--border)] bg-[linear-gradient(135deg,rgba(109,94,252,0.14),rgba(56,189,248,0.1),rgba(236,72,153,0.1))] p-8 shadow-[0_32px_120px_-50px_rgb(var(--shadow-color)/0.72)] backdrop-blur sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
            <div className="text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                Let&apos;s build something ambitious
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                Open to AI, backend, and full-stack roles where thoughtful engineering creates real leverage.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
                I am especially interested in teams working on applied AI, developer tools, platform
                engineering, search, and product experiences that demand both technical depth and strong
                execution quality.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Mail size={18} />
                  Email me
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/90 px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:text-[var(--accent)]"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="rounded-[28px] border border-[var(--border)] bg-[var(--background-elevated)]/88 p-6 backdrop-blur sm:p-7">
              <div className="space-y-4">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex flex-col gap-2 rounded-2xl border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Mail size={18} />
                    <span>Email</span>
                  </span>
                  <span className="break-all text-sm text-[var(--muted)] sm:text-right">{personal.email}</span>
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-2 rounded-2xl border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Github size={18} />
                    <span>GitHub</span>
                  </span>
                  <span className="text-sm text-[var(--muted)]">rajvizala</span>
                </a>
                <a
                  href={`tel:${personal.phone}`}
                  className="flex flex-col gap-2 rounded-2xl border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Phone size={18} />
                    <span>Phone</span>
                  </span>
                  <span className="text-sm text-[var(--muted)]">{personal.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
