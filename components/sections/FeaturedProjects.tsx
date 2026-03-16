"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Selected work
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl">
              A mix of shipped systems and ambitious next builds that raise the ceiling of the portfolio.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              The strongest portfolio does not just show what has already been built. It also shows the
              direction of taste, engineering ambition, and product depth. These projects do both.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-[28px] border border-[var(--border)] bg-[linear-gradient(135deg,rgba(109,94,252,0.12),rgba(56,189,248,0.12))] p-6 backdrop-blur"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Portfolio direction
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Focused on AI infrastructure, full-stack product engineering, and backend systems with
              clear business impact.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} featured index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center lg:justify-start"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] shadow-[0_20px_50px_-30px_rgb(var(--shadow-color)/0.55)] backdrop-blur transition hover:border-[var(--accent)]/30 hover:text-[var(--accent)]"
          >
            View the full project collection
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
