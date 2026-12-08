import { Plus } from "lucide-react";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <details id="skills" className="background-skills">
      <summary>
        <span>Technical skills</span>
        <Plus className="background-toggle" size={19} aria-hidden="true" />
      </summary>
      <dl>
        {skillCategories.map(({ name, skills }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
