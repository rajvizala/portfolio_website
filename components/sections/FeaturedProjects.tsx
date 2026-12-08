import { ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";
import { work } from "@/lib/work";
import ProjectCard from "@/components/ui/ProjectCard";

export default function FeaturedProjects({archive = false}: {archive?: boolean}) {
  return <section className="wrap section projects" id="projects">
    <div className="section-head">
      {archive ? <h1>Projects</h1> : <h2>Selected work</h2>}
      <a className="text-link" href={personal.github + "?tab=repositories"}>More on GitHub <ArrowUpRight size={17}/></a>
    </div>
    <div className="project-grid">
      {work.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}
    </div>
  </section>;
}
