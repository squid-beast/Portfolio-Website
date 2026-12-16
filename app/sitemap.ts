import type { MetadataRoute } from "next";
import { pages, profile, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...pages.map((p) => p.path)].map((path) => ({ url: `${siteUrl}${path}`, lastModified: profile.updated }));
}
