import type { MetadataRoute } from "next";
import { pages, siteUrl, updated } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [["Home", "/"] as const, ...pages].map(([, path]) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified: updated[path],
  }));
}
