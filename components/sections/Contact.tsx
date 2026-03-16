"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, ArrowRight } from "lucide-react";
import { personal } from "@/lib/data";

const links = [
  {
    label: "Email",
    href: `mailto:${personal.email}`,
    value: personal.email,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    href: personal.linkedin,
    value: "linkedin.com/in/rajvizala7107",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: personal.github,
    value: "github.com/rajvizala",
    icon: Github,
    external: true,
  },
  {
    label: "Phone",
    href: `tel:${personal.phone}`,
    value: personal.phone,
    icon: Phone,
    external: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/[0.07] via-transparent to-[var(--accent-2)]/[0.07] p-10 sm:p-14 lg:p-16"
        >
          {/* Background blobs */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[var(--accent-2)]/10 blur-3xl" />

          <div className="relative">
            {/* Label */}
            <span className="section-label mb-4">Contact</span>

            {/* Heading */}
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
              {"Let's"} Build Something{" "}
              <span className="text-gradient">Remarkable</span>
            </h2>

            {/* Sub */}
            <p className="mb-10 max-w-xl text-base text-[var(--fg-2)] sm:text-lg">
              {"I'm"} open to full-time opportunities, research collaborations,
              and interesting projects. Always happy to connect.
            </p>

            {/* Primary CTA */}
            <a
              href={`mailto:${personal.email}`}
              className="group mb-12 inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/20 transition-all duration-200 hover:opacity-90 hover:shadow-xl hover:shadow-[var(--accent)]/30"
            >
              Send me a message
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* Links grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {links.map(({ label, href, value, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-start gap-3 rounded-xl border border-[var(--border)] bg-white/[0.04] p-4 transition-all duration-200 hover:border-[var(--accent)]/25 hover:bg-white/[0.07]"
                >
                  <Icon
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--accent)] transition-colors"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-2)]">
                      {label}
                    </div>
                    <div className="mt-0.5 truncate text-sm text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
