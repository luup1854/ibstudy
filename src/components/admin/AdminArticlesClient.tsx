"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Edit3, ExternalLink, FileText, Plus, Search, Trash2 } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface ArticleRow {
  id: string;
  title: string;
  slug: string;
  topicSlug: string;
  status: string;
  publishedAt: Date;
  updatedAt: Date;
}

export function AdminArticlesClient({
  initialArticles,
}: {
  initialArticles: ArticleRow[];
}) {
  const [articles, setArticles] = useState(initialArticles);
  const [query, setQuery] = useState("");
  const [topicFilter, setTopicFilter] = useState("ALL");

  const [statusFilter, setStatusFilter] = useState("ALL");
  const published = articles.filter((article) => article.status === "PUBLISHED").length;
  const tabs = [
    { value: "ALL", label: "全部文章", count: articles.length },
    { value: "PUBLISHED", label: "已发布", count: published },
    { value: "DRAFT", label: "草稿", count: articles.length - published },
  ];

  const filtered = articles.filter((a) => {
    const matchTopic = topicFilter === "ALL" || a.topicSlug === topicFilter;
    const matchQ =
      !query.trim() ||
      a.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      a.slug.toLowerCase().includes(query.trim().toLowerCase());
    return matchTopic && matchQ && (statusFilter === "ALL" || a.status === statusFilter);
  });

  async function toggleStatus(item: ArticleRow) {
    const nextStatus = item.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/articles/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setArticles((prev) =>
        prev.map((a) => (a.id === item.id ? { ...a, status: nextStatus } : a))
      );
    }
  }

  async function handleDelete(item: ArticleRow) {
    if (!confirm(`确定删除文章《${item.title}》吗？`)) return;
    const res = await fetch(`/api/admin/articles/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== item.id));
    }
  }

  return (
    <main className="mx-auto max-w-[1480px] px-5 pb-16 pt-9 text-[#102744] sm:px-8 lg:px-12 lg:pt-14">
      <div className="mb-7 flex items-center justify-between gap-3 lg:mb-9">
        <h1 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">文章管理</h1>
        <Link href="/admin/articles/new" className="inline-flex items-center gap-2 rounded-xl bg-[#102744] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#23476b] sm:px-5 sm:text-base"><Plus size={18} />新建文章</Link>
      </div>
      <section aria-label="文章列表" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_32px_-20px_rgba(16,39,68,0.24)]">
        <div className="flex gap-5 border-b border-slate-200 px-4 sm:gap-8 sm:px-7">
          {tabs.map((tab) => (
            <button key={tab.value} type="button" aria-pressed={statusFilter === tab.value} onClick={() => setStatusFilter(tab.value)}
              className={`flex cursor-pointer items-center gap-1.5 border-b-2 py-4 text-sm font-semibold sm:text-base ${statusFilter === tab.value ? "border-[#102744] text-[#102744]" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
              {tab.label}<span className="rounded-md bg-slate-100 px-1.5 text-xs tabular-nums">{tab.count}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 px-4 py-5 sm:px-7">
          <div className="relative w-full sm:w-80">
            <Search size={17} className="absolute left-3.5 top-3.5 text-slate-500" />
            <input aria-label="搜索标题或 Slug" placeholder="搜索文章标题或 Slug" value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 w-full rounded-lg border border-slate-300 pl-10 pr-3 text-base" />
          </div>
          <select aria-label="筛选专题" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)} className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm">
            <option value="ALL">全部专题</option>
            {siteConfig.topics.map((topic) => <option key={topic.slug} value={topic.slug}>{topic.name}</option>)}
          </select>
        </div>
        <div className="admin-list-columns hidden bg-[#f3f6fa] px-7 py-3 text-sm font-medium text-slate-600 lg:grid">
          <span>文章标题</span><span>状态</span><span>更新时间</span><span className="text-right">操作</span>
        </div>
        <ul className="divide-y divide-slate-200 border-t border-slate-200">
          {filtered.map((item) => {
            const topic = siteConfig.topics.find((entry) => entry.slug === item.topicSlug);
            const published = item.status === "PUBLISHED";
            return (
              <li key={item.id} className="admin-list-columns flex flex-wrap items-center gap-y-4 px-4 py-5 hover:bg-slate-50/60 sm:px-7 lg:grid lg:py-6">
                <div className="flex w-full min-w-0 items-start gap-4">
                  <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf2f8] text-[#45688e] sm:flex"><FileText size={21} /></span>
                  <div className="min-w-0">
                    <Link href={`/admin/articles/${item.id}/edit`} className="text-base font-semibold leading-relaxed hover:underline lg:text-lg">{item.title}</Link>
                    <p className="mt-1 text-sm text-slate-600">{topic?.name || item.topicSlug}</p>
                  </div>
                </div>
                <button type="button" title={published ? "切换为草稿" : "发布文章"} onClick={() => toggleStatus(item)} className={`inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${published ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                  <span className="size-1.5 rounded-full bg-current" />{published ? "已发布" : "草稿"}
                </button>
                <time dateTime={new Date(item.updatedAt).toISOString()} className="text-sm tabular-nums text-slate-600">{new Date(item.updatedAt).toISOString().slice(0, 10)}</time>
                <div className="ml-auto flex items-center gap-1">
                  <Link href={`/admin/articles/${item.id}/edit`} className="inline-flex min-w-24 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-200"><Edit3 size={15} />编辑</Link>
                  <Link href={`/articles/${item.slug}`} target="_blank" title="查看文章" aria-label={`查看《${item.title}》`} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"><ExternalLink size={17} /></Link>
                  <button type="button" title="删除文章" aria-label={`删除《${item.title}》`} onClick={() => handleDelete(item)} className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"><Trash2 size={17} /></button>
                </div>
              </li>
            );
          })}
        </ul>
        {filtered.length === 0 && <p className="py-14 text-center text-slate-500">暂无匹配文章</p>}
      </section>
    </main>
  );
}

