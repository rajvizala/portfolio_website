import { experiences } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <section id="experience" className="wrap section" aria-labelledby="experience-title">
      <div className="background-grid">
        <h2 id="experience-title">Experience</h2>
        <div className="career-list">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company + experience.dateRange}
              experience={experience}
              initiallyOpen={index === experiences.findIndex(item => item.story)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
