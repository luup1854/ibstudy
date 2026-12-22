import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const topicSlug = searchParams.get("topicSlug") || undefined;
  const q = searchParams.get("q")?.trim() || "";

  const articles = await prisma.article.findMany({
    where: {
      ...(topicSlug ? { topicSlug } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q } },
              { summary: { contains: q } },
            ],
          }
        : {}),
    },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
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
        { error: "标题、URL标识(slug)、摘要与正文不能为空" },
        { status: 400 }
      );
    }

    const exists = await prisma.article.findUnique({ where: { slug } });
    if (exists) {
      return NextResponse.json({ error: `Slug "${slug}" 已存在` }, { status: 409 });
    }

    const article = await prisma.article.create({
      data: {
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

    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    console.error("Create article error:", error);
    return NextResponse.json({ error: "创建文章失败" }, { status: 500 });
  }
}
