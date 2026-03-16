import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--gray-800)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-[var(--gray-600)]">
          {new Date().getFullYear()} / {personal.name}
        </p>
        <div className="flex gap-6">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--gray-600)] transition-colors hover:text-[var(--green)]"
          >
            GITHUB
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--gray-600)] transition-colors hover:text-[var(--green)]"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="font-mono text-xs text-[var(--gray-600)] transition-colors hover:text-[var(--green)]"
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}
