import React from "react";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function EditorialFooter({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="mt-auto bg-[#081526] text-[#FAF8F4]/90 border-t border-white/10">
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 ${compact ? "py-6" : "py-10 sm:py-14"}`}
      >
        {!compact && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 md:grid-cols-12">
            {/* 第 1 列：统一品牌实体信息 */}
            <div className="sm:col-span-2 md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteConfig.brand.logo}
                    alt={siteConfig.brand.shortName}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-serif text-base font-bold text-white">
                    {siteConfig.brand.shortName}
                  </div>
                  <div className="text-xs text-[#FAF8F4]/60">
                    {siteConfig.brand.fullName}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#FAF8F4]/70 max-w-sm">
                2012 年创立，深研国际课程与竞赛体系十余年。提供 IBDP/MYP
                学科同步辅导、IA/EE/TOK 合规专项指导、大考冲刺与学术升学双规划。
              </p>

              <div className="space-y-2 text-xs text-[#FAF8F4]/80 pt-1">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span>统一咨询电话：{siteConfig.brand.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>总部地址：{siteConfig.brand.hqAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span>统一社会信用代码：{siteConfig.brand.creditCode}</span>
                </div>
              </div>
            </div>

            {/* 第 2 列：IB 专题文章 */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300/80">
                IB 核心专题
              </h3>
              <ul className="space-y-2.5 text-xs">
                {siteConfig.topics.map((topic) => (
                  <li key={topic.slug}>
                    <Link
                      href={`/articles/topic/${topic.slug}`}
                      className="text-[#FAF8F4]/75 hover:text-white transition-colors"
                    >
                      {topic.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 第 3 列：直营校区与导航 */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300/80">
                深港五大直营校区
              </h3>
              <ul className="space-y-2 text-xs text-[#FAF8F4]/70">
                {siteConfig.campuses.map((c) => (
                  <li key={c.id}>
                    <span className="font-medium text-white/95">{c.name}</span>
                    ：{c.address}
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-5 text-xs">
                <Link
                  href="/about"
                  className="text-amber-300 hover:text-amber-200 transition-colors"
                >
                  关于瀚海与实体资质
                </Link>
                <Link
                  href="/articles"
                  className="text-amber-300 hover:text-amber-200 transition-colors"
                >
                  全部 IB 文章
                </Link>
              </div>
            </div>

            <div className="flex items-start justify-start md:col-span-12 lg:col-span-3 lg:justify-end">
              <div className="rounded-2xl bg-white p-3 text-center text-[#102744] shadow-[0_10px_30px_-16px_rgba(0,0,0,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/customer-wechat.jpg"
                  alt="瀚海国际教育客服微信二维码"
                  loading="lazy"
                  className="h-32 w-32 rounded-lg object-cover"
                />
                <p className="mt-2 text-xs font-semibold">添加客服微信</p>
                <p className="mt-0.5 text-[11px] text-[#53647a]">咨询 IB 课程与校区</p>
              </div>
            </div>
          </div>
        )}
        {compact && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 sm:w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/customer-wechat.jpg"
              alt="瀚海国际教育客服微信二维码"
              loading="lazy"
              className="h-20 w-20 rounded-lg bg-white object-cover p-1"
            />
            <div>
              <p className="text-sm font-semibold text-white">添加客服微信</p>
              <p className="mt-1 text-xs text-[#FAF8F4]/65">咨询 IB 课程与校区</p>
            </div>
          </div>
        )}
        {/* 底部统一归属与主站回链 */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[#FAF8F4]/75 ${compact ? "text-sm" : "mt-10 sm:mt-12 pt-6 border-t border-white/10 text-xs"}`}
        >
          <div className="break-words">
            © {new Date().getFullYear()} {siteConfig.brand.fullName}
          </div>
          <div>{siteConfig.site.icpNumber}</div>
        </div>
      </div>
    </footer>
  );
}
