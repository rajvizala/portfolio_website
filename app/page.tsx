import Hero from "@/components/sections/Hero";
import FocusAreas from "@/components/sections/FocusAreas";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import ProofOfWork from "@/components/sections/ProofOfWork";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <FocusAreas />
      <FeaturedProjects />
      <Experience />
      <ProofOfWork />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
