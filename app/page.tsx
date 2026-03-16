import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import ProofOfWork from "@/components/sections/ProofOfWork";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import ScrollToTop from "@/components/ui/ScrollToTop";

function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <FeaturedProjects />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <ProofOfWork />
      <SectionDivider />
      <Contact />
      <ScrollToTop />
    </>
  );
}
