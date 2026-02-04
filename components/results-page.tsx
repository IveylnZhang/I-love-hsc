"use client";

import { motion } from "framer-motion";
import {
  questions,
  resultLevels,
  getResultQuote,
  getCategoryDetail,
  type CategoryResult,
} from "@/lib/test-data";

interface ResultsPageProps {
  answers: Record<number, number>;
  onRestart: () => void;
}

export function ResultsPage({ answers, onRestart }: ResultsPageProps) {
  const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
  const maxScore = 60;
  const percentage = Math.round((totalScore / maxScore) * 100);

  const resultLevel = resultLevels.find(
    (level) => percentage >= level.min && percentage <= level.max
  ) || resultLevels[0];

  const quote = getResultQuote(resultLevel.level);

  const categoryScores: CategoryResult[] = [
    {
      category: "M",
      name: "马基雅维利",
      icon: "M",
      fullName: "马基雅维利主义",
      score: 0,
      maxScore: 21,
      percentage: 0,
      description: "",
    },
    {
      category: "N",
      name: "自恋",
      icon: "N",
      fullName: "自恋倾向",
      score: 0,
      maxScore: 18,
      percentage: 0,
      description: "",
    },
    {
      category: "P",
      name: "冷漠",
      icon: "P",
      fullName: "精神病态倾向",
      score: 0,
      maxScore: 21,
      percentage: 0,
      description: "",
    },
  ];

  questions.forEach((q) => {
    const answer = answers[q.id] || 0;
    const category = categoryScores.find((c) => c.category === q.category);
    if (category) {
      category.score += answer;
    }
  });

  categoryScores.forEach((c) => {
    c.percentage = Math.round((c.score / c.maxScore) * 100);
    const detail = getCategoryDetail(c.category);
    if (c.percentage <= 33) c.description = detail.lowDesc;
    else if (c.percentage <= 66) c.description = detail.medDesc;
    else c.description = detail.highDesc;
  });

  const dominantCategory = [...categoryScores].sort((a, b) => b.percentage - a.percentage)[0];

  return (
    <div className="min-h-screen px-4 py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Decorative Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-primary/30" />
            <span className="text-primary/60 text-xs tracking-[0.4em] uppercase">Dark Triad Test</span>
            <div className="h-px w-12 bg-primary/30" />
          </div>
        </motion.div>

        {/* Main Result Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative bg-card border border-border overflow-hidden mb-6"
        >
          {/* Decorative Corner Elements */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-primary/20" />
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-primary/20" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-primary/20" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-primary/20" />
          
          <div className="p-8 md:p-10">
            {/* Title Section */}
            <div className="text-center mb-8">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-3"
              >
                你的暗黑人格类型
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl md:text-4xl font-light tracking-wide mb-4 text-balance"
              >
                {resultLevel.title}
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="w-20 h-px bg-primary mx-auto"
              />
            </div>

            {/* Score Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex justify-center mb-8"
            >
              <div className="relative w-40 h-40">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-secondary"
                  />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-primary"
                    strokeDasharray={440}
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 - (440 * percentage) / 100 }}
                    transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="text-4xl font-extralight text-foreground"
                  >
                    {percentage}
                  </motion.span>
                  <span className="text-muted-foreground text-xs tracking-wider">暗黑指数</span>
                </div>
              </div>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center mb-8 px-4"
            >
              <p className="text-foreground/90 text-base md:text-lg italic leading-relaxed mb-2 text-pretty">
                {`"${quote.quote}"`}
              </p>
              <p className="text-muted-foreground text-xs">{quote.author}</p>
            </motion.div>

            {/* Traits */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap justify-center gap-2 mb-8"
            >
              {resultLevel.traits.map((trait, index) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className="px-3 py-1.5 bg-secondary/50 text-secondary-foreground text-xs tracking-wide border border-border/50"
                >
                  {trait}
                </motion.span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-muted-foreground text-sm leading-relaxed text-center text-pretty"
            >
              {resultLevel.description}
            </motion.p>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mb-6"
        >
          <div className="text-center mb-6">
            <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase mb-2">三维分析</p>
            <h2 className="text-lg font-light text-foreground">暗黑三角</h2>
          </div>

          <div className="space-y-4">
            {categoryScores.map((category, index) => {
              const detail = getCategoryDetail(category.category);
              const isDominant = category.category === dominantCategory.category;
              
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 + index * 0.15 }}
                  className={`bg-card border ${isDominant ? 'border-primary/50' : 'border-border'} p-5 relative overflow-hidden`}
                >
                  {isDominant && (
                    <div className="absolute top-0 right-0 px-2 py-1 bg-primary/20 text-primary text-xs">
                      主导特质
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center bg-secondary border border-border text-foreground font-light text-lg">
                        {category.icon}
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{detail.title}</p>
                        <p className="text-xs text-muted-foreground">{detail.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-extralight text-primary">{category.percentage}</span>
                      <span className="text-muted-foreground text-xs ml-1">%</span>
                    </div>
                  </div>

                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden mb-4">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${category.percentage}%` }}
                      transition={{ delay: 1.6 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                    />
                  </div>

                  <p className="text-muted-foreground text-xs leading-relaxed mb-3">
                    {category.description}
                  </p>
                  
                  <p className="text-foreground/60 text-xs italic border-l-2 border-primary/30 pl-3">
                    {detail.insight}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Score Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="bg-card border border-border p-5 mb-6"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">测试总得分</span>
            <span className="text-foreground font-light">{totalScore} / {maxScore}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-muted-foreground">完成题数</span>
            <span className="text-foreground font-light">20 / 20</span>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          className="text-center mb-8"
        >
          <button
            onClick={onRestart}
            className="px-8 py-3 bg-primary text-primary-foreground text-sm tracking-wide transition-all duration-300 hover:bg-primary/90"
          >
            重新测试
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-border" />
            <span className="text-muted-foreground text-xs">Dark Triad Test</span>
            <div className="h-px w-8 bg-border" />
          </div>
          <p className="text-muted-foreground/60 text-xs leading-relaxed max-w-md mx-auto">
            本测试仅供娱乐和自我认知参考，不具有临床诊断意义。每个人都具有复杂多面的人格特质，请理性看待测试结果。
          </p>
        </motion.div>
      </div>
    </div>
  );
}
