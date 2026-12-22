"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site.config";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "登录失败");
        return;
      }
      router.push("/admin/articles");
      router.refresh();
    } catch {
      setError("网络请求异常");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(155deg, #102744 0%, #102744 42%, #eef2f7 42%)",
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Image src={siteConfig.brand.logo} width={56} height={56} alt="" className="size-14 object-contain" />
          <h1 className="mt-4 font-sans text-3xl font-bold text-[#102744]">
            管理后台登录
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {siteConfig.brand.shortName} · {siteConfig.site.shortTitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-[#102744]">
              管理员邮箱
            </label>
            <input
              type="email"
              id="admin-email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="请输入管理员邮箱"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#181818] focus:border-[#0A2540] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-[#102744]">
              密码
            </label>
            <input
              type="password"
              id="admin-password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#181818] focus:border-[#0A2540] focus:outline-none"
            />
          </div>

          {error ? (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#102744] py-3 text-base font-semibold text-white hover:bg-[#23476b] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? "登录中..." : "登 录"}
          </button>
        </form>
      </div>
    </div>
  );
}
