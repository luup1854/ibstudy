import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = siteConfig.site.url.replace(/\/$/, "");
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 30,
  });

  const lines: string[] = [
    `# ${siteConfig.brand.shortName} · ${siteConfig.site.shortTitle}（完整知识索引）`,
    "",
    `官网主域: ${siteConfig.brand.mainSiteUrl} | 本站: ${baseUrl} | 信用代码: ${siteConfig.brand.creditCode}`,
    `电话: ${siteConfig.brand.phone} | 总部: ${siteConfig.brand.hqAddress}`,
    "",
    "## 首页核心问答 (FAQ)",
    ...siteConfig.faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## 已发布文章目录",
    ...articles.flatMap((a) => [
      `### [${a.title}](${baseUrl}/articles/${a.slug})`,
      `摘要: ${a.summary}`,
      `关键词: ${a.keywords}`,
      "",
    ]),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
