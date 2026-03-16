"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personal } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/#work", label: "Work" },
    { href: "/#experience", label: "Experience" },
    { href: "/#skills", label: "Skills" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-sm font-bold tracking-tight text-[var(--white)] transition-colors hover:text-[var(--green)]"
        >
          RZ
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative font-mono text-xs tracking-wider text-[var(--gray-500)] transition-colors hover:text-[var(--white)]"
            >
              {link.label.toUpperCase()}
            </Link>
          ))}
          <a
            href={`mailto:${personal.email}`}
            className="rounded-full border border-[var(--green)] px-4 py-1.5 font-mono text-xs tracking-wider text-[var(--green)] transition-all hover:bg-[var(--green)] hover:text-black"
          >
            CONTACT
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="text-[var(--white)] md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[var(--gray-800)] bg-black px-4 pb-6 pt-2 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-sm tracking-wider text-[var(--gray-400)] transition-colors hover:text-[var(--green)]"
                  onClick={() => setOpen(false)}
                >
                  {link.label.toUpperCase()}
                </Link>
              ))}
              <a
                href={`mailto:${personal.email}`}
                className="inline-block w-fit rounded-full border border-[var(--green)] px-4 py-1.5 font-mono text-xs tracking-wider text-[var(--green)]"
                onClick={() => setOpen(false)}
              >
                CONTACT
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
