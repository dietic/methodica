import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://methodica.pe/sitemap.xml",
    host: "https://methodica.pe",
  };
}
