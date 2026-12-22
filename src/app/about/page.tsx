import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { EditorialHeader } from "@/themes/editorial/Header";
import { EditorialFooter } from "@/themes/editorial/Footer";

const { brand, campuses } = siteConfig;

export const metadata: Metadata = {
  title: "关于瀚海国际教育 · 教学团队与深港校区",
  description: `${brand.shortName}创立于 ${brand.foundingYear} 年。了解我们的 IB 教学团队、考点资质及深港直营校区。`,
};

export default function AboutPage() {
  return (
    <>
      <EditorialHeader />
      <main className="flex-1 bg-[#faf8f4] text-[#0f2744]">
        <section className="bg-[#102744] text-[#fffaf1]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-10 sm:py-12 lg:grid-cols-[4fr_6fr] lg:gap-16 lg:py-24">
            <div>
              <p className="mb-5 flex items-center gap-3 text-base text-[#e4cd9c]">
                <span aria-hidden="true" className="h-px w-9 bg-current" />
                创立于 {brand.foundingYear} 年
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">关于瀚海</h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90 md:text-xl">
                瀚海国际教育在深圳和香港开设教学中心，为 IB 学生提供学科辅导与升学规划。
              </p>
              <a href="#campuses" className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#e4cd9c]/60 px-6 py-3 font-medium hover:bg-white/10">
                查看校区 <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
            <figure>
              <Image src="/images/ib/01-teaching-team.webp" alt="瀚海国际教育教学团队合影" width={1400} height={640} priority sizes="(min-width: 1024px) 56vw, 100vw" className="block h-auto w-full rounded-sm" />
              <figcaption className="mt-3 text-base text-white/80">瀚海教学团队</figcaption>
            </figure>
          </div>
        </section>

        <section aria-label="教学与资质" className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-10 sm:py-12 md:grid-cols-3 md:py-16">
          {[
            ["13 年+", "核心师资教研经验"],
            ["58 枚", "2026 学年 IB 单科高分"],
            ["连续 4 年", "MAA 官方优秀考点（2022–2025）"],
          ].map(([value, label]) => (
            <div key={label} className="border-t border-[#bdb7a6] pt-5">
              <p className="font-serif text-4xl font-bold text-[#102744] md:text-5xl">{value}</p>
              <h2 className="mt-4 text-xl font-semibold">{label}</h2>
            </div>
          ))}
        </section>

        <section id="campuses" aria-labelledby="campus-title" className="scroll-mt-20 border-y border-[#dedbd2] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-10 sm:py-12 lg:py-16">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
              <h2 id="campus-title" className="text-3xl font-bold tracking-tight md:text-4xl">深港五大直营校区</h2>
              <a href={brand.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-[#102744] px-5 py-3 text-base font-medium text-white transition-colors hover:bg-[#21466c]">
                <Phone size={17} aria-hidden="true" /> 校区咨询 {brand.phone}
              </a>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.65fr_1fr_1fr] lg:gap-4">
              {campuses.map((campus) => campus.id === "campus-nanshan-dachong" ? (
                <li key={campus.id} className="relative isolate flex min-h-60 sm:min-h-72 items-end overflow-hidden rounded-2xl bg-[#102744] text-white sm:col-span-2 lg:col-span-1 lg:row-span-2">
                  <Image src="/images/ib/campus-room.webp" alt="瀚海教室内景" fill sizes="(min-width: 1024px) 44vw, 100vw" className="-z-20 object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#0a1e36] via-[#0a1e36]/45 to-transparent" />
                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{campus.name}</h3>
                    <p className="mt-3 max-w-sm text-base leading-relaxed">{campus.address}</p>
                  </div>
                </li>
              ) : (
                <li key={campus.id} className="rounded-2xl border border-[#dce4ed] bg-[#f3f6fa] p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[#102744]">
                    <MapPin size={18} aria-hidden="true" className="shrink-0" />
                    <h3 className="text-xl font-bold sm:text-2xl">{campus.name}</h3>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-[#46576b]">{campus.address.split("（")[0]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-10 sm:py-9">
          <div>
            <p className="text-lg font-semibold">{brand.fullName}</p>
            <p className="mt-1 break-all text-base text-[#506074]">统一社会信用代码 {brand.creditCode}</p>
          </div>
          <a href={brand.mainSiteUrl} className="inline-flex items-center gap-1.5 font-semibold text-[#102744] hover:underline">
            品牌官网 <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </main>
      <EditorialFooter compact />
    </>
  );
}
