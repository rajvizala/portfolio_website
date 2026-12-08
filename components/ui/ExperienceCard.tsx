import { Plus } from "lucide-react";
import type { experiences } from "@/lib/data";

type Experience = (typeof experiences)[number];

const stories: Record<Experience["role"], string> = {
  "AI Engineering Intern":
    "I built a distributed cache that reused answers across thousands of concurrent queries, cutting inference costs by 55–60%. I also built a Neo4j recommendation service and tracked latency and token usage with Langfuse and Grafana.",
  "Research Assistant":
    "At the Human Behavior Modelling Lab, I trained models to animate 3D characters for children’s learning applications. I used a VQ-VAE to represent motion as tokens, then fine-tuned a model to predict how a character would move next.",
  "Jr. Software Engineer":
    "I cut cloud costs by 40% by changing how backend services used memory. I also built a system that connected Jira and ServiceNow so teams could automate tasks across both tools.",
  "Jr. Software Engineer (Intern)":
    "I combined PostgreSQL search with metadata filters, improving query accuracy by 60% and reducing lookup costs by 30%. Changes to Elasticsearch indexing cut retrieval latency by 20%.",
};

export default function ExperienceCard({
  experience,
  initiallyOpen,
}: {
  experience: Experience;
  initiallyOpen: boolean;
}) {
  const { company, role, dateRange, location } = experience;
  return (
    <details className="career-row" open={initiallyOpen}>
      <summary>
        <span className="career-role">
          <strong>{company.includes("University at Buffalo") ? "University at Buffalo" : company}</strong>
          <span>{role}</span>
        </span>
        <span className="career-date">{dateRange}</span>
        <Plus className="background-toggle" size={19} aria-hidden="true" />
      </summary>
      <div className="career-story">
        <p>{stories[role]}</p>
        <p className="career-location">{location}</p>
      </div>
    </details>
  );
}
