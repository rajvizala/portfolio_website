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
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] text-base font-bold text-white shadow-[0_20px_40px_-22px_rgb(var(--shadow-color)/0.7)]">
            RZ
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-[var(--foreground)] sm:text-base">
              {personal.name}
            </span>
            <span className="block truncate text-xs text-[var(--muted)]">
              AI Engineer and Full-Stack Builder
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/80 p-1.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = link.href === "/projects" && pathname === "/projects";

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={`mailto:${personal.email}`}
          className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background-elevated)]/92 px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]/30 hover:text-[var(--accent)] lg:inline-flex"
        >
          <Mail size={16} />
          Let&apos;s build
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded-2xl border border-[var(--border)] bg-[var(--background-elevated)]/88 p-2.5 text-[var(--foreground)] lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="absolute inset-x-4 top-[calc(100%-2px)] rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-5 shadow-[0_28px_60px_-28px_rgb(var(--shadow-color)/0.7)] backdrop-blur lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-3 py-3 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--background-elevated)] hover:text-[var(--accent)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${personal.email}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] px-4 py-3 text-sm font-semibold text-white"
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
