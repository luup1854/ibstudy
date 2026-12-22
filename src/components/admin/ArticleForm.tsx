"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ImagePlus, Plus, Save, Trash2 } from "lucide-react";
import { FaqItem, siteConfig } from "@/config/site.config";
import { MarkdownRenderer } from "@/lib/markdown";

interface ArticleFormProps {
  mode: "create" | "edit";
  initialData?: {
    id: string;
    title: string;
    slug: string;
    topicSlug: string;
    summary: string;
    content: string;
    coverImage: string | null;
    keywords: string;
    faqs: FaqItem[];
    status: string;
  };
}

export function ArticleForm({ mode, initialData }: ArticleFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [topicSlug, setTopicSlug] = useState(
    initialData?.topicSlug || siteConfig.topics[0].slug
  );
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");
  const [keywords, setKeywords] = useState(initialData?.keywords || "");
  const [status, setStatus] = useState(initialData?.status || "PUBLISHED");
  const [faqs, setFaqs] = useState<FaqItem[]>(
    initialData?.faqs && initialData.faqs.length > 0
      ? initialData.faqs
      : [{ question: "", answer: "" }]
  );
  const [previewMode, setPreviewMode] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleUploadImage(
    e: React.ChangeEvent<HTMLInputElement>,
    target: "cover" | "content"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "图片上传失败");
        return;
      }
      if (target === "cover") {
        setCoverImage(data.url);
      } else {
        setContent((prev) => `${prev}\n\n![IB配图](${data.url})\n`);
      }
    } catch {
      setError("图片上传请求失败");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function addFaq() {
    setFaqs((prev) => [...prev, { question: "", answer: "" }]);
  }

  function removeFaq(index: number) {
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  }

  function updateFaq(index: number, field: "question" | "answer", value: string) {
    setFaqs((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const cleanFaqs = faqs.filter(
      (f) => f.question.trim() !== "" && f.answer.trim() !== ""
    );

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/articles"
          : `/api/admin/articles/${initialData?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          topicSlug,
          summary,
          content,
          coverImage: coverImage || null,
          keywords,
          faqs: cleanFaqs,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "保存失败");
        return;
      }
      router.push("/admin/articles");
      router.refresh();
    } catch {
      setError("保存请求异常");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles"
            className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#102744]"
          >
            <ArrowLeft className="h-4 w-4" />
            返回列表
          </Link>
          <span className="text-gray-300">|</span>
          <h1 className="font-sans text-2xl font-bold text-[#102744]">
            {mode === "create" ? "新建 IB 文章" : "编辑 IB 文章"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white"
          >
            <option value="PUBLISHED">立即发布</option>
            <option value="DRAFT">存为草稿</option>
          </select>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#102744] px-5 py-2 text-sm font-semibold text-white hover:bg-[#23476b] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {saving ? "保存中..." : "保存文章"}
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 左侧主编辑区 */}
        <div className="lg:col-span-2 space-y-5 bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              文章标题 *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例如：IB 数学 AA HL 冲 7 分核心难点拆解"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-[#102744] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              摘要导语（建议 80–150 字，用于页面首屏及 SEO 描述）*
            </label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="简明扼要总结本文核心结论..."
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-[#102744] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="text-sm font-semibold text-slate-700">
                正文内容（支持 Markdown 标题、表格、加粗、图片）*
              </label>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer">
                  <ImagePlus className="h-3.5 w-3.5 text-[#23476b]" />
                  {uploading ? "压缩上传中..." : "插入正文图片(自动转WebP)"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUploadImage(e, "content")}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setPreviewMode(!previewMode)}
                  className="rounded-md border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#102744] hover:bg-gray-50 cursor-pointer"
                >
                  {previewMode ? "切换源码编辑" : "实时预览渲染"}
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="min-h-[420px] rounded-lg border border-gray-200 bg-[#FAF8F4] p-5">
                <MarkdownRenderer content={content || "*暂无内容*"} />
              </div>
            ) : (
              <textarea
                required
                rows={18}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="使用 ## 二级标题分段，使用 | 列1 | 列2 | 插入对比表格..."
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 font-mono text-sm focus:border-[#102744] focus:outline-none"
              />
            )}
          </div>

          {/* 独立 FAQ 录入器（自动生成 FAQPage JSON-LD） */}
          <div className="pt-4 border-t border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#102744]">
                  文章专属 FAQ 问答（自动同步生成 FAQPage 结构化数据）
                </h2>
                <p className="text-xs text-gray-500">
                  建议每篇配 2–4 条真实家长提问，答案 60–100 字完整句
                </p>
              </div>
              <button
                type="button"
                onClick={addFaq}
                className="inline-flex items-center gap-1 rounded-lg border border-[#23476b] px-3 py-1.5 text-xs font-semibold text-[#23476b] hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                添加一条问答
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-gray-200 bg-gray-50/70 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#102744]">
                      问答 Q{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFaq(idx)}
                      className="text-xs text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" /> 删除
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFaq(idx, "question", e.target.value)}
                    placeholder="问题：例如 IB Math AA HL 平时 5 分有机会冲 7 分吗？"
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                    placeholder="完整句回答..."
                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧元信息设置 */}
        <div className="space-y-5 bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              URL 英文标识（Slug）*
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="例如：ib-math-aa-hl-guide"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm"
            />
            <p className="mt-1 text-[11px] text-gray-500">
              访问地址：/articles/{slug || "..."}
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              所属 IB 专题 *
            </label>
            <select
              value={topicSlug}
              onChange={(e) => setTopicSlug(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white"
            >
              {siteConfig.topics.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              SEO 关键词（逗号分隔）
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="深圳IB辅导, IB数学AA HL, 瀚海国际教育"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              封面图（自动转 WebP 压缩）
            </label>
            {coverImage ? (
              <div className="mb-2 overflow-hidden rounded-lg border border-gray-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverImage}
                  alt="封面预览"
                  className="h-36 w-full object-cover"
                />
              </div>
            ) : null}
            <div className="flex gap-2">
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/uploads/... 或留空"
                className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs"
              />
              <label className="rounded-lg bg-gray-100 border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-200 cursor-pointer shrink-0">
                上传
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUploadImage(e, "cover")}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
