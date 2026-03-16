"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, categoryLabels } from "@/lib/data";

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-xs tracking-widest text-[var(--green)]">
              SELECTED WORK
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--white)] sm:text-4xl lg:text-5xl">
              Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group hidden items-center gap-2 font-mono text-xs tracking-wider text-[var(--gray-500)] transition-colors hover:text-[var(--green)] sm:flex"
          >
            VIEW ALL
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="border-t border-[var(--gray-800)]">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative border-b border-[var(--gray-800)]"
            >
              <div className="absolute inset-0 -z-10 bg-[var(--green)] opacity-0 transition-opacity duration-300 group-hover:opacity-[0.03]" />

              <div className="flex flex-col gap-4 py-8 sm:py-10 lg:flex-row lg:items-start lg:gap-8">
                <div className="flex items-baseline gap-4 lg:w-16 lg:shrink-0">
                  <span className="font-mono text-xs text-[var(--gray-600)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-bold text-[var(--white)] transition-colors group-hover:text-[var(--green)] sm:text-2xl lg:text-3xl">
                      {project.title}
                    </h3>
                    <span className="rounded-full border border-[var(--gray-800)] px-3 py-0.5 font-mono text-[10px] tracking-wider text-[var(--gray-500)]">
                      {categoryLabels[project.category]}
                    </span>
                    {project.status === "planned" && (
                      <span className="rounded-full border border-[var(--green)]/30 px-3 py-0.5 font-mono text-[10px] tracking-wider text-[var(--green)]">
                        COMING SOON
                      </span>
                    )}
                  </div>

                  <p className="mb-4 font-mono text-sm text-[var(--gray-400)] sm:text-base">
                    {project.subtitle}
                  </p>

                  <p className="mb-5 max-w-2xl text-sm leading-relaxed text-[var(--gray-500)] sm:text-base">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--gray-800)] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[var(--gray-600)] transition-colors group-hover:border-[var(--gray-700)] group-hover:text-[var(--gray-400)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-start lg:pt-1">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--gray-600)] transition-colors group-hover:text-[var(--green)]"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  ) : (
                    <ArrowUpRight
                      size={20}
                      className="text-[var(--gray-800)] transition-colors group-hover:text-[var(--gray-600)]"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center sm:hidden"
        >
          <Link
            href="/projects"
            className="group flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--gray-500)] transition-colors hover:text-[var(--green)]"
          >
            VIEW ALL PROJECTS
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
