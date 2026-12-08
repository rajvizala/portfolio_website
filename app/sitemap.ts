import type { MetadataRoute } from "next";
import { work } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://portfolio-website-ten-woad-80.vercel.app";
  return ["", "/projects", ...work.map(p => "/projects/" + p.id)].map(path => ({ url: base + path }));
}
