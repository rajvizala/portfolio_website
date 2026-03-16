"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2 } from "lucide-react";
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
    { id: "merged", label: "MERGED" },
    { id: "open", label: "OPEN" },
    { id: "closed", label: "CLOSED" },
  ];

  const list = prs ? prs[tab] : [];

  return (
    <section className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-[var(--green)]">
            OPEN SOURCE
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--white)] sm:text-4xl lg:text-5xl">
            Proof of work
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-[var(--gray-800)]"
        >
          <div className="flex border-b border-[var(--gray-800)]">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 px-4 py-4 font-mono text-xs tracking-wider transition-colors ${
                  tab === t.id
                    ? "bg-[var(--gray-950)] text-[var(--green)]"
                    : "text-[var(--gray-600)] hover:text-[var(--gray-400)]"
                }`}
              >
                {t.label}
                {prs && (
                  <span className="ml-2 text-[var(--gray-700)]">
                    ({prs[t.id].length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[200px] p-5 sm:p-6">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2
                  size={20}
                  className="animate-spin text-[var(--green)]"
                />
              </div>
            ) : list.length === 0 ? (
              <p className="py-16 text-center font-mono text-xs text-[var(--gray-600)]">
                No pull requests found.
              </p>
            ) : (
              <div className="space-y-1">
                {list.slice(0, 10).map((pr) => (
                  <a
                    key={pr.id}
                    href={pr.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 rounded px-3 py-2.5 transition-colors hover:bg-[var(--gray-950)]"
                  >
                    <div>
                      <span className="text-sm text-[var(--gray-400)] transition-colors group-hover:text-[var(--white)]">
                        {pr.title}
                      </span>
                      {pr.repo && (
                        <span className="mt-1 block font-mono text-[10px] text-[var(--gray-700)]">
                          {pr.repo}
                        </span>
                      )}
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 text-[var(--gray-800)] transition-colors group-hover:text-[var(--green)]"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
