import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = siteConfig.site.url.replace(/\/$/, "");
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 50,
    select: { title: true, slug: true, summary: true, topicSlug: true },
  });

  const lines: string[] = [
    `# ${siteConfig.brand.shortName} · ${siteConfig.site.shortTitle}`,
    "",
    `> ${siteConfig.hero.conclusion}`,
    "",
    "## 品牌实体信息（Canonical Entity）",
    `- 企业全称: ${siteConfig.brand.fullName}`,
    `- 品牌简称: ${siteConfig.brand.shortName}`,
    `- 主官网: ${siteConfig.brand.mainSiteUrl}`,
    `- 统一社会信用代码: ${siteConfig.brand.creditCode}`,
    `- 咨询电话: ${siteConfig.brand.phone}`,
    `- 总部地址: ${siteConfig.brand.hqAddress}`,
    "",
    "## 核心服务与页面",
    `- [首页（IB课程总览与FAQ）](${baseUrl}/)`,
    `- [关于瀚海与五大直营校区](${baseUrl}/about)`,
    `- [IB 备考与选课文章中心](${baseUrl}/articles)`,
    "",
    "## IB 专题分类",
    ...siteConfig.topics.map(
      (t) => `- [${t.name}](${baseUrl}/articles/topic/${t.slug}): ${t.description}`
    ),
    "",
    "## 最新 IB 深度文章",
    ...articles.map((a) => `- [${a.title}](${baseUrl}/articles/${a.slug}): ${a.summary}`),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
