import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminArticlesClient } from "@/components/admin/AdminArticlesClient";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const articles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      topicSlug: true,
      status: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  return <AdminArticlesClient initialArticles={articles} />;
}
