"use client";

import { useState } from "react";
import { CoverPage } from "@/components/cover-page";
import { TestPage } from "@/components/test-page";
import { ResultsPage } from "@/components/results-page";
import { questions } from "@/lib/test-data";

type PageState = "cover" | "test" | "results";

export default function DarkTriadTest() {
  const [pageState, setPageState] = useState<PageState>("cover");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleStart = () => {
    setPageState("test");
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (questionId: number, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleComplete = () => {
    setPageState("results");
  };

  const handleRestart = () => {
    setPageState("cover");
    setCurrentQuestion(0);
    setAnswers({});
  };

  return (
    <main className="min-h-screen bg-background">
      {pageState === "cover" && <CoverPage onStart={handleStart} />}
      {pageState === "test" && (
        <TestPage
          currentQuestion={currentQuestion}
          answers={answers}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrev={handlePrev}
          onComplete={handleComplete}
        />
      )}
      {pageState === "results" && (
        <ResultsPage answers={answers} onRestart={handleRestart} />
      )}
    </main>
  );
}
