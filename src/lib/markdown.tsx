import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="prose-editorial max-w-none text-[#181818] leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-8 sm:mt-10 mb-4 font-serif text-xl sm:text-2xl font-bold text-[#0F2744] border-b border-[#181818]/12 pb-2">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 sm:mt-7 mb-3 font-serif text-lg sm:text-xl font-semibold text-[#0F2744]">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="my-4 text-[15.5px] sm:text-[16px] leading-[1.85] text-[#242424]">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="my-4 list-disc pl-6 space-y-2 text-[15.5px] text-[#242424]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-4 list-decimal pl-6 space-y-2 text-[15.5px] text-[#242424]">
              {children}
            </ol>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-4 border-[#14532D] bg-[#F2EEE6]/80 px-4 sm:px-5 py-3 text-[15px] text-[#181818] rounded-r-md">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-lg border border-[#181818]/15">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[#0F2744] text-[#FAF8F4]">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-3 sm:px-4 py-3 font-semibold whitespace-nowrap border-b border-white/15">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3 sm:px-4 py-3 border-b border-[#181818]/10 bg-white/70">{children}</td>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[#0F2744]">{children}</strong>
          ),
          img: ({ src, alt }) => (
            <figure className="my-6 overflow-hidden rounded-lg border border-[#181818]/10 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={typeof src === "string" ? src : ""}
                alt={alt || "瀚海国际教育 IB 课程配图"}
                loading="lazy"
                className="w-full h-auto max-h-[480px] object-cover"
              />
              {alt ? (
                <figcaption className="px-4 py-2 text-xs text-[#6A6A6A] bg-[#FAF8F4]">
                  {alt}
                </figcaption>
              ) : null}
            </figure>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-[#14532D] underline underline-offset-4 hover:text-[#9A3412]"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
