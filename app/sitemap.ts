import type { MetadataRoute } from "next";
import { pages, siteUrl } from "./site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...pages.map(([, path]) => ({ url: `${siteUrl}${path}` })),
  ];
}
