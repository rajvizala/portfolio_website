"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  const productionProjects = projects.filter((p) => p.status === "production");
  const devProjects = projects.filter((p) => p.status === "in-development");

  return (
    <section id="projects" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Work</span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
            Projects
          </h2>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Production systems, intelligent applications, and infrastructure
            built end-to-end.
          </p>
        </motion.div>

        {/* Production projects */}
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[var(--fg-2)]"
          >
            <span className="h-px flex-shrink-0 w-6 bg-[var(--accent-3)]/60" />
            <span>Shipped to Production</span>
          </motion.h3>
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

        {/* In-development projects */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-[var(--fg-2)]"
          >
            <span className="h-px flex-shrink-0 w-6 bg-amber-500/60" />
            <span>Currently Building</span>
          </motion.h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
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
    </section>
  );
}
