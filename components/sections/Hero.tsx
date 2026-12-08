import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personal } from "@/lib/data";
import Sculpture from "@/components/ui/Sculpture";

export default function Hero() {
  return <section className="wrap hero" aria-labelledby="name">
    <div className="intro">
      <p className="location"><MapPin size={15} aria-hidden="true"/> New York, NY</p>
      <h1 id="name">Rajvi Zala<span>.</span></h1>
      <p className="role">AI Engineer &amp; Full-Stack Developer</p>
      <p className="intro-copy">I build search systems and models that generate human motion. I also work on making AI faster and less expensive to run.</p>
      <div className="actions">
        <a className="pill primary" href="#projects">View work <ArrowDown size={18}/></a>
        <a className="pill" href="/resume.pdf" target="_blank" rel="noopener">Résumé <ArrowUpRight size={18}/></a>
      </div>
      <div className="social">
        <a href={personal.github} aria-label="GitHub"><Github/></a>
        <a href={personal.linkedin} aria-label="LinkedIn"><Linkedin/></a>
        <a href={`mailto:${personal.email}`} aria-label="Email Rajvi"><Mail/></a>
      </div>
    </div>
    <Sculpture />
  </section>;
}
