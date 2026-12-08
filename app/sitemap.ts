import type { MetadataRoute } from "next";
import { work } from "@/lib/work";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects", ...work.map(p => "/projects/" + p.id)].map(path => ({
    url: new URL(path, siteUrl).href,
  }));
}
