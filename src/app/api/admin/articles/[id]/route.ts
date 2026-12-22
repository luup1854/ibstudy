import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const { id } = await context.params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }

  return NextResponse.json({ article });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();

    const data: Record<string, unknown> = {};
    if (typeof body.title === "string") data.title = body.title.trim();
    if (typeof body.slug === "string") data.slug = body.slug.trim();
    if (typeof body.topicSlug === "string") data.topicSlug = body.topicSlug.trim();
    if (typeof body.summary === "string") data.summary = body.summary.trim();
    if (typeof body.content === "string") data.content = body.content.trim();
    if (body.coverImage !== undefined) {
      data.coverImage = body.coverImage ? String(body.coverImage).trim() : null;
    }
    if (typeof body.keywords === "string") data.keywords = body.keywords.trim();
    if (Array.isArray(body.faqs)) data.faqsJson = JSON.stringify(body.faqs);
    else if (typeof body.faqsJson === "string") data.faqsJson = body.faqsJson;
    if (body.status === "DRAFT" || body.status === "PUBLISHED") {
      data.status = body.status;
    }

    const article = await prisma.article.update({
      where: { id },
      data,
    });

    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath(`/articles/topic/${article.topicSlug}`);
    revalidatePath(`/articles/${article.slug}`);

    return NextResponse.json({ article });
  } catch (error) {
    console.error("Update article error:", error);
    return NextResponse.json({ error: "更新文章失败" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const article = await prisma.article.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath(`/articles/topic/${article.topicSlug}`);
    revalidatePath(`/articles/${article.slug}`);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete article error:", error);
    return NextResponse.json({ error: "删除失败" }, { status: 500 });
  }
}
