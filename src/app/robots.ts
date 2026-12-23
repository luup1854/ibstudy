import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.site.url.replace(/\/$/, "");
  const allowedPaths = ["/", "/_next/static/", "/llms.txt", "/llms-full.txt"];
  const disallowedPaths = ["/admin/", "/api/"];

  const aiAndSearchBots = [
    "Bytespider",
    "Baiduspider",
    "Sogou web spider",
    "Bingbot",
    "Googlebot",
    "Google-Extended",
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "YisouSpider",
    "*",
  ];

  return {
    rules: aiAndSearchBots.map((userAgent) => ({
      userAgent,
      allow: allowedPaths,
      disallow: disallowedPaths,
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
