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
          className="border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,122,0,0.08),rgba(255,122,0,0.02))] p-8 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
            <div className="text-left">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                [07] contact
              </p>
              <h2 className="mt-4 max-w-4xl text-[clamp(2.8rem,7vw,5.6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.06em] text-[var(--foreground)]">
                Let&apos;s build something that actually feels considered.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
                I am especially interested in teams working on applied AI, developer tools, platform
                engineering, search, and product experiences that demand both technical depth and strong
                execution quality.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-black"
                >
                  <Mail size={18} />
                  Email me
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--background-elevated)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="border border-[var(--border)] bg-[var(--background-elevated)] p-6 sm:p-7">
              <div className="space-y-4">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex flex-col gap-2 border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Mail size={18} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em]">Email</span>
                  </span>
                  <span className="break-all text-sm text-[var(--muted)] sm:text-right">{personal.email}</span>
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-2 border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Github size={18} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em]">GitHub</span>
                  </span>
                  <span className="text-sm text-[var(--muted)]">rajvizala</span>
                </a>
                <a
                  href={`tel:${personal.phone}`}
                  className="flex flex-col gap-2 border border-[var(--border)] px-4 py-4 text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-3">
                    <Phone size={18} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em]">Phone</span>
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
