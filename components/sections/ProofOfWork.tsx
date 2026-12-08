"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import { personal } from "@/lib/data";
import type { GitHubPullRequest } from "@/lib/github";

const filters = ["merged", "open", "closed"] as const;
type Filter = (typeof filters)[number];
type Activity = Record<Filter, GitHubPullRequest[]>;
const icons = { merged: GitMerge, open: GitPullRequest, closed: GitPullRequestClosed };
const username = personal.github.split("/").pop();
const allRequests = `https://github.com/search?q=is%3Apr+is%3Apublic+author%3A${username}&type=pullrequests`;

export default function ProofOfWork() {
  const [filter, setFilter] = useState<Filter>("merged");
  const [activity, setActivity] = useState<Activity | null>();
  const Icon = icons[filter];

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    let active = true;
    fetch(`/api/github/prs?username=${username}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub activity unavailable");
        return response.json();
      })
      .then((data: Activity) => {
        if (!active) return;
        const first = filters.find((key) => data[key]?.length);
        if (first && filters.every((key) => Array.isArray(data[key]))) {
          setFilter(first);
          setActivity(data);
        } else {
          setActivity(null);
        }
      })
      .catch(() => { if (active) setActivity(null); })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return (
    <section id="open-source" className="wrap section" aria-labelledby="source-title">
      <div className="background-grid">
        <div className="source-intro">
          <h2 id="source-title">Open source</h2>
          <a className="background-link" href={allRequests}>
            All pull requests on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        {activity ? (
          <div className="source-feed">
            <div className="source-filters" role="group" aria-label="Filter recent pull requests">
              {filters.map((key) => (
                <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
                  {key}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {activity[filter].length ? (
                <ul>
                  {activity[filter].slice(0, 4).map((pr) => (
                    <li key={pr.id}>
                      <a href={pr.html_url}>
                        <Icon size={18} aria-hidden="true" />
                        <span>{pr.title}<small>{pr.repo}</small></span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : <p>No {filter} pull requests in recent activity.</p>}
            </div>
          </div>
        ) : (
          <p className="source-fallback" aria-busy={activity === undefined}>
            Explore my code and project notes at <a href={personal.github}>@{username}</a> on GitHub.
          </p>
        )}
      </div>
    </section>
  );
}
