import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import ProofOfWork from "@/components/sections/ProofOfWork";
import Contact from "@/components/sections/Contact";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Marquee from "@/components/ui/Marquee";
import { marqueeItems } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-[var(--gray-800)] py-5">
        <Marquee items={marqueeItems} speed={45} />
        <div className="mt-3">
          <Marquee items={[...marqueeItems].reverse()} speed={50} reverse />
        </div>
      </div>
      <FeaturedProjects />
      <Experience />
      <Skills />
      <Education />
      <ProofOfWork />
      <Contact />
      <ScrollToTop />
    </>
  );
}
