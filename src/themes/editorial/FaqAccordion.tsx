"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/config/site.config";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="divide-y divide-[#0F2744]/10 rounded-2xl border border-[#0F2744]/12 bg-white shadow-[0_8px_30px_-15px_rgba(15,39,68,0.12)] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-start sm:items-center justify-between gap-3 sm:gap-4 px-5 py-5 sm:px-7 sm:py-6 text-left hover:bg-[#FAF8F4]/70 transition-colors cursor-pointer"
            >
              <div className="flex items-baseline gap-3 sm:gap-3.5">
                <span className="font-sans text-sm font-extrabold text-[#B45309] tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-serif text-[17px] sm:text-xl font-bold leading-snug text-[#0F2744]">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`mt-0.5 sm:mt-0 h-5 w-5 shrink-0 text-[#0F2744]/60 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#14532D]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-11 sm:px-7 sm:pb-6 sm:pl-14 text-[15px] sm:text-base leading-[1.85] text-[#3D3D3D]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
