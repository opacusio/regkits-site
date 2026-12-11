import { Check } from "lucide-react";
import type { Dictionary, Step } from "@/types";

interface StepIndicatorProps {
  t: Dictionary;
  step: Step;
}

const ORDER: Step[] = ["jurisdiction", "quiz", "result"];

export default function StepIndicator({ t, step }: StepIndicatorProps) {
  const currentIndex = ORDER.indexOf(step);
  const labels = [t.ui.steps.jurisdiction, t.ui.steps.quiz, t.ui.steps.result];

  return (
    <nav aria-label={t.ui.steps.jurisdiction} className="print-hide">
      <ol className="mx-auto flex max-w-2xl items-center justify-center gap-2 sm:gap-3">
        {ORDER.map((s, i) => {
          const done = i < currentIndex;
          const current = i === currentIndex;
          return (
            <li key={s} className="flex items-center gap-2 sm:gap-3">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`h-px w-6 sm:w-10 ${done ? "bg-navy-900" : "bg-slate-300"}`}
                />
              )}
              <span
                aria-current={current ? "step" : undefined}
                className="flex items-center gap-2"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    done
                      ? "bg-navy-900 text-white"
                      : current
                        ? "bg-amber-400 text-navy-950"
                        : "border border-slate-300 bg-white text-slate-400"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </span>
                <span
                  className={`text-xs font-semibold sm:text-sm ${
                    current ? "text-navy-900" : done ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  {labels[i]}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
