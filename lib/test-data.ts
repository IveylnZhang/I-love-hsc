export interface Question {
  id: number
  category: "M" | "N" | "P"
  categoryName: string
  categoryIcon: string
  question: string
  options: {
    label: string
    text: string
    score: number
  }[]
}

export const questions: Question[] = [
  {
    id: 1,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "你提前得知一个重要决定的走向，这个信息如果公开，很多人都会调整策略。此刻你更可能：",
    options: [
      { label: "A", text: "觉得不公平，选择提醒相关的人", score: 0 },
      { label: "B", text: "保持沉默，等事情自然发生", score: 1 },
      { label: "C", text: "只告诉对你有利的人", score: 2 },
      { label: "D", text: "利用信息差为自己铺路", score: 3 }
    ]
  },
  {
    id: 2,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "你发现一个人非常信任你，甚至在关键判断上依赖你的意见。你内心更接近的想法是：",
    options: [
      { label: "A", text: "有责任感，不能误导他", score: 0 },
      { label: "B", text: "有点压力，想保持距离", score: 1 },
      { label: "C", text: "这段信任在某些时候会很有用", score: 2 },
      { label: "D", text: "这意味着你掌握了主动权", score: 3 }
    ]
  },
  {
    id: 3,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "在一次竞争中，你可以用一个不完全真实但无法被证伪的说法取得优势。你会：",
    options: [
      { label: "A", text: "放弃这个选择", score: 0 },
      { label: "B", text: "犹豫很久", score: 1 },
      { label: "C", text: "视情况使用", score: 2 },
      { label: "D", text: "几乎不会迟疑", score: 3 }
    ]
  },
  {
    id: 4,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "当你意识到自己已经占据上风，你通常会：",
    options: [
      { label: "A", text: "开始放缓节奏", score: 0 },
      { label: "B", text: "维持现状", score: 1 },
      { label: "C", text: "继续扩大优势", score: 2 },
      { label: "D", text: "迅速锁死局面", score: 3 }
    ]
  },
  {
    id: 5,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "如果你发现讲真话会明显削弱你的话语权，你更可能：",
    options: [
      { label: "A", text: "仍然选择坦诚", score: 0 },
      { label: "B", text: "少说一些", score: 1 },
      { label: "C", text: "换一种说法", score: 2 },
      { label: "D", text: "直接设计表达", score: 3 }
    ]
  },
  {
    id: 6,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "你如何看待人情关系：",
    options: [
      { label: "A", text: "情感连接本身很重要", score: 0 },
      { label: "B", text: "是彼此照应的方式", score: 1 },
      { label: "C", text: "是潜在资源网络", score: 2 },
      { label: "D", text: "是可以被调度的筹码", score: 3 }
    ]
  },
  {
    id: 7,
    category: "M",
    categoryName: "马基雅维利主义",
    categoryIcon: "🧠",
    question: "你更认同下面哪句话：",
    options: [
      { label: "A", text: "赢得尊重比赢更重要", score: 0 },
      { label: "B", text: "两者同样重要", score: 1 },
      { label: "C", text: "输赢决定一切", score: 2 },
      { label: "D", text: "尊重往往来自胜者", score: 3 }
    ]
  },
  {
    id: 8,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "当你的付出没有被看见，你更真实的感受是：",
    options: [
      { label: "A", text: "能理解", score: 0 },
      { label: "B", text: "有点失落", score: 1 },
      { label: "C", text: "明显不甘", score: 2 },
      { label: "D", text: "感到被冒犯", score: 3 }
    ]
  },
  {
    id: 9,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "你内心更接近哪种想法：",
    options: [
      { label: "A", text: "每个人都有闪光点", score: 0 },
      { label: "B", text: "有些人确实更突出", score: 1 },
      { label: "C", text: "我属于少数那类人", score: 2 },
      { label: "D", text: "大多数人配不上我的标准", score: 3 }
    ]
  },
  {
    id: 10,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "当别人否定你时，你的第一反应往往是：",
    options: [
      { label: "A", text: "反思自己", score: 0 },
      { label: "B", text: "情绪波动但接受", score: 1 },
      { label: "C", text: "为自己辩护", score: 2 },
      { label: "D", text: "怀疑对方能力", score: 3 }
    ]
  },
  {
    id: 11,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "你希望别人如何评价你：",
    options: [
      { label: "A", text: "温和、可靠", score: 0 },
      { label: "B", text: "有想法", score: 1 },
      { label: "C", text: "出众、有分量", score: 2 },
      { label: "D", text: "不可忽视", score: 3 }
    ]
  },
  {
    id: 12,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "在群体中，你更常：",
    options: [
      { label: "A", text: "顺其自然", score: 0 },
      { label: "B", text: "适度表达", score: 1 },
      { label: "C", text: "主动争取存在感", score: 2 },
      { label: "D", text: "不自觉成为中心", score: 3 }
    ]
  },
  {
    id: 13,
    category: "N",
    categoryName: "自恋",
    categoryIcon: "👑",
    question: "当你失败时，你更难接受的是：",
    options: [
      { label: "A", text: "事情本身", score: 0 },
      { label: "B", text: "努力白费", score: 1 },
      { label: "C", text: "被别人超越", score: 2 },
      { label: "D", text: "被低估或忽视", score: 3 }
    ]
  },
  {
    id: 14,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "当身边的人情绪崩溃，而你内心毫无波动时，你会：",
    options: [
      { label: "A", text: "强迫自己共情", score: 0 },
      { label: "B", text: "礼貌安慰", score: 1 },
      { label: "C", text: "理性分析问题", score: 2 },
      { label: "D", text: "尽快结束对话", score: 3 }
    ]
  },
  {
    id: 15,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "你做重要决定时，最先考虑的是：",
    options: [
      { label: "A", text: "是否伤害他人", score: 0 },
      { label: "B", text: "是否违背原则", score: 1 },
      { label: "C", text: "成本与收益", score: 2 },
      { label: "D", text: "是否达成目标", score: 3 }
    ]
  },
  {
    id: 16,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "如果规则阻碍你获得明显好处，你更可能：",
    options: [
      { label: "A", text: "遵守规则", score: 0 },
      { label: "B", text: "纠结很久", score: 1 },
      { label: "C", text: "寻找灰色空间", score: 2 },
      { label: "D", text: "直接突破限制", score: 3 }
    ]
  },
  {
    id: 17,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "面对风险，你更接近：",
    options: [
      { label: "A", text: "本能回避", score: 0 },
      { label: "B", text: "谨慎评估", score: 1 },
      { label: "C", text: "接受不确定性", score: 2 },
      { label: "D", text: "对风险有兴奋感", score: 3 }
    ]
  },
  {
    id: 18,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "当一个无关紧要的人因你的决定受损，你会：",
    options: [
      { label: "A", text: "长期内疚", score: 0 },
      { label: "B", text: "感到不适", score: 1 },
      { label: "C", text: "很快说服自己", score: 2 },
      { label: "D", text: "几乎没有情绪", score: 3 }
    ]
  },
  {
    id: 19,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "你是否容易产生内疚感：",
    options: [
      { label: "A", text: "非常容易", score: 0 },
      { label: "B", text: "偶尔", score: 1 },
      { label: "C", text: "很少", score: 2 },
      { label: "D", text: "几乎没有", score: 3 }
    ]
  },
  {
    id: 20,
    category: "P",
    categoryName: "精神病态倾向",
    categoryIcon: "🧊",
    question: "如果你确信一件事永远不会被发现，也不会追责，你会：",
    options: [
      { label: "A", text: "依然遵守底线", score: 0 },
      { label: "B", text: "稍微调整原则", score: 1 },
      { label: "C", text: "根据收益决定", score: 2 },
      { label: "D", text: "把它当作机会", score: 3 }
    ]
  }
]

