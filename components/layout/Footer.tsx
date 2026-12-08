import { ArrowUp, ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return <footer id="contact" className="wrap section contact">
    <p className="eyebrow">Contact</p>
    <h2>Let’s talk<span>.</span></h2>
    <a className="email" href={`mailto:${personal.email}`}>{personal.email} <ArrowUpRight/></a>
    <div className="foot-links">
      <a href={personal.github}>GitHub <ArrowUpRight/></a>
      <a href={personal.linkedin}>LinkedIn <ArrowUpRight/></a>
      <a href="/resume.pdf">Résumé <ArrowUpRight/></a>
      <a href={`tel:+1${personal.phone.replace(/\D/g, "")}`}>Call <ArrowUpRight/></a>
    </div>
    <div className="end"><small>© {new Date().getFullYear()} Rajvi Zala</small><a href="#top">Back to top <ArrowUp size={16}/></a></div>
  </footer>;
}
