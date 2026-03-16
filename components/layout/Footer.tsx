import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-5 py-7 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <p className="label text-[var(--fg-2)]">
          &copy; {new Date().getFullYear()} {personal.name}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
          >
            <Github size={16} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
