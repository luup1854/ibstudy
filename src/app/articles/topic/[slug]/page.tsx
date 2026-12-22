import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { prisma } from "@/lib/prisma";
import { EditorialHeader } from "@/themes/editorial/Header";
import { EditorialFooter } from "@/themes/editorial/Footer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = siteConfig.topics.find((t) => t.slug === slug);
  if (!topic) return { title: "专题不存在" };
  return {
    title: `${topic.name}专题文章`,
    description: topic.description,
  };
}

export default async function TopicArticlesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = siteConfig.topics.find((t) => t.slug === slug);
  if (!topic) notFound();

  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED", topicSlug: slug },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <EditorialHeader />
      <main className="flex-1">
        <section className="editorial-hero-bg border-b border-[#181818]/10 py-8 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
            <div className="text-xs text-[#6A6A6A]">
              <Link href="/" className="hover:text-[#14532D]">
                首页
              </Link>{" "}
              /{" "}
              <Link href="/articles" className="hover:text-[#14532D]">
                文章
              </Link>{" "}
              / <span>{topic.name}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
              {topic.name} · 备考专题
            </h1>
            <p className="text-sm text-[#4A4A4A] max-w-2xl">{topic.description}</p>

            <nav aria-label="文章专题" className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/articles"
                className="rounded-full border border-[#181818]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#181818] hover:border-[#14532D]"
              >
                全部文章
              </Link>
              {siteConfig.topics.map((t) => (
                <Link
                  key={t.slug}
                  href={`/articles/topic/${t.slug}`}
                  className={
                    t.slug === slug
                      ? "rounded-full bg-[#0F2744] px-4 py-1.5 text-xs font-semibold text-white"
                      : "rounded-full border border-[#181818]/15 bg-white px-4 py-1.5 text-xs font-medium text-[#181818] hover:border-[#14532D]"
                  }
                >
                  {t.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
          {articles.length === 0 ? (
            <div className="rounded-xl border border-[#181818]/12 bg-white p-8 sm:p-12 text-center text-sm text-[#6A6A6A]">
              该专题下暂无文章，敬请期待或前往后台发布。
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {articles.map((art) => (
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
                    <div className="text-xs text-[#6A6A6A]">
                      {new Date(art.publishedAt).toISOString().split("T")[0]}
                    </div>
                    <h2 className="mt-2 font-serif text-base font-bold leading-snug text-[#0F2744] group-hover:text-[#14532D] line-clamp-2">
                      {art.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#555555] line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <EditorialFooter />
    </>
  );
}
