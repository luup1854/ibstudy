import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { prisma } from "@/lib/prisma";
import { EditorialHeader } from "@/themes/editorial/Header";
import { EditorialFooter } from "@/themes/editorial/Footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "IB 备考观察与选课指南文章",
  description:
    "深圳瀚海国际教育 IB 教研团队原创文章：涵盖 IB 数学 AA/AI、物理化学、IA/EE/TOK 指导、选课转轨规划及深港国际校高分战绩。",
};

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
  });

  const baseUrl = siteConfig.site.url.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "文章", item: `${baseUrl}/articles` },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "IB 备考观察与选课指南文章",
        url: `${baseUrl}/articles`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: a.title,
            url: `${baseUrl}/articles/${a.slug}`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EditorialHeader />

      <main className="flex-1">
        <section className="editorial-hero-bg border-b border-[#181818]/10 py-8 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
            <div className="text-xs text-[#6A6A6A]">
              <Link href="/" className="hover:text-[#14532D]">
                首页
              </Link>{" "}
              / <span>文章</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
              IB 课程辅导文章
            </h1>

            <nav aria-label="文章专题" className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/articles"
                className="rounded-full bg-[#0F2744] px-4 py-1.5 text-xs font-semibold text-white"
              >
                全部（{articles.length}）
              </Link>
              {siteConfig.topics.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/articles/topic/${topic.slug}`}
                  className="rounded-full border border-[#181818]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#181818] hover:border-[#14532D] hover:text-[#14532D] transition-colors"
                >
                  {topic.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
          {articles.length === 0 ? (
            <div className="rounded-xl border border-[#181818]/12 bg-white p-8 sm:p-12 text-center text-sm text-[#6A6A6A]">
              暂无已发布文章，请登录管理后台发布第一篇 IB 文章。
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {articles.map((art) => {
                const topic = siteConfig.topics.find((t) => t.slug === art.topicSlug);
                return (
                  <Link
                    key={art.id}
                    href={`/articles/${art.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#181818]/12 bg-white hover:border-[#14532D]/50 transition-colors"
                  >
                    {art.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        className="h-44 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-44 items-center justify-center bg-[#0F2744]/5 text-[#0F2744]/40">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between text-xs text-[#6A6A6A]">
                        <span className="font-medium text-[#14532D]">
                          {topic?.name || "IB 课程"}
                        </span>
                        <span>
                          {new Date(art.publishedAt).toISOString().split("T")[0]}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-base font-bold leading-snug text-[#0F2744] group-hover:text-[#14532D] line-clamp-2">
                        {art.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#555555] line-clamp-3">
                        {art.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <EditorialFooter />
    </>
  );
}
