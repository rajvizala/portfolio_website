"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 font-mono text-xs tracking-widest text-[var(--green)]">
            GET IN TOUCH
          </p>

          <h2 className="mb-4 font-display text-[clamp(2.5rem,6vw,7rem)] font-bold leading-[0.9] tracking-tighter text-[var(--white)]">
            {"LET'S BUILD"}
          </h2>
          <h2 className="mb-12 font-display text-[clamp(2.5rem,6vw,7rem)] font-bold leading-[0.9] tracking-tighter text-[var(--white)]">
            SOMETHING
            <span className="text-[var(--green)]"> GREAT.</span>
          </h2>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={`mailto:${personal.email}`}
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-[var(--green)] px-8 py-4 font-mono text-sm tracking-wider text-[var(--green)] transition-all hover:bg-[var(--green)] hover:text-black"
            >
              SEND EMAIL
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <div className="flex gap-6">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs tracking-wider text-[var(--gray-500)] transition-colors hover:text-[var(--green)]"
              >
                LINKEDIN
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs tracking-wider text-[var(--gray-500)] transition-colors hover:text-[var(--green)]"
              >
                GITHUB
              </a>
            </div>
          </div>

          <p className="mt-12 font-mono text-sm text-[var(--gray-700)]">
            {personal.email}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
