import type { Metadata } from "next";

export const siteUrl = new URL("https://rajvizala.vercel.app");
export const siteDescription =
  "Solutions Architect at AWS working on cloud systems, AI search, and human motion generation. Explore projects, experience, and research.";

export function pageMetadata(
  path: string,
  title: string,
  description = siteDescription,
  image = "/social.jpg",
): Metadata {
  const url = new URL(path, siteUrl);
  return {
    description,
    alternates: { canonical: url },
    openGraph: {
      url, title, description, type: "website", siteName: "Rajvi Zala", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
