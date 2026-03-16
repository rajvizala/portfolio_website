"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsPage() {
  const shippedProjects = projects.filter((project) => project.status === "Built");
  const roadmapProjects = projects.filter((project) => project.status === "Planned");

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={18} />
        Back to home
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Project collection
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
            Shipped builds plus a roadmap of high-upside AI and full-stack products.
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            This page intentionally balances proof of execution with ambitious next projects. It shows
            both what I have already delivered and the level of systems and experiences I am ready to
            build next.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 backdrop-blur">
            <p className="text-3xl font-bold text-[var(--foreground)]">{shippedProjects.length}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Shipped portfolio projects</p>
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 backdrop-blur">
            <p className="text-3xl font-bold text-[var(--foreground)]">{roadmapProjects.length}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Roadmap concepts to build next</p>
          </div>
        </div>
      </motion.div>

      <section className="mb-16">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Built and shipped
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Real projects that demonstrate implementation depth, iteration, and end-to-end ownership.
          </p>
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          {shippedProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Planned flagship builds
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Product-quality concepts chosen to strengthen the portfolio around AI infrastructure,
            backend architecture, and polished Next.js experiences. These are intentionally forward-looking.
          </p>
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          {roadmapProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + shippedProjects.length} />
          ))}
        </div>
      </section>
    </div>
  );
}