export interface ResultLevel {
  min: number
  max: number
  level: string
  title: string
  description: string
  traits: string[]
}

export const resultLevels: ResultLevel[] = [
  {
    min: 0,
    max: 20,
    level: "低",
    title: "光明守护者",
    description: "你的暗黑指数极低，内心保持着高度的道德感和同理心。你倾向于以真诚和善良对待他人，很少为了个人利益而操纵或利用他人。",
    traits: ["高度同理心", "强烈道德感", "真诚待人", "不擅权谋"]
  },
  {
    min: 21,
    max: 40,
    level: "中低",
    title: "灰色行者",
    description: "你具备一定的社会适应能力，能够在必要时保护自己的利益，但整体上仍然保持着较高的道德标准。你懂得人情世故，但不会过度利用。",
    traits: ["适度自我保护", "理性决策", "社会适应力强", "底线清晰"]
  },
  {
    min: 41,
    max: 60,
    level: "中",
    title: "暗影平衡者",
    description: "你在光明与黑暗之间保持着微妙的平衡。你能够在需要时展现强硬的一面，但也不失人性的温度。这种平衡使你在复杂环境中游刃有余。",
    traits: ["灵活应变", "策略思维", "情绪控制力", "目标导向"]
  },
  {
    min: 61,
    max: 80,
    level: "中高",
    title: "暗夜策士",
    description: "你具有较强的权力意识和策略思维，善于在复杂的人际关系中获取优势。你的冷静和理性有时可能让他人感到难以捉摸。",
    traits: ["权力敏感", "深谋远虑", "情感疏离", "结果导向"]
  },
  {
    min: 81,
    max: 100,
    level: "高",
    title: "深渊凝视者",
    description: "你的暗黑特质非常显著，具有强烈的自我中心、操控倾向和冷漠特质。你善于利用他人达成目的，对规则和道德约束持怀疑态度。",
    traits: ["极度自我中心", "高度操控性", "情感冷漠", "无视规则"]
  }
]

