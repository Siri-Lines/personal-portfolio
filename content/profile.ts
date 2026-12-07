import type { Experience } from "@/lib/types";

// Source: Sun_Rui_General_CV.pdf. Project experience is intentionally excluded.
// Display name is Siri throughout the site, per the owner's request.
export const profile = {
  name: { zh: "Siri", en: "Siri" },
  email: "2740584734@qq.com",
  phone: "+86 134 8635 2719",
  location: { zh: "上海", en: "Shanghai, China" },
  socialLinks: [] as { label: string; href: string }[],
};

export const experiences: Experience[] = [
  {
    id: "shou-education",
    organization: { zh: "上海海洋大学", en: "Shanghai Ocean University" },
    role: { zh: "海洋渔业科学与技术 · 本科在读", en: "Marine Fisheries Science and Technology · Undergraduate" },
    period: { zh: "2025.09 — 至今", en: "Sep 2025 — Present" },
    location: { zh: "上海", en: "Shanghai, China" },
    description: { zh: "以海洋渔业科学与技术为专业背景，保持跨学科学习兴趣，持续关注人工智能、金融市场、数字化产品与内容传播。", en: "Studying Marine Fisheries Science and Technology while pursuing interdisciplinary interests in AI, financial markets, digital products and content communication." },
    highlights: {
      zh: ["大学英语四级（CET-4）已通过", "接触 Python、C/C++，具备基础编程知识"],
      en: ["Passed College English Test Band 4 (CET-4)", "Foundational programming knowledge with exposure to Python and C/C++"],
    },
    technologies: ["Python", "C/C++", "CET-4"],
  },
  {
    id: "college-youth-league",
    organization: { zh: "学院团委", en: "College Youth League Committee" },
    role: { zh: "干事", en: "Committee Member" },
    period: { zh: "本科在读期间", en: "During undergraduate study" },
    description: { zh: "参与学院活动策划、宣传推广与现场执行，协助推进活动准备及落地。", en: "Participated in event planning, promotional communication and on-site execution for college activities." },
    highlights: {
      zh: ["配合团队进行沟通协调、进度跟进和任务落实"],
      en: ["Supported team coordination, progress tracking and task delivery"],
    },
  },
  {
    id: "market-research",
    organization: { zh: "个人实践", en: "Independent Practice" },
    role: { zh: "个人投资与市场研究", en: "Personal Investment & Market Research" },
    period: { zh: "持续进行", en: "Ongoing" },
    description: { zh: "具有 A 股、美股及加密资产市场的个人投资与交易经历，持续关注市场热点、公司动态、行业信息及投资者情绪。", en: "Personal investing and trading experience across A-shares, US equities and crypto assets, with ongoing attention to market themes, company developments, industry information and investor sentiment." },
    highlights: {
      zh: ["进行自主研究与复盘，主动搜集信息并梳理观点"],
      en: ["Conduct independent research and reviews, gathering information and structuring perspectives"],
    },
  },
  {
    id: "ai-robotics-program",
    organization: { zh: "Hong Kong Productivity Academy × UBTECH", en: "Hong Kong Productivity Academy × UBTECH" },
    role: { zh: "人工智能与机器人交流项目", en: "AI & Robotics Exchange Program" },
    period: { zh: "2026.01", en: "Jan 2026" },
    description: { zh: "参加联合组织的交流培训，接触机器人基础概念、实践实验及应用场景。", en: "Participated in joint exchange training covering fundamental robotics concepts, practical experiments and application scenarios." },
    highlights: {
      zh: ["通过交流与实践拓展对人工智能及机器人应用的认识"],
      en: ["Expanded understanding of AI and robotics applications through exchange and hands-on learning"],
    },
  },
  {
    id: "competitions",
    organization: { zh: "竞赛与团队实践", en: "Competitions & Team Activities" },
    role: { zh: "职业规划、编程与模拟联合国", en: "Career Planning, Programming & Model United Nations" },
    period: { zh: "既往经历", en: "Previous experience" },
    description: { zh: "参与团队竞赛与模拟联合国活动，在议题研究、资料整理、讨论和团队协作中积累实践经验。", en: "Participated in team competitions and Model United Nations, building practical experience in topic research, information synthesis, discussion and collaboration." },
    highlights: {
      zh: ["上海市职业规划分析大赛：两人团队参赛，获得校级二等奖", "编程竞赛：获得区级二等奖，并进入市级复赛"],
      en: ["Shanghai Career Planning Analysis Competition: university-level second prize as a two-person team", "Programming competition: district-level second prize and advancement to the municipal semifinal"],
    },
  },
];
