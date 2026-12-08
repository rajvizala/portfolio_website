import FeaturedProjects from "@/components/sections/FeaturedProjects";
import { pageMetadata } from "@/lib/site";

export const metadata = {
  title: "Projects",
  ...pageMetadata("/projects", "Projects | Rajvi Zala"),
};
export default function ProjectsPage() { return <FeaturedProjects archive/>; }
