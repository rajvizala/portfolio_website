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
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [02]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Selected work
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Shipped builds and the future-facing concepts worth building next.
            </p>
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="mb-10 border border-[var(--border)] bg-[rgba(255,122,0,0.04)] p-6"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              Direction
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              The goal here is not to dump cards into a grid. It is to show a point of view: AI
              systems with production rigor, backend engineering with depth, and interfaces that
              look considered instead of copied.
            </p>
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] xl:grid-rows-2">
            {featured.map((project, i) => (
              <div key={project.id} className={i === 0 ? "xl:row-span-2" : ""}>
                <ProjectCard project={project} featured={i === 0} index={i} />
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 flex justify-start"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 border border-[var(--accent)] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-black"
            >
              Open full project archive
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
