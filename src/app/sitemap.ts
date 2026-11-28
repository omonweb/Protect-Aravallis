import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.28nov26aravallibiospherereserve.org",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
