import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { siteConfig } from "@/config/site.config";
import { buildSitewideJsonLd } from "@/lib/jsonld";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F4",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.site.url),
  title: {
    default: siteConfig.site.title,
    template: `%s | ${siteConfig.brand.shortName}`,
  },
  description: siteConfig.site.description,
  keywords: siteConfig.site.keywords,
  alternates: {
    canonical: siteConfig.site.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteConfig.site.url,
    siteName: siteConfig.site.name,
    title: siteConfig.site.title,
    description: siteConfig.site.description,
  },
  verification: {
    other: {
      ...(siteConfig.verification.baidu
        ? { "baidu-site-verification": siteConfig.verification.baidu }
        : {}),
      ...(siteConfig.verification.bing
        ? { "msvalidate.01": siteConfig.verification.bing }
        : {}),
      ...(siteConfig.verification.bytedance
        ? { "bytedance-verification-code": siteConfig.verification.bytedance }
        : {}),
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sitewideJsonLd = buildSitewideJsonLd();

  return (
    <html lang="zh-CN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sitewideJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#181818] antialiased">
        {children}

        {/* 统一站点统计归属（配置 baiduSiteId 或 ga4Id 后自动生效） */}
        {siteConfig.analytics.baiduSiteId ? (
          <Script id="baidu-analytics" strategy="afterInteractive">
            {`var _hmt = _hmt || [];(function(){var hm = document.createElement("script");hm.src = "https://hm.baidu.com/hm.js?${siteConfig.analytics.baiduSiteId}";var s = document.getElementsByTagName("script")[0];s.parentNode.insertBefore(hm, s);})();`}
          </Script>
        ) : null}
        {siteConfig.analytics.ga4Id ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.analytics.ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${siteConfig.analytics.ga4Id}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
