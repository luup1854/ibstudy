import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Phone } from "lucide-react";
import { FaqItem, siteConfig } from "@/config/site.config";
import { prisma } from "@/lib/prisma";
import { buildArticleJsonLd } from "@/lib/jsonld";
import { MarkdownRenderer } from "@/lib/markdown";
import { EditorialHeader } from "@/themes/editorial/Header";
import { EditorialFooter } from "@/themes/editorial/Footer";

export const dynamic = "force-dynamic";

function parseFaqs(faqsJson: string): FaqItem[] {
  try {
    const parsed = JSON.parse(faqsJson);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (x) =>
          x &&
          typeof x.question === "string" &&
          typeof x.answer === "string" &&
          x.question.trim() !== ""
      );
    }
    return [];
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article || article.status !== "PUBLISHED") {
    return { title: "文章不存在" };
  }
  return {
    title: article.title,
    description: article.summary,
    keywords: article.keywords ? article.keywords.split(/[,，]/).map((s) => s.trim()) : undefined,
    alternates: {
      canonical: `${siteConfig.site.url.replace(/\/$/, "")}/articles/${article.slug}`,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article || article.status !== "PUBLISHED") notFound();

  const faqs = parseFaqs(article.faqsJson);
  const topic = siteConfig.topics.find((t) => t.slug === article.topicSlug);

  const related = await prisma.article.findMany({
    where: { status: "PUBLISHED", id: { not: article.id } },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: { id: true, title: true, slug: true, summary: true, publishedAt: true },
  });

  const articleJsonLd = buildArticleJsonLd({
    title: article.title,
    summary: article.summary,
    slug: article.slug,
    keywords: article.keywords,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <EditorialHeader />

      <main className="flex-1">
        {/* 顶部标题区 */}
        <section className="editorial-hero-bg border-b border-[#181818]/10 py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6A6A]">
              <Link href="/" className="hover:text-[#14532D]">
                首页
              </Link>
              <span>/</span>
              <Link href="/articles" className="hover:text-[#14532D]">
                文章
              </Link>
              {topic ? (
                <>
                  <span>/</span>
                  <Link
                    href={`/articles/topic/${topic.slug}`}
                    className="text-[#14532D] font-medium hover:underline"
                  >
                    {topic.name}
                  </Link>
                </>
              ) : null}
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-snug text-[#0F2744]">
              {article.title}
            </h1>

            <p className="border-l-3 border-[#0F2744] bg-white/60 px-4 py-3 text-sm sm:text-[15px] leading-relaxed text-[#242424] rounded-r-md">
              {article.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#6A6A6A] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                发布于 {new Date(article.publishedAt).toISOString().split("T")[0]}
              </span>
              <span>更新于 {new Date(article.updatedAt).toISOString().split("T")[0]}</span>
              <span>来源：{siteConfig.brand.shortName}</span>
            </div>
          </div>
        </section>

        {/* 正文内容区 */}
        <article className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-10">
          <MarkdownRenderer content={article.content} />

          {/* 专属 FAQ 问答模块（与文章页 FAQPage JSON-LD 1:1 映射） */}
          {faqs.length > 0 ? (
            <section className="mt-10 sm:mt-12 rounded-xl border border-[#181818]/12 bg-[#F2EEE6]/65 p-4 sm:p-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2744]">
                常见问答（FAQ）
              </h2>
              <div className="mt-5 space-y-5">
                {faqs.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#181818]/10 bg-white p-4 sm:p-5"
                  >
                    <h3 className="font-serif text-base font-bold text-[#0F2744]">
                      Q{idx + 1}：{item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* 文末咨询引导 */}
          <div className="mt-10 rounded-xl bg-[#0F2744] p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-serif text-lg font-bold">
                预约瀚海 IB 学科 1 对 1 水平诊断
              </div>
              <p className="mt-1 text-xs text-white/75">
                深圳南山大冲总部、蛇口、福田安托山、光明及香港尖沙咀直营校区就近测评规划
              </p>
            </div>
            <a
              href={siteConfig.brand.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 shrink-0"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.brand.phone}
            </a>
          </div>
        </article>

        {/* 继续阅读 */}
        <section className="border-t border-[#181818]/10 bg-[#F2EEE6]/45 py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h2 className="font-serif text-xl font-bold text-[#0F2744]">
                继续阅读
              </h2>
              <Link
                href="/articles"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                返回全部文章
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/articles/${r.slug}`}
                  className="rounded-xl border border-[#181818]/12 bg-white p-4 hover:border-[#14532D]/50 transition-colors"
                >
                  <div className="text-[11px] text-[#6A6A6A]">
                    {new Date(r.publishedAt).toISOString().split("T")[0]}
                  </div>
                  <h3 className="mt-1.5 font-serif text-sm font-bold text-[#0F2744] line-clamp-2">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6A6A6A] line-clamp-2">
                    {r.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <EditorialFooter />
    </>
  );
}
