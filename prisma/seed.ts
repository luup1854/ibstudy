import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 开启 SQLite WAL 模式以提升并发读写性能
  await prisma.$queryRawUnsafe("PRAGMA journal_mode = WAL;");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@hanhaiedu.cn";
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    throw new Error("请在 .env 中设置 ADMIN_PASSWORD 后再执行 seed");
  }
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash },
    create: {
      email: adminEmail,
      passwordHash,
      name: "瀚海教研管理员",
    },
  });

  const sampleArticles = [
    {
      title: "狂揽58枚单科高分！深圳SWIS/ISNS/SGA学子如何通过IB校内同步实现全面突破？",
      slug: "shenzhen-ib-58-high-scores-review",
      topicSlug: "shenzhen-ib-schools",
      summary:
        "2026学年瀚海IB校内同步课程已助力来自SWIS、ISNS、SGA等大湾区国际学校的学员斩获58枚单科HL 7分及以上高分。本文拆解高分背后的诊断、同步与评分细则核验体系。",
      coverImage: "/images/ib/02-honors-wall.webp",
      keywords: "深圳IB辅导, SWIS IB补习, ISNS IB同步课程, SGA IB高分, 瀚海国际教育",
      content: `在深圳深外国际部（SWIS）、深圳南山国际学校（ISNS）、SGA 等开设 IB 体系的学校就读，很多学生和家长在进入 DP1 或 MYP 高年级后会发现：**校内进度快、探究式作业多、平时单元测验直接关联申请预估分（Predicted Grade）**，稍有松懈就容易拉低总分。

2026 学年，瀚海国际教育 IB 教研团队通过“学情诊断 + 校内进度同步 + 官方 Markscheme 对标训练”，已助力在读学员斩获 **58 枚 IB 单科高分（HL 7 分及 MYP 8 分满分）**。

![瀚海国际教育 IB 教研团队与荣誉墙](/images/ib/02-honors-wall.webp)

## 一、 深圳 IB 学校常见的三大失分痛点

1. **校内节奏与教材跳跃**：不同学校（如 SWIS 与 ISNS）在数学 AA/AI、物理、化学的章节讲授顺序并不一致，市面上“一刀切”的大班课很难匹配孩子当下正在考的校内单元。
2. **听得懂但写不对踩分点**：IB 简答题与实验题极其看重英语术语规范与逻辑推导过程，学生算出了结果却因缺少关键步骤被扣分。
3. **IA 与统考压力扎堆**：DP1 下学期开始，IA 选题、EE 开题与校内 Mock 考试叠加，缺乏前置规划极易手忙脚乱。

## 二、 瀚海 IB 校内同步课程的三大核心方法

| 提分阶段 | 核心动作 | 解决的问题 |
| :--- | :--- | :--- |
| **1. 入学模块诊断** | 针对数学 AA/AI、物理等薄弱章节做精细化测评 | 精准定位知识断层，不花冤枉时间重复刷已掌握的内容 |
| **2. 1对1 / 分层同步** | 由 13 年+ 教研经验理科导师按校内 Syllabus 进度授课 | 紧跟学校测验与 Mock 节点，稳步拉升平时成绩与预估分 |
| **3. 真题与评分细则纠偏** | 结合历年 Past Paper 与官方 Markscheme 逐题打磨作答规范 | 彻底解决“会做但拿不到满分”的痛点 |

![深圳南山校区 IB 同步教学课堂](/images/ib/03-campus-room.webp)

## 三、 为什么家长倾向选择瀚海国际教育？

瀚海国际教育自 2012 年创立以来深耕国际教育近十五年，深研 IB 体系超过 7 年，核心教学团队具备中国科学技术大学等名校理科背景，坚持**“学术与升学双规划”**、透明收费与学习管理师全程跟踪。目前已在深圳南山大冲总部、福田安托山、蛇口、光明及香港尖沙咀设立五大直营校区，方便大湾区 IB 家庭就近面授。`,
      faqsJson: JSON.stringify([
        {
          question: "SWIS、ISNS 等不同学校的 IB 进度不一样，瀚海能匹配吗？",
          answer:
            "可以。瀚海入学前会先了解学生所在学校使用的教材与当前校内教学大纲（Syllabus）进度，按学校单元测试与期中期末节点定制同步方案，不会用统一模板强行套课。",
        },
        {
          question: "IB 校内同步辅导一般建议什么时候开始？",
          answer:
            "如果处于体制内或 IGCSE 转轨 IB 阶段，建议在 10 升 11 年级暑假提前衔接；若已在读 DP1/DP2 且近期单元测验波动较大，建议在下次大考前 4–6 周尽早做水平诊断与定向强化。",
        },
        {
          question: "怎么预约瀚海 IB 学科水平诊断？",
          answer:
            "可拨打统一咨询电话 190-7616-8144，预约到深圳南山大冲国际中心总部、蛇口、福田安托山或光明直营校区进行 1 对 1 学科水平评估。",
        },
      ]),
      status: "PUBLISHED",
    },
    {
      title: "IB 数学 AA HL 与 AI HL 怎么选？深圳国际校学生选课与冲 7 分全攻略",
      slug: "ib-math-aa-vs-ai-hl-selection-guide",
      topicSlug: "ib-math",
      summary:
        "IB 数学改革后分为 Analysis and Approaches (AA) 与 Applications and Interpretation (AI)。本文从知识侧重、大学专业申请要求及 IA 选题难度对比两门课程，帮深圳家庭科学定档。",
      coverImage: "/images/ib/campus-room.webp",
      keywords: "IB数学AA HL, IB数学AI HL, IB选课规划, 深圳IB数学辅导",
      content: `在 IBDP 六大学科组中，数学几乎是所有理工科、商科及经济方向申请者的必选核心。然而很多刚进入 DP 阶段的学生在 **Math AA（分析与方法）** 和 **Math AI（应用与解释）** 之间犹豫不决。

## 一、 Math AA 与 Math AI 的核心区别

| 对比维度 | Math AA（分析与方法） | Math AI（应用与解释） |
| :--- | :--- | :--- |
| **核心能力侧重** | 纯数推导、微积分理论、代数证明与抽象运算 | 数学建模、统计分布、矩阵图论与计算器（GDC）实操 |
| **Paper 1 特点** | **禁用计算器**，重考察扎实的计算功底 | **允许使用计算器**，重考察读题建模与数据解读 |
| **适配大学专业** | 数学、物理、计算机、工程、纯经济（尤其英国 G5/香港名校） | 商科、金融、生物、心理、环境科学及偏应用型社科 |

![瀚海 IB 数学教研与备考指导](/images/ib/campus-room.webp)

## 二、 选课与冲 7 分的三条实用建议

1. **先查目标大学专业先修课要求**：例如英国剑桥、帝国理工、LSE 等顶尖院校的工程、计算机、纯经济专业，明确偏好或强制要求 **Math AA HL**；如果盲目选了 AI HL，可能到申请季才发现受限。
2. **重视 Paper 3 探究题训练**：无论是 AA HL 还是 AI HL，Paper 3 都是区分 6 分和 7 分的关键分水岭，平时就需要做跨章节综合建模训练。
3. **Math IA 早定题、重过程反思**：Math IA 占比 20%，切忌选“过于简单的高中公式套用”或“超出掌控的大学复杂定理”，结合生活模型或物理/经济数据做扎实分析更容易拿高分。`,
      faqsJson: JSON.stringify([
        {
          question: "数学基础一般，冲刺英国前 20 商科可以选 Math AI HL 吗？",
          answer:
            "部分英国院校的纯商科和管理类专业接受 Math AI HL，但顶尖名校的量化金融或纯经济专业仍更看重 AA HL。建议先核对目标院校最新招生简章，再结合校内数学诊断结果定档。",
        },
        {
          question: "IB 数学 AA HL 平时考 5 分，有机会在大考前拉到 7 分吗？",
          answer:
            "有机会。5 分说明基础框架已具备，主要失分通常集中在微积分综合证明、Paper 1 无计算器运算失误以及 Paper 3 陌生情境拆解。通过专题强化和真题评分细则训练，提升空间非常明确。",
        },
      ]),
      status: "PUBLISHED",
    },
    {
      title: "IB 核心模块 IA / EE / TOK 怎么拿高分？避开 4 大常见扣分陷阱",
      slug: "ib-ia-ee-tok-high-score-guide",
      topicSlug: "ia-ee-tok",
      summary:
        "IBDP 总分 45 分中，EE 与 TOK 共同决定核心 3 分，各科 IA 则占单科总评 20%–25%。本文梳理深圳 IB 学生在选题、文献规范与 Rubric 对标中最容易踩的四个坑。",
      coverImage: "/images/editorial/jimmy-wu-lecture-01.webp",
      keywords: "IB IA指导, IB EE拓展论文, IB TOK知识论, 深圳IB论文辅导",
      content: `很多体制内转轨 IB 的学生单科刷题能力很强，但最终总分却卡在 **IA（内部评估）、EE（拓展论文）和 TOK（知识论）** 上——明明付出了几十个小时查资料，最终拿到的等级却不理想。

![瀚海国际教育名师课堂指导实景](/images/editorial/jimmy-wu-lecture-01.webp)

## 一、 最常见的 4 个扣分陷阱

1. **研究问题（RQ）过于宽泛**：例如写经济 IA 或历史 EE 时题目大而空，导致 4000 字写不深，无法满足官方 Rubric 对“深度批判性分析”的要求。
2. **数据与结论脱节**：物理、化学、生物 IA 中，只展示实验步骤却忽略了系统误差分析（Uncertainty & Error Analysis）和改进方案评估。
3. **TOK 写成“学科知识科普”**：TOK 考察的是“我们如何知道我们所知道的”（Knowledge Questions），而不是堆砌课本知识点。
4. **拖延到 DP2 秋季集中赶工**：9–10 月正是海外大学早申文书季，若 IA/EE 初稿没在暑期完成，极易双向崩盘。

## 二、 合规指导与提分节奏建议

瀚海国际教育严格遵守 IBO 学术诚信准则，绝不代写，而是由具备 13 年+ IB 教研经验的导师引导学生在 **选题评估、方法论梳理、结构逻辑优化与评分标准逐项核对** 四个环节打牢功底，把核心 3 分稳稳攥在手里。`,
      faqsJson: JSON.stringify([
        {
          question: "EE 和 TOK 拿不到满 3 分，对申请顶尖大学影响大吗？",
          answer:
            "影响较大。牛津、剑桥及美国藤校等顶尖院校在评估 42+ 总分申请者时，EE/TOK 的 A/B 等级是体现独立学术研究能力与英文批判性思维的重要信号。",
        },
        {
          question: "IB IA 指导一般什么时候介入最合适？",
          answer:
            "建议在 DP1 下学期学校刚布置 IA 选题时就介入把关研究问题（RQ）与实验/数据可行性，避免写到一半发现数据跑不通而推倒重来。",
        },
      ]),
      status: "PUBLISHED",
    },
  ];

  for (const article of sampleArticles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        topicSlug: article.topicSlug,
        summary: article.summary,
        content: article.content,
        coverImage: article.coverImage,
        keywords: article.keywords,
        faqsJson: article.faqsJson,
        status: article.status,
      },
      create: article,
    });
  }

  console.log("Seed completed: AdminUser + 3 IB sample articles.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
