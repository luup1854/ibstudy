"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const NAV_ITEMS = [
  { label: "首页", href: "/" },
  { label: "IB 六大学科", href: "/#ib-system" },
  { label: "核心服务", href: "/#services" },
  { label: "文章", href: "/articles" },
  { label: "关于瀚海", href: "/about" },
];

export function EditorialHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#0F2744]/10 bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] sm:h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.brand.logo}
            alt={siteConfig.brand.shortName}
            className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-contain"
          />
          <span className="truncate font-serif text-[15px] sm:text-[17px] font-bold tracking-tight text-[#0F2744] group-hover:text-[#14532D] transition-colors">
            {siteConfig.brand.shortName}
          </span>
        </Link>

        <nav aria-label="主导航" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#181818]/80 hover:text-[#0F2744] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={siteConfig.brand.phoneHref}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F2744] hover:text-[#14532D] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#14532D]" />
            {siteConfig.brand.phone}
          </a>
          <Link
            href="/#consult"
            className="rounded-full bg-[#0F2744] px-4 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#14532D] transition-colors shadow-xs"
          >
            预约免费测评
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1 md:hidden">
          <a
            href={siteConfig.brand.phoneHref}
            aria-label="拨打咨询电话"
            className="rounded-full p-2.5 text-[#14532D] hover:bg-[#F2EEE6]"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="切换导航菜单"
            aria-expanded={mobileOpen}
            className="rounded-md p-2.5 text-[#0F2744] hover:bg-[#F2EEE6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-[#0F2744]/10 bg-[#FAF8F4] px-4 py-3 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-2 py-3 text-[15px] font-medium text-[#181818] active:bg-[#F2EEE6]"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 pt-4 pb-1 border-t border-[#0F2744]/10 flex flex-wrap items-center justify-between gap-3">
            <a
              href={siteConfig.brand.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2744]"
            >
              <Phone className="h-4 w-4 text-[#14532D]" />
              {siteConfig.brand.phone}
            </a>
            <Link
              href="/#consult"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-[#0F2744] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4]"
            >
              预约免费测评
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
