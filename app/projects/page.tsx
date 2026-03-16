"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsPage() {
  const production = projects.filter((p) => p.status === "production");
  const inDev = projects.filter((p) => p.status === "in-development");

  return (
    <div className="min-h-screen px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-14 inline-flex items-center gap-2 label text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft size={14} />
          Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-14 border-b border-[var(--border)] pb-6"
        >
          <span className="label mb-2 block text-[var(--fg-2)]">Work</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--fg)] sm:text-5xl">
            All Projects
          </h1>
        </motion.div>

        {/* Production */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-5 bg-[var(--orange)]/60" />
            <span className="label text-[var(--fg-2)]">Shipped to Production</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {production.map((p, i) => (
              <ProjectCard key={p.id} project={p} featured index={i} />
            ))}
          </div>
        </div>

        {/* In Development */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-5 bg-[var(--fg-2)]/40" />
            <span className="label text-[var(--fg-2)]">Currently Building</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {inDev.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i + production.length}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
