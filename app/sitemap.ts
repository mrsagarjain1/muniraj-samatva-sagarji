import type { MetadataRoute } from "next";
import { muni } from "./lib/content";
import { absoluteUrl, siteUpdated } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    muni.path,
    "/discourses",
    "/samadhan",
    "/devotion",
    "/library",
    "/directory",
    "/archive",
  ];
  // Google ignores changeFrequency and priority, and only trusts lastModified when it is honest.
  // siteUpdated is the date the page content last changed (app/lib/seo.ts).
  return routes.map((path) => ({
    url: absoluteUrl(path),
    lastModified: siteUpdated,
  }));
}
