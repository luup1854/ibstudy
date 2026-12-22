import React from "react";
import { prisma } from "@/lib/prisma";
import { EditorialHomePage } from "@/themes/editorial/HomePage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const latestArticles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: {
      id: true,
      title: true,
      slug: true,
      topicSlug: true,
      summary: true,
      coverImage: true,
      publishedAt: true,
    },
  });

  return <EditorialHomePage latestArticles={latestArticles} />;
}
