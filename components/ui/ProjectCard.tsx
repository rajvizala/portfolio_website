import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/work";

export default function ProjectCard({project, index}: {project: Project; index: number}) {
  return <Link className="project" href={`/projects/${project.id}`}>
    <div className="cover">
      <Image src={`/${project.image}.webp`} alt="" width={1200} height={800} unoptimized loading={index < 2 ? "eager" : "lazy"}/>
    </div>
    <div className="caption">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <span className="round"><ArrowUpRight size={21}/></span>
    </div>
  </Link>;
}
