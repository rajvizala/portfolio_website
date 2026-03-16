"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2, GitPullRequest } from "lucide-react";
import { personal } from "@/lib/data";
import type { GitHubPullRequest } from "@/lib/github";

type Tab = "merged" | "open" | "closed";

const tabs: { id: Tab; label: string }[] = [
  { id: "merged", label: "Merged" },
  { id: "open", label: "Open" },
  { id: "closed", label: "Closed" },
];

export default function ProofOfWork() {
  const [tab, setTab] = useState<Tab>("merged");
  const [prs, setPrs] = useState<Record<Tab, GitHubPullRequest[]> | null>(null);
  const [loading, setLoading] = useState(true);

  const username = personal.github.split("/").pop() ?? "rajvizala";

  useEffect(() => {
    fetch(`/api/github/prs?username=${username}`)
      .then((r) => r.json())
      .then((d) => {
        setPrs(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username]);

  const list = prs ? prs[tab] : [];

  return (
    <section className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14 border-b border-[var(--border)] pb-6"
        >
          <span className="label mb-2 block text-[var(--fg-2)]">Open Source</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-5xl">
            Proof of Work
          </h2>
        </motion.div>

        {/* Tab bar */}
        <div className="mb-6 flex border-b border-[var(--border)]">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-5 py-3 label transition-colors ${
                tab === t.id
                  ? "border-b-2 border-[var(--orange)] text-[var(--orange)]"
                  : "text-[var(--fg-2)] hover:text-[var(--fg)]"
              }`}
            >
              {t.label}
              {prs && (
                <span className="ml-2 mono text-[0.65rem]">
                  ({prs[t.id].length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* PR list */}
        <div className="min-h-[180px]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={24} className="animate-spin text-[var(--orange)]" />
            </div>
          ) : list.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <GitPullRequest size={28} className="text-[var(--fg-2)]/40" />
              <p className="label text-[var(--fg-2)]">
                No pull requests in this category
              </p>
            </div>
          ) : (
            <ul>
              {list.slice(0, 10).map((pr) => (
                <li key={pr.id} className="border-b border-[var(--border)]">
                  <a
                    href={pr.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-[var(--orange)]"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm text-[var(--fg)] transition-colors group-hover:text-[var(--orange)]">
                        {pr.title}
                      </span>
                      {pr.repo && (
                        <span className="mono mt-1 block text-[0.68rem] text-[var(--fg-2)]">
                          {pr.repo}
                        </span>
                      )}
                    </div>
                    <ExternalLink
                      size={14}
                      className="mt-0.5 shrink-0 text-[var(--fg-2)] transition-colors group-hover:text-[var(--orange)]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
