"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Phone } from "lucide-react";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="border-t border-[var(--border)] pt-16">
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="label mb-8 block text-[var(--fg-2)]"
          >
            Contact
          </motion.span>

          {/* Display heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <h2 className="text-display text-[var(--fg)]">
              {"LET'S"}
            </h2>
            <h2 className="text-display">
              <span className="text-[var(--orange)]">WORK</span>
            </h2>
            <h2 className="text-display">
              <span className="text-[var(--fg)]">TOGETHER</span>
              <span className="text-[var(--fg-2)]">.</span>
            </h2>
          </motion.div>

          {/* Email row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-12 border-t border-b border-[var(--border)] py-7"
          >
            <a
              href={`mailto:${personal.email}`}
              className="group flex items-center justify-between text-lg font-bold text-[var(--fg)] transition-colors hover:text-[var(--orange)] sm:text-2xl lg:text-3xl"
            >
              {personal.email}
              <span className="transition-transform group-hover:translate-x-2">
                →
              </span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-8"
          >
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 label text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
            >
              <Github size={14} />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 label text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
            >
              <Linkedin size={14} />
              LinkedIn
            </a>
            <a
              href={`tel:${personal.phone}`}
              className="group flex items-center gap-2 label text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
            >
              <Phone size={14} />
              {personal.phone}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
