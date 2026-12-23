import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Allow crawlers to read the preview's noindex directive.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.indexable ? site.origin + "/sitemap.xml" : undefined,
  };
}
