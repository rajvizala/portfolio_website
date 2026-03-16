"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2, GitPullRequest } from "lucide-react";
import { personal } from "@/lib/data";
import type { GitHubPullRequest } from "@/lib/github";

type Tab = "merged" | "open" | "closed";

const tabConfig: { id: Tab; label: string; accent: string }[] = [
  { id: "merged", label: "Merged", accent: "text-[var(--accent-3)]" },
  { id: "open", label: "Open", accent: "text-[var(--accent)]" },
  { id: "closed", label: "Closed", accent: "text-[var(--fg-2)]" },
];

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

  const list = prs ? prs[tab] : [];

  return (
    <section className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16"
        >
          <span className="section-label">Open Source</span>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
            Proof of Work
          </h2>
          <p className="max-w-2xl text-base text-[var(--fg-2)] sm:text-lg">
            Open source contributions and merged pull requests.
          </p>
        </motion.div>

        <div className="rounded-2xl border border-[var(--border)] bg-white/[0.025] overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-[var(--border)]">
            {tabConfig.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 px-4 py-3.5 text-sm font-medium transition-all duration-150 ${
                  tab === t.id
                    ? `border-b-2 border-[var(--accent)] ${t.accent}`
                    : "text-[var(--fg-2)] hover:text-[var(--fg)]"
                }`}
              >
                {t.label}
                {prs && (
                  <span className="ml-2 rounded-full bg-white/[0.07] px-2 py-0.5 text-xs">
                    {prs[t.id].length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="min-h-[200px] p-5 sm:p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2
                  size={28}
                  className="animate-spin text-[var(--accent)]"
                />
              </div>
            ) : list.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <GitPullRequest size={32} className="text-[var(--fg-2)]/40" />
                <p className="text-sm text-[var(--fg-2)]">
                  No pull requests in this category.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {list.slice(0, 10).map((pr) => (
                  <li key={pr.id}>
                    <a
                      href={pr.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 rounded-xl border border-transparent p-3 transition-all duration-150 hover:border-[var(--border)] hover:bg-white/[0.03]"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {pr.title}
                        </span>
                        {pr.repo && (
                          <span className="mt-1 block text-xs text-[var(--fg-2)]">
                            {pr.repo}
                          </span>
                        )}
                      </div>
                      <ExternalLink
                        size={14}
                        className="mt-0.5 shrink-0 text-[var(--fg-2)] transition-colors group-hover:text-[var(--accent)]"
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
