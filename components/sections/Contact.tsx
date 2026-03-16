"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-pink-600/20" />
          <div className="absolute inset-0 grid-background" />

          <div className="relative px-6 py-16 text-center sm:px-12 sm:py-24 lg:py-28">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
                <Mail size={28} className="text-white" />
              </div>
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                {"Let's Build Something"}
                <br />
                <span className="text-gradient">Together</span>
              </h2>
              <p className="mx-auto mb-10 max-w-lg text-[var(--foreground-secondary)] sm:text-lg">
                Open to full-time roles, collaborations, and interesting
                projects. {"Let's"} connect and discuss how I can help.
              </p>

              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  href={`mailto:${personal.email}`}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/30 sm:w-auto"
                >
                  Send an Email
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <div className="flex gap-3">
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground-secondary)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground-secondary)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <p className="mt-8 font-mono text-sm text-[var(--muted)]">
                {personal.email}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
