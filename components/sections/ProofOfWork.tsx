"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2 } from "lucide-react";
import { personal } from "@/lib/data";
import type { GitHubPullRequest } from "@/lib/github";

type Tab = "merged" | "open" | "closed";

export default function ProofOfWork() {
  const [tab, setTab] = useState<Tab>("merged");
  const [prs, setPrs] = useState<{
    merged: GitHubPullRequest[];
    open: GitHubPullRequest[];
    closed: GitHubPullRequest[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const username = personal.github.split("/").pop() || "rajvizala";

  useEffect(() => {
    fetch(`/api/github/prs?username=${username}`)
      .then((r) => r.json())
      .then((data) => {
        setPrs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "merged", label: "Merged" },
    { id: "open", label: "Open" },
    { id: "closed", label: "Closed" },
  ];

  const list = prs ? prs[tab] : [];

  return (
    <section id="proof-of-work" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              Proof of work
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl md:text-4xl">
              Live GitHub contribution data to complement the portfolio narrative.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              This section pulls in GitHub pull request activity so the website reflects not only
              selected portfolio work, but also ongoing contribution patterns.
            </p>
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Data source
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              GitHub API-backed pull request history grouped by merged, open, and closed states.
            </p>
          </div>
        </motion.div>

        <div className="overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_90px_-42px_rgb(var(--shadow-color)/0.6)] backdrop-blur">
          <div className="flex flex-wrap gap-2 border-b border-[var(--border)] p-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-3 text-sm font-semibold transition sm:px-6 ${
                  tab === t.id
                    ? "bg-[linear-gradient(135deg,var(--accent),var(--accent-muted))] text-white"
                    : "text-[var(--muted)] hover:bg-[var(--background-elevated)] hover:text-[var(--foreground)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="min-h-[220px] p-4 sm:p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 size={32} className="animate-spin text-[var(--accent)]" />
              </div>
            ) : list.length === 0 ? (
              <p className="py-12 text-center text-[var(--muted)]">
                No pull requests in this category.
              </p>
            ) : (
              <ul className="space-y-3">
                {list.slice(0, 10).map((pr) => (
                  <li key={pr.id}>
                    <a
                      href={pr.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background-elevated)]/78 p-4 text-sm transition hover:border-[var(--ring)]"
                    >
                      <div>
                        <span className="text-[var(--foreground)] group-hover:text-[var(--accent)]">
                          {pr.title}
                        </span>
                        {pr.repo && (
                          <span className="mt-2 block text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                            {pr.repo}
                          </span>
                        )}
                      </div>
                      <ExternalLink
                        size={16}
                        className="mt-1 shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
