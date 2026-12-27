import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  FilePenLine,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  XCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildFaqPageJsonLd } from "@/lib/jsonld";
import { EditorialHeader } from "./Header";
import { EditorialFooter } from "./Footer";
import { IbCurriculumExplorer } from "./IbCurriculumExplorer";
import { FaqAccordion } from "./FaqAccordion";
import { HomeScrollReveal } from "./HomeScrollReveal";

export interface HomeArticlePreview {
  id: string;
  title: string;
  slug: string;
  topicSlug: string;
  summary: string;
  coverImage: string | null;
  publishedAt: Date;
}

const HERO_STATS = [
  { num: "13", unit: "年+", label: "核心师资 IB 教研经验" },
  { num: "58", unit: "枚", label: "2026学年单科高分" },
  { num: "5", unit: "大", label: "深港直营线下校区" },
  { num: "4", unit: "年", label: "MAA 官方优秀考点" },
];

export function EditorialHomePage({
  latestArticles,
}: {
  latestArticles: HomeArticlePreview[];
}) {
  const faqJsonLd = buildFaqPageJsonLd(
    siteConfig.site.url.replace(/\/$/, ""),
    siteConfig.faqs,
  );

  const featuredServices = siteConfig.services.filter((s) => s.featured);
  const secondaryServices = siteConfig.services.filter((s) => !s.featured);
  const featuredCampuses = siteConfig.campuses.filter((c) => c.featured);
  const otherCampuses = siteConfig.campuses.filter((c) => !c.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <EditorialHeader />

      <HomeScrollReveal>
        {/* 1. 首屏（大气编辑风大标题 + 宽幅瀚海国际教育实拍图 + 现代无衬线大数字条） */}
        <section className="relative overflow-hidden editorial-hero-bg border-b border-[#0F2744]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 md:pt-16 md:pb-20">
            <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/25 bg-white/90 px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-[#14532D]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{siteConfig.hero.kicker}</span>
                </div>

                <h1 className="font-serif text-[30px] sm:text-5xl lg:text-[52px] font-bold leading-[1.15] tracking-tight text-[#0F2744]">
                  深圳 IB 课程同步培优
                  <span className="block mt-2 text-[#14532D]">
                    IA / EE / TOK 专项指导
                  </span>
                </h1>

                <p className="text-base sm:text-[17px] leading-[1.85] text-[#2F3542]">
                  {siteConfig.hero.conclusion}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
                  <a
                    href={siteConfig.brand.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2744] px-7 py-3.5 sm:py-4 text-[15px] font-semibold text-[#FAF8F4] hover:bg-[#14532D] transition-all shadow-md"
                  >
                    <Phone className="h-4 w-4" />
                    预约 1 对 1 免费测评
                  </a>
                  <Link
                    href="/#ib-system"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F2744]/20 bg-white/90 px-6 py-3.5 sm:py-4 text-[15px] font-semibold text-[#0F2744] hover:border-[#14532D] hover:text-[#14532D] transition-colors"
                  >
                    浏览 IB 六大学科
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* 右侧：占满半屏的大尺寸完整实拍前台图，消除右侧留白 */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white shadow-[0_24px_56px_-20px_rgba(15,39,68,0.24)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/ib/hero-frontdesk.jpg"
                    alt="深圳瀚海国际教育直营校区前台与高分荣誉墙"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            {/* 底部四列现代无衬线大字数据条 */}
            <div
              data-reveal
              className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-[#0F2744]/10 bg-[#0F2744]/10 shadow-xs"
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white px-4 py-5 sm:px-7 sm:py-6"
                >
                  <div className="flex items-baseline gap-1 font-sans">
                    <span className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-[#0F2744] tabular-nums">
                      {stat.num}
                    </span>
                    <span className="text-lg font-bold text-[#14532D]">
                      {stat.unit}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[13px] sm:text-sm font-medium leading-snug text-[#555555]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. IBDP 六大学科组（清爽大气 3×2 大字布局，无杂乱嵌套） */}
        <section
          id="ib-system"
          className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20"
        >
          <div
            data-reveal
            className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                IBDP 6 Subject Groups
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
                IBDP 六大学科组全覆盖
              </h2>
            </div>
          </div>

          <div data-reveal>
            <IbCurriculumExplorer />
          </div>
        </section>

        {/* 3. 核心办学理念大字横幅（对标 hhgjjy 醒目大字视觉呼吸感） */}
        <section className="bg-[#0F2744] py-16 md:py-20 text-center text-white">
          <div data-reveal className="mx-auto max-w-4xl px-4 sm:px-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
              Academic & Admission Dual Planning
            </div>
            <p className="font-serif text-2xl sm:text-4xl font-bold leading-snug text-white">
              “入学先测评，按校内进度分层同步，让每一步 IB
              学习都服务于升学目标。”
            </p>
          </div>
        </section>

        {/* 4. 瀚海 IB 五大核心辅导模块（深蓝旗舰 + 翡翠学术 + 三列精致索引卡片） */}
        <section
          id="services"
          className="border-b border-[#0F2744]/10 bg-[#F3EFE7]/80 py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div
              data-reveal
              className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                  Core Services
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
                  五大核心辅导模块
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
              {featuredServices.map((service, idx) => {
                const isPrimary = idx === 0;
                const Icon = isPrimary ? Layers : FilePenLine;
                const numLabel = `0${idx + 1}`;

                return (
                  <div
                    key={service.id}
                    data-reveal
                    className={
                      isPrimary
                        ? "group relative lg:col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0F2744] bg-linear-to-br from-[#0F2744] via-[#133156] to-[#0B1E36] p-6 sm:p-8 text-white shadow-[0_22px_48px_-22px_rgba(15,39,68,0.55)] transition-transform duration-300 hover:-translate-y-1"
                        : "group relative lg:col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white p-6 sm:p-8 shadow-[0_16px_40px_-24px_rgba(15,39,68,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#14532D]/35"
                    }
                  >
                    {/* 顶部装饰条 */}
                    <div
                      aria-hidden="true"
                      className={
                        isPrimary
                          ? "absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#E4CD9C] via-[#D4AF6A] to-emerald-400"
                          : "absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#14532D] via-[#1F6F43] to-[#B45309]"
                      }
                    />

                    {/* 右上角编排序号水印 */}
                    <span
                      aria-hidden="true"
                      className={
                        isPrimary
                          ? "pointer-events-none absolute right-6 top-5 font-serif text-5xl font-bold tracking-tight text-white/[0.08] select-none"
                          : "pointer-events-none absolute right-6 top-5 font-serif text-5xl font-bold tracking-tight text-[#0F2744]/[0.06] select-none"
                      }
                    >
                      {numLabel}
                    </span>

                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={
                            isPrimary
                              ? "flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#E4CD9C] ring-1 ring-white/15"
                              : "flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D]/10 text-[#14532D] ring-1 ring-[#14532D]/15"
                          }
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          className={
                            isPrimary
                              ? "inline-block rounded-full bg-[#E4CD9C]/15 px-3.5 py-1 text-xs font-bold tracking-wide text-[#E4CD9C] ring-1 ring-[#E4CD9C]/30"
                              : "inline-block rounded-full bg-[#14532D]/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#14532D]"
                          }
                        >
                          {service.badge}
                        </span>
                      </div>

                      <h3
                        className={
                          isPrimary
                            ? "mt-5 font-serif text-2xl font-bold leading-snug text-white"
                            : "mt-5 font-serif text-2xl font-bold leading-snug text-[#0F2744]"
                        }
                      >
                        {service.title}
                      </h3>
                      <p
                        className={
                          isPrimary
                            ? "mt-3 text-[15px] leading-relaxed text-white/80"
                            : "mt-3 text-[15px] leading-relaxed text-[#4A4A4A]"
                        }
                      >
                        {service.desc}
                      </p>
                    </div>

                    <ul
                      className={
                        isPrimary
                          ? "mt-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.06] p-4 sm:p-5 backdrop-blur-xs"
                          : "mt-6 space-y-3 rounded-xl border border-[#0F2744]/8 bg-[#FAF8F4] p-4 sm:p-5"
                      }
                    >
                      {service.points.map((pt) => (
                        <li
                          key={pt}
                          className={
                            isPrimary
                              ? "flex items-start gap-2.5 text-[14.5px] font-medium text-white/95"
                              : "flex items-start gap-2.5 text-[14.5px] font-medium text-[#181818]"
                          }
                        >
                          <CheckCircle2
                            strokeWidth={2.2}
                            className={
                              isPrimary
                                ? "h-5.5 w-5.5 text-[#E4CD9C] shrink-0 mt-0.5"
                                : "h-5.5 w-5.5 text-[#14532D] shrink-0 mt-0.5"
                            }
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              {secondaryServices.map((service, idx) => {
                const secondaryIcons = [Target, Compass, ArrowRightLeft];
                const Icon = secondaryIcons[idx % secondaryIcons.length];
                const numLabel = `0${idx + 3}`;

                return (
                  <div
                    key={service.id}
                    data-reveal
                    className="group relative lg:col-span-2 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white p-6 sm:p-7 shadow-[0_10px_28px_-20px_rgba(15,39,68,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#14532D]/35 hover:shadow-[0_18px_38px_-20px_rgba(15,39,68,0.26)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2744]/[0.06] text-[#0F2744] transition-colors duration-300 group-hover:bg-[#14532D] group-hover:text-white">
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <span className="inline-block rounded-full bg-[#0F2744]/[0.06] px-3 py-1 text-xs font-bold text-[#0F2744]">
                            {service.badge}
                          </span>
                        </div>
                        <span className="font-serif text-lg font-bold text-[#0F2744]/25 tabular-nums group-hover:text-[#B45309]/70 transition-colors">
                          {numLabel}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-[#0F2744]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A4A4A]">
                        {service.desc}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5 rounded-xl border border-[#0F2744]/7 bg-[#FAF8F4]/90 p-4">
                      {service.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-sm font-medium text-[#242424]"
                        >
                          <CheckCircle2
                            strokeWidth={2.2}
                            className="h-5 w-5 text-[#14532D] shrink-0 mt-0.5"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. 为什么选择瀚海（通栏全景名师大合照 + 下方四列舒展基石 + 大字对比表，零上下留白） */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20 space-y-10 md:space-y-14">
          <div className="space-y-8">
            <div
              data-reveal
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                  Why Hanhai IB
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
                  名校理科师资带队 · 教学成果可量化
                </h2>
              </div>
            </div>

            {/* 宽幅全景名师大合照：饱满大气、人物清晰、零上下空白 */}
            <div
              data-reveal
              className="overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white shadow-[0_20px_50px_-22px_rgba(15,39,68,0.25)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ib/teaching-team-2026.jpg"
                alt="瀚海国际教育核心理科教研名师团队"
                className="w-full h-auto block"
              />
            </div>

            {/* 四列横向基石卡片 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {siteConfig.trustSignals.map((sig) => (
                <div
                  key={sig.num}
                  data-reveal
                  className="border-t-2 border-[#0F2744] pt-5 space-y-2.5"
                >
                  <span className="font-sans text-2xl font-extrabold text-[#B45309] tabular-nums">
                    {sig.num}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0F2744] leading-snug">
                    {sig.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#555555]">
                    {sig.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 全宽大字对比表 */}
          <div
            data-reveal
            className="rounded-2xl border border-[#0F2744]/12 bg-white shadow-xs overflow-hidden"
          >
            <div className="bg-[#0F2744] px-5 py-4 sm:px-7 sm:py-5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                常规大班补习 vs 瀚海 IB 分层双规划
              </h3>
            </div>

            {/* 手机端：每个维度一张卡片，上下对比，免去左右滑动 */}
            <div className="md:hidden divide-y divide-[#0F2744]/8">
              {siteConfig.comparisonRows.map((row) => (
                <div key={row.dimension} className="px-5 py-5 space-y-3">
                  <div className="font-bold text-[#0F2744]">
                    {row.dimension}
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-[#FAF8F4] p-3 text-[14.5px] text-[#646464]">
                    <XCircle
                      strokeWidth={2.2}
                      className="h-6 w-6 text-rose-600 fill-rose-50 shrink-0 mt-0.5"
                    />
                    <span>
                      <span className="block text-xs font-semibold text-[#8A8A8A]">
                        常规大班补习
                      </span>
                      {row.traditional}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-[#14532D]/[0.05] p-3 text-[14.5px] font-medium text-[#181818]">
                    <CheckCircle2
                      strokeWidth={2.2}
                      className="h-6 w-6 text-[#14532D] shrink-0 mt-0.5"
                    />
                    <span>
                      <span className="block text-xs font-bold text-[#14532D]">
                        瀚海 IB 分层体系
                      </span>
                      {row.hanhai}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-[15px] border-collapse">
                <thead>
                  <tr className="border-b border-[#0F2744]/10 bg-[#FAF8F4]">
                    <th className="w-[18%] px-7 py-4 font-bold text-[#0F2744]">
                      核验维度
                    </th>
                    <th className="w-[38%] px-7 py-4 font-semibold text-[#646464]">
                      常规大班补习
                    </th>
                    <th className="w-[44%] px-7 py-4 font-bold text-[#14532D] bg-[#14532D]/[0.05]">
                      瀚海 IB 分层体系
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F2744]/8">
                  {siteConfig.comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="px-7 py-5 font-bold text-[#0F2744] whitespace-nowrap">
                        {row.dimension}
                      </td>
                      <td className="px-7 py-5 text-[#646464]">
                        <div className="flex items-start gap-3">
                          <XCircle
                            strokeWidth={2.2}
                            className="h-6 w-6 text-rose-600 fill-rose-50 shrink-0 mt-0.5"
                          />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                      <td className="px-7 py-5 font-medium text-[#181818] bg-[#14532D]/[0.04]">
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            strokeWidth={2.2}
                            className="h-6 w-6 text-[#14532D] shrink-0 mt-0.5"
                          />
                          <span>{row.hanhai}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. 最新 IB 备考观察文章 */}
        {latestArticles.length > 0 ? (
          <section className="border-t border-[#0F2744]/10 bg-[#F3EFE7]/65 py-14 md:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div
                data-reveal
                className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                    IB Insights
                  </span>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
                    IB 选课、提分与深圳校情观察
                  </h2>
                </div>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0F2744] hover:text-[#14532D]"
                >
                  浏览全部文章
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {latestArticles.map((art) => {
                  const topic = siteConfig.topics.find(
                    (t) => t.slug === art.topicSlug,
                  );
                  return (
                    <Link
                      key={art.id}
                      data-reveal
                      href={`/articles/${art.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white hover:shadow-md hover:border-[#14532D]/40 transition-all"
                    >
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-[#0F2744]/5">
                        {art.coverImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={art.coverImage}
                            alt={art.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[#0F2744]/30">
                            <BookOpen className="h-10 w-10" />
                          </div>
                        )}
                        {topic ? (
                          <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0F2744]/85 px-3 py-1 text-xs font-semibold text-white">
                            {topic.name}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="text-xs text-[#646464]">
                            {
                              new Date(art.publishedAt)
                                .toISOString()
                                .split("T")[0]
                            }
                          </div>
                          <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#0F2744] group-hover:text-[#14532D] line-clamp-2">
                            {art.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#555555] line-clamp-2">
                            {art.summary}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-[#0F2744]/8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D]">
                          阅读全文
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        {/* 7. 首页常见问题 FAQ（大字折叠手风琴） */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
          <div
            data-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                FAQ
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2744]">
                IB 常见问答
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#555555]">
                整理自深港 IB 家庭最高频的选课、提分与 GPA 换算疑问。
              </p>
              <div className="pt-2">
                <a
                  href={siteConfig.brand.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2744] px-5 py-3 text-sm font-semibold text-[#0F2744] hover:bg-[#0F2744] hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {siteConfig.brand.phone}
                </a>
              </div>
              <div className="mt-5 flex w-full max-w-sm items-center justify-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/customer-wechat.jpg"
                  alt="瀚海国际教育客服微信二维码"
                  loading="lazy"
                  className="h-36 w-36 rounded-2xl bg-white object-cover p-2 shadow-[0_8px_24px_-14px_rgba(15,39,68,0.4)] sm:h-40 sm:w-40"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={siteConfig.faqs} />
            </div>
          </div>
        </section>

        {/* 8. 深港五大直营校区（2大+3小对称布局） */}
        <section
          id="consult"
          className="navy-luxury-bg py-14 md:py-20 text-white"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <div
              data-reveal
              className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  5 Direct Campuses
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                  深港五大直营校区 · 预约 1 对 1 测评
                </h2>
              </div>

              <a
                href={siteConfig.brand.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B45309] px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#9A3412] transition-colors shadow-lg shrink-0"
              >
                <Phone className="h-4 w-4" />
                拨打 {siteConfig.brand.phone}
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
              {featuredCampuses.map((campus) => (
                <div
                  key={campus.id}
                  data-reveal
                  className="md:col-span-3 rounded-2xl border border-amber-300/25 bg-white/[0.07] p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif text-xl font-bold text-white">
                      {campus.name}
                    </span>
                    <span className="rounded-full bg-amber-400/20 border border-amber-300/30 px-3 py-1 text-xs font-semibold text-amber-200">
                      {campus.tag}
                    </span>
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-[15px] text-white/80 leading-relaxed">
                    <MapPin className="h-4 w-4 shrink-0 mt-1 text-amber-300" />
                    <span>{campus.address}</span>
                  </p>
                </div>
              ))}

              {otherCampuses.map((campus) => (
                <div
                  key={campus.id}
                  data-reveal
                  className="md:col-span-2 rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif text-lg font-bold text-white">
                      {campus.name}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/80">
                      {campus.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 flex items-start gap-1.5 text-sm text-white/75 leading-relaxed">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-300/85" />
                    <span>{campus.address}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </HomeScrollReveal>

      <EditorialFooter />
    </>
  );
}
