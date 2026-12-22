import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const GROUP_IMAGES: Record<string, string> = {
  "Group 1": "/images/ib/groups/group1.jpg",
  "Group 2": "/images/editorial/hanhai-campus-light.webp",
  "Group 3": "/images/editorial/hanhai-hero-bg.webp",
  "Group 4": "/images/ib/groups/group4.jpg",
  "Group 5": "/images/ib/groups/group5.jpg",
  "Group 6": "/images/editorial/hanhai-optics-dark.webp",
};

const COMPACT_TAGS: Record<string, string[]> = {
  "Group 1": ["中文 A", "英文 A", "IO 口试 / HL Essay"],
  "Group 2": ["英文 B (HL/SL)", "法语 / 西语 B", "Ab Initio"],
  "Group 3": ["经济学", "商业管理", "心理学 / 历史"],
  "Group 4": ["物理 Physics", "化学 Chemistry", "生物 / CS"],
  "Group 5": ["Math AA HL/SL", "Math AI HL/SL"],
  "Group 6": ["视觉艺术 / 音乐", "或加选第 3/4 组学科"],
};

export function IbCurriculumExplorer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {siteConfig.ibSubjectGroups.map((group, idx) => {
        const imgSrc = GROUP_IMAGES[group.code] || "/images/ib/groups/group5.jpg";
        const tags = COMPACT_TAGS[group.code] || group.subjects.slice(0, 3);
        return (
          <div
            key={group.code}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#0F2744]/12 bg-white hover:border-[#14532D]/45 hover:shadow-[0_14px_36px_-18px_rgba(15,39,68,0.18)] transition-all"
          >
            {/* 顶部 16:9 学术视觉图 */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F3EFE7]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={`${group.shortName} - ${group.englishName}`}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#0F2744]/85 backdrop-blur-xs px-3 py-1 font-sans text-[11px] font-extrabold tracking-wide text-white tabular-nums">
                0{idx + 1} · {group.code}
              </span>
            </div>

            {/* 紧凑精致的文字区：去掉大块空隙 */}
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-bold text-[#0F2744] group-hover:text-[#14532D] transition-colors">
                  {group.shortName}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F2744]/35 group-hover:text-[#14532D] transition-colors" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {tags.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-md bg-[#FAF8F4] border border-[#0F2744]/8 px-2.5 py-1 text-xs font-medium text-[#0F2744]"
                  >
                    {sub}
                  </span>
                ))}
              </div>

              <p className="pt-2.5 border-t border-[#0F2744]/8 text-[13.5px] leading-relaxed text-[#4A4A4A] line-clamp-2">
                {group.hanhaiSupport}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
