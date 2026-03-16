"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2, GitPullRequest } from "lucide-react";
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

  const tabs: { id: Tab; label: string; color: string }[] = [
    { id: "merged", label: "Merged", color: "text-purple-400" },
    { id: "open", label: "Open", color: "text-emerald-400" },
    { id: "closed", label: "Closed", color: "text-red-400" },
  ];

  const list = prs ? prs[tab] : [];

  return (
    <section className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-indigo-500 to-transparent" />
            <span className="font-mono text-sm text-[var(--accent)]">
              {"// open source"}
            </span>
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Proof of Work
          </h2>
          <p className="max-w-2xl text-[var(--foreground-secondary)]">
            Open source contributions and merged pull requests on GitHub.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[var(--border)] to-transparent" />
          <div className="relative rounded-2xl bg-[var(--card)]">
            <div className="flex border-b border-[var(--border)]">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative flex-1 px-4 py-4 text-sm font-medium transition sm:px-6 ${
                    tab === t.id
                      ? "text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground-secondary)]"
                  }`}
                >
                  {t.label}
                  {prs && (
                    <span className="ml-2 text-xs text-[var(--muted)]">
                      ({prs[t.id].length})
                    </span>
                  )}
                  {tab === t.id && (
                    <motion.div
                      layoutId="prTab"
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[240px] p-5 sm:p-6">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2
                    size={28}
                    className="animate-spin text-[var(--accent)]"
                  />
                </div>
              ) : list.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <GitPullRequest
                    size={32}
                    className="mb-3 text-[var(--muted)]"
                  />
                  <p className="text-sm text-[var(--muted)]">
                    No pull requests in this category.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {list.slice(0, 10).map((pr) => (
                    <li key={pr.id}>
                      <a
                        href={pr.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 rounded-lg px-3 py-2.5 text-sm transition hover:bg-[var(--background)]"
                      >
                        <div>
                          <span className="text-[var(--foreground)] transition group-hover:text-[var(--accent)]">
                            {pr.title}
                          </span>
                          {pr.repo && (
                            <span className="mt-1 block font-mono text-xs text-[var(--muted)]">
                              {pr.repo}
                            </span>
                          )}
                        </div>
                        <ExternalLink
                          size={14}
                          className="mt-1 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
