import type { MetadataRoute } from "next";
import { siteUrl, updated } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(updated).map(([path, lastModified]) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified,
  }));
}
