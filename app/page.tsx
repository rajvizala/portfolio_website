import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import ProofOfWork from "@/components/sections/ProofOfWork";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/", "Rajvi Zala — Solutions Architect at AWS");

export default function Home() {
  return <>
    <Hero />
    <FeaturedProjects />
    <Experience />
    <Education />
    <ProofOfWork />
  </>;
}
