import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_80px_-40px_rgb(var(--shadow-color)/0.55)] backdrop-blur sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-lg font-semibold text-[var(--foreground)]">{personal.name}</p>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)] sm:text-base">
              AI engineer and full-stack builder focused on production ML, modern web experiences,
              and backend systems that stay dependable as they scale.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
              <span className="rounded-full border border-[var(--border)] px-3 py-1.5">
                {personal.location}
              </span>
              <span className="rounded-full border border-[var(--border)] px-3 py-1.5">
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
                className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="rounded-full border border-[var(--border)] bg-[var(--background-elevated)] p-3 text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                <Mail size={18} />
              </a>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)] sm:justify-end">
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
