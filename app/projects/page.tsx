"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsPage() {
  const productionProjects = projects.filter((p) => p.status === "production");
  const devProjects = projects.filter((p) => p.status === "in-development");

  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Work</span>
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-[var(--fg)] sm:text-5xl">
            All Projects
          </h1>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Production systems, intelligent applications, and infrastructure
            engineered end-to-end.
          </p>
        </motion.div>

        <div className="mb-12">
          <h2 className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[var(--fg-2)]">
            <span className="h-px w-6 bg-[var(--accent-3)]/60" />
            Shipped to Production
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {productionProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                index={i}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[var(--fg-2)]">
            <span className="h-px w-6 bg-amber-500/60" />
            Currently Building
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {devProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i + productionProjects.length}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
