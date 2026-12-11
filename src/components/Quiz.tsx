"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { interpolate } from "@/i18n";
import type { Dictionary, QuizDef } from "@/types";

interface QuizProps {
  t: Dictionary;
  quiz: QuizDef;
  index: number;
  answers: Record<string, string>;
  onChoose: (optionId: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function Quiz({ t, quiz, index, answers, onChoose, onBack, onNext }: QuizProps) {
  const question = quiz.questions[index];
  const questionText = t.quiz[quiz.id].questions[question.id];
  const total = quiz.questions.length;
  const isLast = index === total - 1;
  const selected = answers[question.id];
  const progressText = interpolate(t.ui.quiz.progressOf, { n: String(index + 1), total: String(total) });
  const progressPercent = Math.round(((index + 1) / total) * 100);
  const nextLabel = isLast ? t.ui.quiz.seeResults : t.ui.quiz.next;

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-slate-500">{progressText}</p>
          <p className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900">
            {t.ui.jurisdictionCards[quiz.id].name}
          </p>
        </div>

        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
          aria-label={progressText}
        >
          <div
            className="h-full rounded-full bg-amber-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <h1
          id={`question-${question.id}`}
          className="mt-7 text-xl font-bold leading-snug text-navy-900 sm:text-2xl"
        >
          {questionText.text}
        </h1>

        <div
          role="radiogroup"
          aria-labelledby={`question-${question.id}`}
          aria-describedby={`hint-${question.id}`}
          className="mt-6 space-y-3"
        >
          {question.options.map((optionId) => {
            const checked = selected === optionId;
            return (
              <label
                key={optionId}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber-500 ${
                  checked
                    ? "border-navy-900 bg-navy-50 ring-1 ring-navy-900"
                    : "border-slate-200 bg-white hover:border-navy-300 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${quiz.id}-${question.id}`}
                  value={optionId}
                  checked={checked}
                  onChange={() => onChoose(optionId)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    checked ? "border-amber-500 bg-amber-500" : "border-slate-300 bg-white"
                  }`}
                >
                  {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span
                  className={`text-sm sm:text-[15px] ${
                    checked ? "font-semibold text-navy-900" : "text-slate-700"
                  }`}
                >
                  {questionText.options[optionId]}
                </span>
              </label>
            );
          })}
        </div>

        <p id={`hint-${question.id}`} className="mt-4 text-xs text-slate-400">
          {t.ui.quiz.selectHint}
        </p>

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.ui.quiz.back}
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!selected}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {nextLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
