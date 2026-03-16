"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { personal } from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/#expertise", label: "Expertise" },
    { href: "/#projects", label: "Projects" },
    { href: "/#experience", label: "Experience" },
    { href: "/#proof-of-work", label: "Proof" },
    { href: "/#skills", label: "Skills" },
    { href: "/projects", label: "All Projects" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(4,4,4,0.94)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--accent)] bg-[var(--background-elevated)] font-mono text-sm font-semibold tracking-[0.2em] text-[var(--accent)]">
            RZ
          </span>
          <span className="min-w-0">
            <span className="block truncate font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--muted)] sm:text-[11px]">
              Build dossier
            </span>
            <span className="block truncate text-sm font-semibold tracking-[0.02em] text-[var(--foreground)] sm:text-base">
              {personal.name}
            </span>
            <span className="block truncate text-xs text-[var(--muted)]">
              AI engineer / backend / full-stack
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 border border-[var(--border)] bg-[var(--background-elevated)] px-2 py-2 lg:flex">
          {navLinks.map((link) => {
            const isActive = link.href === "/projects" && pathname === "/projects";

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.22em] transition xl:px-4 ${
                  isActive
                    ? "bg-[var(--accent)] text-black"
                    : "text-[var(--muted)] hover:bg-[rgba(255,122,0,0.08)] hover:text-[var(--foreground)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={`mailto:${personal.email}`}
          className="hidden items-center gap-2 border border-[var(--accent)] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-black lg:inline-flex"
        >
          <Mail size={16} />
          Contact
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          className="border border-[var(--border)] bg-[var(--background-elevated)] p-2.5 text-[var(--foreground)] lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="absolute inset-x-4 top-[calc(100%-2px)] border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-5 shadow-[0_28px_60px_-28px_rgb(var(--shadow-color)/0.7)] backdrop-blur lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border border-transparent px-3 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--foreground)] transition hover:border-[var(--border)] hover:bg-[var(--background-elevated)] hover:text-[var(--accent)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${personal.email}`}
              className="mt-2 inline-flex items-center justify-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-black"
            >
              <Mail size={16} />
              Contact me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
