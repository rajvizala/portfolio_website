import { ArrowUpRight } from "lucide-react";
import { education } from "@/lib/data";
import Skills from "./Skills";

export default function Education() {
  return (
    <section id="about" className="wrap section" aria-labelledby="about-title">
      <div className="background-grid">
        <div className="about-intro">
          <h2 id="about-title">About me</h2>
          <p>
            I’m Rajvi, a Solutions Architect at Amazon Web Services. I work on the software
            around AI models, from finding the right document for a question
            to making each answer faster and less expensive.
          </p>
          <a className="background-link" href="/resume-software.pdf" target="_blank" rel="noopener">
            Software engineering résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div>
          <div id="education" className="study-list">
            <h3>Education</h3>
            {education.map(({ institution, date, degree, notes }) => (
              <article key={institution}>
                <h4>{institution}</h4>
                <span>{date}</span>
                <p>{degree.replace("Masters in", "Master’s in")}</p>
                <p>{notes.split(" | Coursework")[0].replaceAll(" | ", " · ")}</p>
              </article>
            ))}
          </div>
          <Skills />
        </div>
      </div>
    </section>
  );
}
