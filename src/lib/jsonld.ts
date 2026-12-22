import { siteConfig, FaqItem } from "@/config/site.config";

export function buildSitewideJsonLd() {
  const baseUrl = siteConfig.site.url.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${baseUrl}/#organization`,
        name: siteConfig.brand.shortName,
        legalName: siteConfig.brand.fullName,
        url: baseUrl,
        sameAs: [siteConfig.brand.mainSiteUrl],
        logo: `${baseUrl}${siteConfig.brand.logo}`,
        foundingDate: siteConfig.brand.foundingYear,
        telephone: `+86-${siteConfig.brand.phone}`,
        taxID: siteConfig.brand.creditCode,
        areaServed: ["深圳市", "广州市", "香港"],
        address: {
          "@type": "PostalAddress",
          addressCountry: "CN",
          addressRegion: "广东省",
          addressLocality: "深圳市南山区",
          streetAddress: siteConfig.brand.hqAddress,
        },
        location: siteConfig.campuses.map((c) => ({
          "@id": `${baseUrl}/about#${c.id}`,
        })),
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "MAA 官方授权考点",
            description:
              "MAA 认证 AMC 官方优秀考点，2022–2025 连续四年获 School Certificate of Merit。",
            recognizedBy: {
              "@type": "Organization",
              name: "美国数学协会（MAA）",
            },
          },
        ],
      },
      ...siteConfig.campuses.map((c) => ({
        "@type": "Place",
        "@id": `${baseUrl}/about#${c.id}`,
        name: c.name,
        address: c.address,
      })),
      {
        "@type": "Course",
        "@id": `${baseUrl}/#course-ib`,
        name: "IB 国际文凭课程辅导（IBDP / MYP）",
        description:
          "面向 IBDP 在读及转轨 IB 体系学生，提供数学 AA/AI、物理、化学、生物、经济、中文 A 等 HL/SL 学科同步辅导、IA/EE/TOK 专项指导与统考冲刺。",
        educationalLevel: "高中 / 初中衔接",
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
        teaches: [
          "IB 数学 AA/AI (HL/SL)",
          "IB 物理 (HL/SL)",
          "IB 化学与生物",
          "IB 经济与商业管理",
          "IA 内部评估 / EE 拓展论文 / TOK 知识论",
        ],
      },
    ],
  };
}

export function buildFaqPageJsonLd(idUrl: string, faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${idUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: {
  title: string;
  summary: string;
  slug: string;
  keywords: string;
  publishedAt: Date;
  updatedAt: Date;
  faqs: FaqItem[];
}) {
  const baseUrl = siteConfig.site.url.replace(/\/$/, "");
  const articleUrl = `${baseUrl}/articles/${article.slug}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "首页", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "文章", item: `${baseUrl}/articles` },
        { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.summary,
      url: articleUrl,
      mainEntityOfPage: articleUrl,
      inLanguage: "zh-CN",
      datePublished: article.publishedAt.toISOString().split("T")[0],
      dateModified: article.updatedAt.toISOString().split("T")[0],
      author: {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: siteConfig.brand.shortName,
      },
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      keywords: article.keywords || siteConfig.site.keywords.join(", "),
    },
  ];

  if (article.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${articleUrl}#faq`,
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
