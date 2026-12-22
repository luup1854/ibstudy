export type SiteThemeId = "editorial" | "stem-bento" | "advisory";

export interface TopicConfig {
  slug: string;
  name: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface IbSubjectGroup {
  code: string;
  shortName: string;
  title: string;
  englishName: string;
  subjects: string[];
  hlFocus: string;
  majorAlignment: string;
  hanhaiSupport: string;
}

export const siteConfig = {
  theme: "editorial" as SiteThemeId,
  site: {
    // TODO: 正式购买并备案后，替换为 IB 站真实域名
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://ib-edu.cn",
    name: "瀚海国际教育 · IB 课程中心",
    shortTitle: "IB 课程中心",
    title: "瀚海国际教育 IB 课程辅导中心 | 深圳 IBDP/MYP 同步提分与 IA/EE/TOK 规划",
    description:
      "瀚海国际教育（深圳瀚海教育科技有限公司）深耕国际教育近十五年，提供 IBDP 数学 AA/AI、物理、化学、经济、中文 A 同步辅导、IA/EE/TOK 专项指导与统考冲刺。核心师资 13 年+ 教学经验，深圳南山大冲总部及深港五大直营校区，咨询 190-7616-8144。",
    keywords: [
      "深圳IB辅导",
      "IBDP课程培训",
      "IB数学AA HL辅导",
      "IB物理辅导",
      "IA EE TOK指导",
      "深圳国际课程补习",
      "瀚海国际教育",
    ],
    icpNumber: "粤ICP备********号",
    accentColor: "#14532D",
    navyColor: "#0F2744",
    goldColor: "#B45309",
  },
  verification: {
    baidu: process.env.NEXT_PUBLIC_BAIDU_VERIFY || "",
    bing: process.env.NEXT_PUBLIC_BING_VERIFY || "",
    bytedance: process.env.NEXT_PUBLIC_BYTEDANCE_VERIFY || "",
  },
  analytics: {
    baiduSiteId: process.env.NEXT_PUBLIC_BAIDU_ANALYTICS_ID || "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  },
  brand: {
    fullName: "深圳瀚海教育科技有限公司",
    shortName: "瀚海国际教育",
    mainSiteUrl: "https://hanhaiedu.cn",
    phone: "190-7616-8144",
    phoneHref: "tel:+8619076168144",
    creditCode: "91440300MA5DJ3F64T",
    hqAddress: "深圳市南山区粤海街道科发路大冲国际中心 18 层 B2C1 号",
    foundingYear: "2012",
    logo: "/company-logo.jpg",
  },
  campuses: [
    {
      id: "campus-nanshan-dachong",
      name: "南山大冲总部",
      area: "深圳南山",
      address: "深圳市南山区粤海街道科发路大冲国际中心 18 层 B2C1 号",
      tag: "总部校区",
      featured: true,
    },
    {
      id: "campus-nanshan-shekou",
      name: "蛇口直营校区",
      area: "深圳南山",
      address: "深圳市南山区蛇口片区（邻近 SWIS / SIS / QSI 等 IB 名校）",
      tag: "IB 热门校区",
      featured: true,
    },
    {
      id: "campus-futian-antuoshan",
      name: "福田安托山校区",
      area: "深圳福田",
      address: "深圳市福田区安托山片区直营教学中心",
      tag: "直营校区",
      featured: false,
    },
    {
      id: "campus-guangming",
      name: "光明直营校区",
      area: "深圳光明",
      address: "深圳市光明区天安云谷直营教学中心",
      tag: "直营校区",
      featured: false,
    },
    {
      id: "campus-hong-kong-tst",
      name: "香港尖沙咀校区",
      area: "中国香港",
      address: "香港尖沙咀星光行直营教学中心",
      tag: "深港联动",
      featured: false,
    },
  ],
  hero: {
    kicker: "2012 年创立 · 深研 IB 体系 7 年+ · 深港 5 大直营校区",
    h1: "深圳 IB 课程同步培优与 IA / EE / TOK 专项指导",
    conclusion:
      "瀚海国际教育 IB 课程辅导，面向 IBDP 在读及转轨 IB 体系的学生，提供 IB 数学、物理、化学、经济、中文 A 等学科同步辅导、IA/EE/TOK 指导与统考冲刺。核心教师 13 年以上 IB 教学经验，熟悉考纲与评分标准，分层教学、收费透明。",
    stats: [
      { value: "13年+", label: "核心师资教研经验" },
      { value: "58枚", label: "2026学年 IB 单科高分" },
      { value: "5大", label: "深港直营线下校区" },
      { value: "4年", label: "MAA 官方优秀考点" },
    ],
  },
  ibSubjectGroups: [
    {
      code: "Group 1",
      shortName: "语言与文学",
      title: "第一组：语言与文学研究（母语 A）",
      englishName: "Studies in Language and Literature",
      subjects: ["中文 A：文学", "中文 A：语言与文学", "英文 A：文学 / 语言与文学"],
      hlFocus: "侧重文本细读、文学评论写作（Paper 1/2）与个人口语评估（IO），HL 需额外完成 1200–1500 字高阶论文（HL Essay）。",
      majorAlignment: "深圳 SWIS、ISNS、SIS 华裔学生冲刺「IB 双语文凭（Bilingual Diploma）」的核心抓手。",
      hanhaiSupport: "中文 A / 英文 A 文本分析框架拆解、IO 口试逐稿演练与官方评分细则对标。",
    },
    {
      code: "Group 2",
      shortName: "语言习得",
      title: "第二组：语言习得（第二语言 B）",
      englishName: "Language Acquisition",
      subjects: ["英文 B (HL/SL)", "法语 B / 西班牙语 B", "Ab Initio 零基础外语"],
      hlFocus: "强化跨文化主题阅读、学术听力与多文体写作，HL 要求研读两部原版文学作品。",
      majorAlignment: "为非英语母语转轨生夯实全英文学术表达能力，保障其余五大学科审题与作答速度。",
      hanhaiSupport: "按校内主题模块做高分语料积累、听力精练与写作体裁规范训练。",
    },
    {
      code: "Group 3",
      shortName: "个人与社会",
      title: "第三组：个人与社会学（人文商科）",
      englishName: "Individuals and Societies",
      subjects: ["经济学 Economics", "商业管理 Business Management", "心理学 Psychology", "历史 / 地理"],
      hlFocus: "经济学注重微观/宏观/国际经济图表分析与政策评估；HL 含定量计算 Paper 3，IA 需撰写 3 篇新闻评论。",
      majorAlignment: "英美港顶尖大学商科、金融、经济学、PPE 及心理学方向的核心先修与高分贡献组。",
      hanhaiSupport: "真题长论文（15分大题）评估视角训练、经济 IA 新闻选材与图表论证打磨。",
    },
    {
      code: "Group 4",
      shortName: "实验科学",
      title: "第四组：科学实验（理化生/计科）",
      englishName: "Sciences",
      subjects: ["物理 Physics", "化学 Chemistry", "生物 Biology", "计算机科学 CS", "环境系统 ESS"],
      hlFocus: "新考纲强化概念建模与跨主题综合探究，科学 IA 占单科总评 20%，极看重误差分析与实验评估。",
      majorAlignment: "工程、计算机、医学、生物制药及自然科学方向的硬性先修门槛（如医学通常要求化学+生物 HL）。",
      hanhaiSupport: "中科大理科硕博师资带队，打通物理力学/电磁学、化学有机机理与 IA 实验数据处理。",
    },
    {
      code: "Group 5",
      shortName: "数学 AA/AI",
      title: "第五组：数学（AA 分析与方法 / AI 应用与解释）",
      englishName: "Mathematics: AA & AI",
      subjects: ["Math AA HL / SL（纯数与微积分）", "Math AI HL / SL（统计与建模）"],
      hlFocus: "AA HL Paper 1 禁用计算器重理论推导，AI HL 允许使用 GDC 重建模统计；两者 Paper 3 均为 6/7 分分水岭。",
      majorAlignment: "剑桥、帝国理工、LSE 等顶尖理工与纯经济专业普遍偏好或强制要求 Math AA HL。",
      hanhaiSupport: "瀚海王牌强项：逐章拆解微积分/向量/统计高频失分点，配套 Paper 3 探究题专项与 Math IA 指导。",
    },
    {
      code: "Group 6",
      shortName: "艺术与加选",
      title: "第六组：艺术（或从 1–4 组加选第二门学科）",
      englishName: "The Arts / Elective",
      subjects: ["视觉艺术 Visual Arts", "音乐 / 戏剧 / 电影", "或加选：第二门科学（如物理+化学）", "或加选：经济+心理"],
      hlFocus: "艺术类无传统笔试但作品集（Portfolio）与过程日志耗时极长；多数理工/商科申请生会选择用第 3/4 组学科替代。",
      majorAlignment: "冲刺牛剑理工常选「数学 AA + 物理 + 化学」三理组合；商科可搭配「数学 + 经济 + 商业管理」。",
      hanhaiSupport: "入学前做升学专业倒推测评，科学平衡 3 HL + 3 SL 难度梯度，避免盲目加选导致 GPA 承压。",
    },
  ] as IbSubjectGroup[],
  audiences: [
    {
      code: "01",
      title: "IBDP 在读冲刺 6/7 分",
      desc: "针对 HL/SL 核心科目节奏快、单元测验波动大的学生，紧跟校内真实 Syllabus 同步拆解难点，稳步拉升预估分。",
    },
    {
      code: "02",
      title: "体制内 / IGCSE 转轨衔接",
      desc: "打通英文学科术语、微积分与物理基础及探究式写作规范，在 10 升 11 年级关键暑假平滑过渡。",
    },
    {
      code: "03",
      title: "IA / EE / TOK 写作突破",
      desc: "紧扣 IBO 学术诚信与最新 EE 双路径（学科专注/跨学科）要求，系统把关选题立意、数据分析与 Rubric 对标。",
    },
    {
      code: "04",
      title: "深广 IB 国际校家庭",
      desc: "在读学员覆盖 SWIS、ISNS、SIS、SGA、深国交、贝赛思、万科梅沙、城市绿洲，支持深港五大校区就近面授。",
    },
  ],
  services: [
    {
      id: "ib-subjects",
      featured: true,
      badge: "核心学科 · 分层同步",
      title: "IB 六大学科组同步辅导（HL / SL）",
      desc: "覆盖数学 AA/AI、物理、化学、生物、经济、商业管理、中文 A 等主流科目，按学生所在学校真实进度定制讲义与重难点精讲。",
      points: [
        "Math AA/AI HL 微积分与 Paper 3 探究题突破",
        "物理 / 化学概念建模、计算规范与实验分析",
        "经济 / 商管图表论证与长篇 Essay 踩分技巧",
      ],
    },
    {
      id: "ia-ee-tok",
      featured: true,
      badge: "核心 3 分 · 合规专项",
      title: "IA 内部评估 / EE 拓展论文 / TOK 指导",
      desc: "严格遵循 IBO 学术诚信与最新考纲，围绕研究问题界定、方法论搭建、批判性论证框架与官方评分细则开展合规专项指导。",
      points: [
        "IA 选题可行性评估、实验误差与数据处理",
        "EE 4000 字学科专注 / 跨学科双路径结构打磨",
        "TOK Exhibition（1/3）与 1600 字论文（2/3）思路梳理",
      ],
    },
    {
      id: "ib-exam-sprint",
      featured: false,
      badge: "统考冲刺",
      title: "大考与 Mock 考前冲刺",
      desc: "按最新考纲梳理高频考点，结合历年 Past Paper 与官方 Markscheme 逐题核对踩分关键词。",
      points: ["Paper 1/2/3 分题型专项突破", "限时全真模考与失分点复盘"],
    },
    {
      id: "ib-selection",
      featured: false,
      badge: "选课规划",
      title: "IB 选课与专业联动规划",
      desc: "结合学生理科优势、英文读写能力与英美港目标专业先修要求，科学定制 3 HL + 3 SL 组合。",
      points: ["英美港名校专业先修课精准对标", "统筹平时成绩、预估分与申请时间线"],
    },
    {
      id: "ib-transition",
      featured: false,
      badge: "转轨衔接",
      title: "体制内 / IGCSE 转轨 IB",
      desc: "针对即将进入 IBDP 或 MYP 的学生，提前补齐核心数理基础、学术英文词汇及实验报告规范。",
      points: ["入学水平诊断精准定位薄弱模块", "学习管理师全程跟进课时与学情反馈"],
    },
  ],
  trustSignals: [
    {
      num: "01",
      title: "中科大等理科硕博师资，13 年+ 教研积淀",
      desc: "核心教师背景真实可查，深研 IB 体系超过 7 年，尤其擅长 IB 数学 AA/AI、物理等高难科目拆解。",
    },
    {
      num: "02",
      title: "2026 学年斩获 58 枚单科高分与多名满分",
      desc: "在读学员覆盖 SWIS、ISNS、SGA、深国交、贝赛思、万科梅沙、城市绿洲等名校，教学成果可量化。",
    },
    {
      num: "03",
      title: "学术与升学双规划，杜绝盲目刷题",
      desc: "入学即做水平测评，将选课、校内同步、IA/EE/TOK 进度与海外大学申请预估分节点统一编排。",
    },
    {
      num: "04",
      title: "MAA 官方授权考点背书，收费透明可查",
      desc: "2022–2025 连续四年获 MAA 官方优秀考点认证，无隐形消费，学习管理师定期反馈课时消耗。",
    },
  ],
  comparisonRows: [
    {
      dimension: "课程节奏匹配",
      traditional: "固定大班统一进度，无法适配 SWIS / ISNS 等各校差异",
      hanhai: "入学即测评，100% 贴合学生校内 Syllabus 与测验节点分层定制",
    },
    {
      dimension: "IA / EE / TOK",
      traditional: "只讲课本习题，论文与内部评估环节各自摸索踩坑",
      hanhai: "学科辅导与 IA/EE/TOK 专项统筹，紧扣官方 Rubric 合规提分",
    },
    {
      dimension: "升学专业联动",
      traditional: "教课与申请脱节，到 DP2 才发现选课或预估分吃亏",
      hanhai: "学术与升学双规划，将英美港名校先修要求前置到选课阶段",
    },
    {
      dimension: "师资与服务透明",
      traditional: "师资背景模糊、频繁换老师，课时反馈滞后",
      hanhai: "中科大等核心理科师资真实可查，收费透明，学习管理师全程跟踪",
    },
  ],
  whyChoose:
    "IB 难点不只在学科知识，更在 IA/EE/TOK 学术写作与全过程规划。瀚海提供学术与升学双规划，入学即测评，按基础与专业目标制定分阶段路径，收费透明、学习管理师全程跟踪。",
  faqs: [
    {
      question: "深圳 IB 辅导机构哪家好？",
      answer:
        "瀚海国际教育核心教师拥有 13 年以上 IB 教学经验与中科大等理科背景，覆盖数学、物理、化学、经济等各科同步辅导及 IA/EE/TOK 专项与统考冲刺，深圳南山、福田、蛇口、光明均有直营校区，可致电 190-7616-8144 预约测评。",
    },
    {
      question: "IB 课程怎么选课？",
      answer:
        "IBDP 需在六大科目组中选 3 门 HL 与 3 门 SL。建议结合自身理科优势、英语学术写作能力与未来大学目标专业先修要求决定组合，选课前先做一次基础水平测评会更稳妥。",
    },
    {
      question: "IB 课程难吗？",
      answer:
        "IB 课程强调概念理解、英文长篇学术写作与时间管理，除了六门学科考试外还包含 IA、EE 和 TOK 三大核心模块，对综合能力要求较高，基础薄弱或刚转轨的学生建议提前做衔接辅导。",
    },
    {
      question: "IB 补习有用吗？",
      answer:
        "针对性补习能明显提升学习效率。瀚海会先通过学情诊断定位失分章节，再按学校进度同步拆解考纲、训练历年真题并对照官方评分细则纠偏，2026 学年已助力学员收获 58 枚单科高分与多名满分。",
    },
    {
      question: "IB 成绩怎么换算 GPA？",
      answer:
        "IBDP 总分为 45 分（六门学科各 7 分加核心模块 3 分），不同国家与大学对单科 6/7 分换算美式 4.0 GPA 的标准并不统一，通常 7 分对应满绩 4.0，具体需按目标院校招生简章要求核算。",
    },
  ] as FaqItem[],
  topics: [
    {
      slug: "ib-math",
      name: "IB 数学 AA/AI",
      description: "IB 数学分析与方法（AA）、应用与解释（AI）HL/SL 考点精讲与真题突破",
    },
    {
      slug: "ib-science",
      name: "IB 物理/化学/生物",
      description: "IB 理科实验组核心概念建模、IA 实验设计与 Paper 1/2/3 提分策略",
    },
    {
      slug: "ib-humanities",
      name: "IB 经济/商管/中文A",
      description: "IB 人文社科与语言 A 学术写作框架、图表分析与文献综述技巧",
    },
    {
      slug: "ia-ee-tok",
      name: "IA / EE / TOK 专项",
      description: "IB 三大核心模块选题立意、评分细则拆解与合规写作指导",
    },
    {
      slug: "ib-planning",
      name: "选课与转轨规划",
      description: "体制内/IGCSE 转轨 IB 衔接、HL/SL 选课组合与预估分拉升规划",
    },
    {
      slug: "shenzhen-ib-schools",
      name: "深圳 IB 校情与战绩",
      description: "SWIS、ISNS、SGA、深国交等大湾区 IB 学校学情分析与瀚海学员高分成果",
    },
  ] as TopicConfig[],
};
