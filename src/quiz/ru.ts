/**
 * Russia flow — 5 questions (asked in Russian per the source spec; translated for EN/VN UI).
 * Result logic (analogous to the EU/VN verdict taxonomy):
 * - Personal data processing (Q3) yes AND client-facing AI deployment (Q4) yes -> "Likely High-Risk".
 * - Otherwise AI content creation (Q2) yes or client-facing AI (Q4) yes -> "Limited-Risk (Transparency Required)".
 * - Otherwise -> "Minimal Risk".
 * Obligations:
 * - 152-FZ personal data duties — chip "Applies now" (when Q3 yes).
 * - 243-FZ Art. 9 AI content marking — chip "From 01.03.2027" (when Q2 yes).
 * - Experimental legal regimes (EPR) check — chip "Applies now" (when AI in use, planned,
 *   or planned client deployment).
 * - Staff AI training — recommended practice (always shown).
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const RU_QUIZ: QuizDef = {
  id: "ru",
  questions: [
    { id: "use", options: ["yes", "no", "plan"] },
    { id: "aicontent", options: ["yes", "no"] },
    { id: "pdata", options: ["yes", "no"] },
    { id: "deploy", options: ["yes", "no"] },
    { id: "epr", options: ["yes", "no", "unknown"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.pdata === "yes" && a.deploy === "yes"
        ? "high"
        : a.aicontent === "yes" || a.deploy === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [];
    if (a.pdata === "yes") {
      obligations.push({ key: "fz152", chip: "now" });
    }
    if (a.aicontent === "yes") {
      obligations.push({ key: "marking", chip: "from", chipDate: "01.03.2027" });
    }
    if (a.use === "yes" || a.use === "plan" || a.deploy === "yes") {
      obligations.push({ key: "epr", chip: "now" });
    }
    obligations.push({ key: "training", chip: "now" });
    return { verdict, obligations };
  },
};
