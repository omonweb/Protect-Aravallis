import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/api/"],
      },
      {
        userAgent: "bingbot",
        allow: "/",
      },
    ],
    sitemap: "https://www.28nov26aravallibiospherereserve.org/sitemap.xml",
  };
}