export interface ResultQuote {
  level: string
  quote: string
  author: string
}

export const resultQuotes: ResultQuote[] = [
  { level: "低", quote: "善良是一种选择，而你选择了最温暖的那条路。", author: "—— 你的内心" },
  { level: "中低", quote: "在黑暗中行走，却从未忘记光明的方向。", author: "—— 灰色哲学" },
  { level: "中", quote: "我既非天使，也非恶魔，我只是一个懂得生存的人。", author: "—— 暗影箴言" },
  { level: "中高", quote: "胜者书写历史，而我选择成为执笔者。", author: "—— 权力游戏" },
  { level: "高", quote: "当你凝视深渊时，深渊也在凝视你。", author: "—— 尼采" }
]

export interface CategoryDetail {
  category: "M" | "N" | "P"
  title: string
  subtitle: string
  lowDesc: string
  medDesc: string
  highDesc: string
  insight: string
}

export const categoryDetails: CategoryDetail[] = [
  {
    category: "M",
    title: "马基雅维利主义",
    subtitle: "权力与策略的艺术",
    lowDesc: "你相信真诚是最好的策略。在人际关系中，你倾向于坦诚相待，不善于也不屑于使用权术。这让你赢得了他人的信任，但有时也可能在竞争中处于劣势。",
    medDesc: "你懂得在适当的时候保护自己的利益，但不会主动操纵他人。你能够识别他人的策略，也知道如何应对，但更愿意以合作而非对抗的方式解决问题。",
    highDesc: "你是天生的策略家，善于洞察人心、布局谋划。你把人际关系视为一盘棋局，每一步都经过精心计算。对你而言，获得想要的结果比遵守规则更为重要。",
    insight: "马基雅维利主义者相信：目的可以证明手段的正当性。"
  },
  {
    category: "N",
    title: "自恋倾向",
    subtitle: "自我与优越感的光谱",
    lowDesc: "你对自我的评价较为谦逊客观，不会过分追求他人的关注和认可。你能够欣赏他人的优点，也能坦然接受批评。这种特质让你在人际关系中显得平和可亲。",
    medDesc: "你有健康的自尊心和适度的表现欲。你希望被认可，但不会为此不择手段。你能够在自我价值感和谦逊之间保持良好的平衡。",
    highDesc: "你对自我评价很高，渴望成为人群中的焦点。你相信自己是特别的，应该得到特殊的对待。当他人不认可你的价值时，你可能会感到愤怒或受伤。",
    insight: "适度的自恋是自信的基础，过度则成为与他人连接的障碍。"
  },
  {
    category: "P",
    title: "精神病态倾向",
    subtitle: "冷漠与结果导向的边界",
    lowDesc: "你拥有丰富的情感体验和强烈的同理心。他人的痛苦会让你感同身受，你很难对他人的困境无动于衷。这种特质让你成为一个温暖的存在。",
    medDesc: "你能够在理性与情感之间保持平衡。面对他人的情绪，你既不会过度卷入，也不会完全冷漠。你懂得在关心他人的同时保护自己的情绪边界。",
    highDesc: "你倾向于用理性和逻辑处理一切问题，包括人际关系。他人的情绪波动很难影响到你，你更关注事情的结果而非过程中的人情世故。",
    insight: "冷静是一把双刃剑：它让你在危机中保持清醒，也可能让你与他人的内心渐行渐远。"
  }
]

export function getResultQuote(level: string): ResultQuote {
  return resultQuotes.find(q => q.level === level) || resultQuotes[2]
}

export function getCategoryDetail(category: "M" | "N" | "P"): CategoryDetail {
  return categoryDetails.find(c => c.category === category) || categoryDetails[0]
}

export interface CategoryResult {
  category: "M" | "N" | "P"
  name: string
  icon: string
  fullName: string
  score: number
  maxScore: number
  percentage: number
  description: string
}

export function getCategoryDescriptions(category: "M" | "N" | "P", percentage: number): string {
  const descriptions = {
    M: {
      low: "你倾向于真诚对待他人，不擅长也不热衷于策略性的社交行为。",
      medium: "你具备一定的社交策略意识，能够在必要时保护自己的利益。",
      high: "你擅长洞察人心、布局谋划，善于利用信息和人际关系达成目标。"
    },
    N: {
      low: "你对自我评价较为客观，不过分追求关注和认可。",
      medium: "你有适度的自尊和表现欲，能够平衡自我与他人的需求。",
      high: "你对自我评价很高，渴望被认可和关注，难以接受批评。"
    },
    P: {
      low: "你富有同理心，关心他人感受，遵守社会规范。",
      medium: "你能够在理性与情感之间保持平衡，适度关心他人。",
      high: "你倾向于冷静理性地处理问题，对他人的情绪不太敏感。"
    }
  }

  if (percentage <= 33) return descriptions[category].low
  if (percentage <= 66) return descriptions[category].medium
  return descriptions[category].high
}
