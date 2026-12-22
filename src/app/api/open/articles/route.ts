import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

/**
 * 开放自动发稿 API（供后续 AI 批量发稿脚本调用，手动后台发稿无需此接口）
 * 鉴权：请求头 x-api-key 匹配环境变量 OPEN_API_KEY
 */
export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-api-key") || "";
  const expectedKey = process.env.OPEN_API_KEY || "";

  if (!expectedKey || apiKey !== expectedKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const slug = String(body.slug || "").trim();
    const topicSlug = String(body.topicSlug || "ib-math").trim();
    const summary = String(body.summary || "").trim();
    const content = String(body.content || "").trim();
    const coverImage = body.coverImage ? String(body.coverImage).trim() : null;
    const keywords = String(body.keywords || "").trim();
    const faqsJson = Array.isArray(body.faqs)
      ? JSON.stringify(body.faqs)
      : String(body.faqsJson || "[]");
    const status = body.status === "DRAFT" ? "DRAFT" : "PUBLISHED";

    if (!title || !slug || !summary || !content) {
      return NextResponse.json(
        { error: "title, slug, summary, content are required" },
        { status: 400 }
      );
    }

    const article = await prisma.article.upsert({
      where: { slug },
      update: {
        title,
        topicSlug,
        summary,
        content,
        coverImage,
        keywords,
        faqsJson,
        status,
      },
      create: {
        title,
        slug,
        topicSlug,
        summary,
        content,
        coverImage,
        keywords,
        faqsJson,
        status,
      },
    });

    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath(`/articles/topic/${topicSlug}`);
    revalidatePath(`/articles/${slug}`);

    return NextResponse.json({ ok: true, article });
  } catch (error) {
    console.error("Open publish API error:", error);
    return NextResponse.json({ error: "Publish failed" }, { status: 500 });
  }
}
