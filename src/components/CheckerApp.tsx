"use client";

import { useCallback, useEffect, useState } from "react";
import { track } from "@/analytics";
import { DICTIONARIES } from "@/i18n";
import { QUIZZES } from "@/quiz";
import type { Jurisdiction, Lang, QuizOutcome, Step } from "@/types";
import Footer from "./Footer";
import Header from "./Header";
import ProjectsCards from "./ProjectsCards";
import Quiz from "./Quiz";
import Result from "./Result";
import StartScreen from "./StartScreen";
import StepIndicator from "./StepIndicator";

export default function CheckerApp({ initialLang = "en" }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [step, setStep] = useState<Step>("jurisdiction");
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [outcome, setOutcome] = useState<QuizOutcome | null>(null);

  const t = DICTIONARIES[lang];
  const quiz = jurisdiction ? QUIZZES[jurisdiction] : null;

  // Keep the document language in sync with the selected UI language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Scroll to the top whenever the funnel step changes.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const startQuiz = useCallback((j: Jurisdiction) => {
    setJurisdiction(j);
    setAnswers({});
    setQuestionIndex(0);
    setOutcome(null);
    setStep("quiz");
  }, []);

  const choose = useCallback(
    (optionId: string) => {
      if (!quiz) return;
      const questionId = quiz.questions[questionIndex].id;
      setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    },
    [quiz, questionIndex],
  );

  const back = useCallback(() => {
    if (questionIndex > 0) {
      setQuestionIndex((i) => i - 1);
    } else {
      setJurisdiction(null);
      setStep("jurisdiction");
    }
  }, [questionIndex]);

  const finish = useCallback(() => {
    if (!quiz || !jurisdiction) return;
    track("quiz_complete", { jurisdiction, lang });
    setOutcome(quiz.evaluate(answers));
    setStep("result");
  }, [quiz, answers, jurisdiction, lang]);

  const next = useCallback(() => {
    if (!quiz) return;
    if (questionIndex < quiz.questions.length - 1) {
      setQuestionIndex((i) => i + 1);
    } else {
      finish();
    }
  }, [quiz, questionIndex, finish]);

  const restart = useCallback(() => {
    setJurisdiction(null);
    setAnswers({});
    setQuestionIndex(0);
    setOutcome(null);
    setStep("jurisdiction");
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header t={t} lang={lang} onHome={restart} />
      {/* Project cross-links at the very top of every page: large cards on the
          start screen, a compact strip while the funnel is in progress. */}
      <ProjectsCards lang={lang} current="laws" variant={step === "jurisdiction" ? "large" : "compact"} />
      <main className="flex-1">
        {step !== "jurisdiction" && (
          <div className="border-b border-slate-100 bg-slate-50 px-4 py-4 sm:py-5">
            <StepIndicator t={t} step={step} />
          </div>
        )}
        {step === "jurisdiction" && <StartScreen t={t} lang={lang} onStart={startQuiz} />}
        {step === "quiz" && quiz && (
          <Quiz
            t={t}
            quiz={quiz}
            index={questionIndex}
            answers={answers}
            onChoose={choose}
            onBack={back}
            onNext={next}
          />
        )}
        {step === "result" && jurisdiction && outcome && (
          <Result
            t={t}
            lang={lang}
            jurisdiction={jurisdiction}
            outcome={outcome}
            onRestart={restart}
          />
        )}
      </main>
      <Footer t={t} />
    </div>
  );
}
