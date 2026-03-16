import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[rgba(4,4,4,0.88)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border border-[var(--border)] bg-[var(--surface-strong)] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
              End of dossier
            </p>
            <p className="mt-3 text-xl font-semibold uppercase tracking-[-0.03em] text-[var(--foreground)]">
              {personal.name}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base">
              AI engineer and full-stack builder focused on production ML, modern web experiences, and
              backend systems that stay dependable as they scale.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
              <span className="border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em]">
                {personal.location}
              </span>
              <span className="border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em]">
                {personal.availability}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6 sm:items-end">
            <div className="flex items-center gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail size={18} />
              </a>
            </div>

            <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] sm:justify-end">
              <Link href="/#projects" className="transition hover:text-[var(--accent)]">
                Projects
              </Link>
              <Link href="/#experience" className="transition hover:text-[var(--accent)]">
                Experience
              </Link>
              <Link href="/projects" className="transition hover:text-[var(--accent)]">
                Roadmap
              </Link>
            </div>

            <p className="text-sm text-[var(--muted)]">
              (c) {new Date().getFullYear()} {personal.name}. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
