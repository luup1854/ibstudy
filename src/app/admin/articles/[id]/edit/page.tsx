import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FaqItem } from "@/config/site.config";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) notFound();

  let faqs: FaqItem[] = [];
  try {
    const parsed = JSON.parse(article.faqsJson);
    if (Array.isArray(parsed)) faqs = parsed;
  } catch {
    faqs = [];
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <ArticleForm
        mode="edit"
        initialData={{
          id: article.id,
          title: article.title,
          slug: article.slug,
          topicSlug: article.topicSlug,
          summary: article.summary,
          content: article.content,
          coverImage: article.coverImage,
          keywords: article.keywords,
          faqs,
          status: article.status,
        }}
      />
    </div>
  );
}
