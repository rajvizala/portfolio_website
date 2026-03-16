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
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              [05]
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[-0.04em] text-[var(--foreground)]">
              Proof
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Live GitHub pull request activity, not just a static portfolio claim.
            </p>
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 border border-[var(--border)] bg-[rgba(255,122,0,0.04)] p-6"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
              Data source
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              GitHub API-backed pull request history grouped by merged, open, and closed states.
              Presented like an active console instead of another polite card.
            </p>
          </motion.div>

          <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[var(--accent)]" />
                <span className="h-2.5 w-2.5 border border-[var(--border)]" />
                <span className="h-2.5 w-2.5 border border-[var(--border)]" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--muted)]">
                github://pull-requests
              </span>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-[var(--border)] p-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`border px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] transition sm:px-6 ${
                  tab === t.id
                    ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                }`}
              >
                {t.label}
              </button>
            ))}
            </div>
            <div className="min-h-[220px] p-4 font-mono sm:p-6">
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
                        className="group grid gap-3 border border-[var(--border)] p-4 text-sm transition hover:border-[var(--accent)] sm:grid-cols-[20px_minmax(0,1fr)_16px]"
                      >
                        <span className="text-[var(--accent)]">$</span>
                        <div>
                          <span className="font-sans text-[var(--foreground)] group-hover:text-[var(--accent)]">
                            {pr.title}
                          </span>
                          {pr.repo && (
                            <span className="mt-2 block text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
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
      </div>
    </section>
  );
}
