import { Plus } from "lucide-react";
import type { experiences } from "@/lib/data";

type Experience = (typeof experiences)[number];

export default function ExperienceCard({
  experience,
  initiallyOpen,
}: {
  experience: Experience;
  initiallyOpen: boolean;
}) {
  const { company, role, dateRange, story } = experience;
  const label = <>
    <span className="career-role"><strong>{company}</strong><span>{role}</span></span>
    <span className="career-date">{dateRange}</span>
  </>;
  if (!story) return <article className="career-row career-brief">{label}</article>;
  return (
    <details className="career-row" open={initiallyOpen}>
      <summary>{label}<Plus className="background-toggle" size={19} aria-hidden="true" /></summary>
      <div className="career-story"><p>{story}</p></div>
    </details>
  );
}
