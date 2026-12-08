import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://portfolio-website-ten-woad-80.vercel.app/sitemap.xml",
  };
}
