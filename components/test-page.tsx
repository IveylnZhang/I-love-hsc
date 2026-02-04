"use client";

import { motion, AnimatePresence } from "framer-motion";
import { questions } from "@/lib/test-data";
import { Progress } from "@/components/ui/progress";

interface TestPageProps {
  currentQuestion: number;
  answers: Record<number, number>;
  onAnswer: (questionId: number, score: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onComplete: () => void;
}

export function TestPage({
  currentQuestion,
  answers,
  onAnswer,
  onNext,
  onPrev,
  onComplete,
}: TestPageProps) {
  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const hasAnswer = answers[question.id] !== undefined;
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 md:py-12">
      {/* Header */}
      <div className="max-w-2xl mx-auto w-full mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-muted-foreground text-sm tracking-wide">
            {question.categoryIcon} {question.categoryName}
          </span>
          <span className="text-muted-foreground text-sm">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-1 bg-secondary" />
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Question text */}
              <h2 className="text-xl md:text-2xl font-light leading-relaxed mb-10 text-balance">
                {question.question}
              </h2>

              {/* Options */}
              <div className="space-y-4">
                {question.options.map((option) => {
                  const isSelected = answers[question.id] === option.score;
                  return (
                    <motion.button
                      key={option.label}
                      onClick={() => onAnswer(question.id, option.score)}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-5 border transition-all duration-300 group ${
                        isSelected
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-card hover:border-primary/50 text-foreground"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center text-sm font-medium transition-colors ${
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground group-hover:bg-primary/20"
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="text-base leading-relaxed pt-1">
                          {option.text}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-2xl mx-auto w-full mt-8">
        <div className="flex items-center justify-between">
          <button
            onClick={onPrev}
            disabled={currentQuestion === 0}
            className="px-6 py-3 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            上一题
          </button>

          {isLastQuestion ? (
            <button
              onClick={onComplete}
              disabled={!hasAnswer}
              className="px-8 py-3 bg-primary text-primary-foreground font-medium transition-all duration-300 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              查看结果
            </button>
          ) : (
            <button
              onClick={onNext}
              disabled={!hasAnswer}
              className="px-8 py-3 bg-primary text-primary-foreground font-medium transition-all duration-300 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一题
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
