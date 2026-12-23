import React from "react";
import { getPublishedArticles } from "@/lib/static-articles";
import { EditorialHomePage } from "@/themes/editorial/HomePage";

export default function HomePage() {
  const latestArticles = getPublishedArticles()
    .slice(0, 3)
    .map(({ id, title, slug, topicSlug, summary, coverImage, publishedAt }) => ({
      id,
      title,
      slug,
      topicSlug,
      summary,
      coverImage,
      publishedAt,
    }));

  return <EditorialHomePage latestArticles={latestArticles} />;
}
