"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "@/lib/data";

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="text-base font-black tracking-tight text-[var(--fg)] transition-colors group-hover:text-[var(--orange)]">
            {personal.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          <span className="hidden text-xs text-[var(--fg-2)] group-hover:text-[var(--fg)] transition-colors sm:block label">
            {personal.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${personal.email}`}
            className="label text-[var(--orange)] transition-opacity hover:opacity-70"
          >
            Hire Me →
          </a>
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          className="rounded p-1 text-[var(--fg-2)] transition-colors hover:text-[var(--fg)] md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <ul className="px-5 pb-6 pt-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center justify-between border-b border-[var(--border)] py-4 label text-[var(--fg-2)] hover:text-[var(--orange)] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                    <span className="text-[var(--fg-3)]">→</span>
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
                className="pt-5"
              >
                <a
                  href={`mailto:${personal.email}`}
                  className="label text-[var(--orange)]"
                  onClick={() => setOpen(false)}
                >
                  Hire Me →
                </a>
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
