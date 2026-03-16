"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, Github, Linkedin, Mail } from "lucide-react";
import { hero, personal } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-background" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[600px] translate-x-1/4 rounded-full bg-gradient-to-bl from-pink-500/8 via-purple-500/5 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-7xl pb-20 pt-24 sm:pt-32 lg:pt-40 xl:pt-48">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_auto] lg:gap-16 xl:gap-20">
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Open to opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--foreground-secondary)]">
                <MapPin size={14} />
                {personal.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
            >
              <span className="block text-[var(--foreground)]">
                {personal.name}
              </span>
              <span className="mt-2 block text-gradient">
                {hero.tagline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-10 max-w-2xl text-base leading-relaxed text-[var(--foreground-secondary)] sm:text-lg lg:text-xl"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-16 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/30"
              >
                Get in Touch
                <Mail size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-all hover:border-[var(--border-hover)] hover:bg-[var(--card-hover)]"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-all hover:border-[var(--border-hover)] hover:bg-[var(--card-hover)]"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid max-w-lg grid-cols-3 gap-6 sm:gap-10"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl lg:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block"
          >
            <div className="relative w-[340px] xl:w-[400px]">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent" />
              <div className="relative rounded-2xl bg-[var(--card)] p-5">
                <div className="mb-4 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                  <div className="h-3 w-3 rounded-full bg-green-500/60" />
                  <span className="ml-3 font-mono text-xs text-[var(--muted)]">
                    about.ts
                  </span>
                </div>
                <pre className="font-mono text-sm leading-relaxed">
                  <code>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-[var(--foreground)]">rajvi</span>{" "}
                    <span className="text-purple-400">=</span>{" "}
                    <span className="text-yellow-400">{"{"}</span>
                    {"\n"}
                    {"  "}
                    <span className="text-indigo-300">role</span>
                    <span className="text-[var(--muted)]">:</span>{" "}
                    <span className="text-emerald-400">{'"AI Engineer"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-indigo-300">focus</span>
                    <span className="text-[var(--muted)]">:</span>{" "}
                    <span className="text-yellow-400">{"["}</span>
                    {"\n"}
                    {"    "}
                    <span className="text-emerald-400">{'"RAG Pipelines"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"    "}
                    <span className="text-emerald-400">{'"Distributed Systems"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"    "}
                    <span className="text-emerald-400">{'"Production ML"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-yellow-400">{"]"}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-indigo-300">stack</span>
                    <span className="text-[var(--muted)]">:</span>{" "}
                    <span className="text-yellow-400">{"["}</span>
                    {"\n"}
                    {"    "}
                    <span className="text-emerald-400">{'"Python"'}</span>
                    <span className="text-[var(--muted)]">,</span>{" "}
                    <span className="text-emerald-400">{'"TypeScript"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"    "}
                    <span className="text-emerald-400">{'"Go"'}</span>
                    <span className="text-[var(--muted)]">,</span>{" "}
                    <span className="text-emerald-400">{'"Rust"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-yellow-400">{"]"}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-indigo-300">status</span>
                    <span className="text-[var(--muted)]">:</span>{" "}
                    <span className="text-emerald-400">{'"building"'}</span>
                    <span className="text-[var(--muted)]">,</span>
                    {"\n"}
                    <span className="text-yellow-400">{"}"}</span>
                    <span className="text-[var(--muted)]">;</span>
                  </code>
                </pre>
                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs text-[var(--muted)]">
                    ready to deploy
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <a href="#projects" className="text-[var(--muted)] transition hover:text-[var(--accent)]">
            <ArrowDown size={20} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
