/**
 * Japan flow — 6 questions. Facts (verified December 2026):
 * - AI Promotion Act (Act on Promotion of Research and Development and
 *   Utilization of AI-related Technology, Act No. 74 of 2025) — passed
 *   28.05.2025, most provisions effective 04.06.2025. Innovation-first: no
 *   direct obligations and no penalties; businesses are asked to cooperate
 *   with government measures; the government can investigate significant
 *   rights infringements and respond (including publishing cases).
 * - APPI (Act on the Protection of Personal Information) fully applies to AI
 *   processing of personal data (PPC supervision, breach reporting,
 *   disclosure of retained data).
 * - Result logic:
 *   - Personal data (Q3) yes AND significant automated decisions (Q6) yes ->
 *     "Elevated (APPI focus)".
 *   - Otherwise generative content (Q4) or chatbots (Q5) -> "Limited-risk
 *     (soft transparency)".
 *   - Otherwise -> "Minimal risk".
 * - Obligations: cooperation duty under Act No. 74 (always), AI Guidelines for
 *   Business self-governance (when AI in use), APPI duties (personal data),
 *   soft transparency for generated content, monitoring of the Basic AI Plan
 *   and PPC guidance.
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const JP_QUIZ: QuizDef = {
  id: "jp",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "jpUsers", options: ["yes", "no", "unsure"] },
    { id: "pdata", options: ["yes", "no"] },
    { id: "genContent", options: ["yes", "no"] },
    { id: "chatbots", options: ["yes", "no"] },
    { id: "autoDecisions", options: ["yes", "no"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.pdata === "yes" && a.autoDecisions === "yes"
        ? "high"
        : a.genContent === "yes" || a.chatbots === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "act74", chip: "now" },
      { key: "guidelines", chip: "now", priority: a.jpUsers === "yes" },
    ];
    if (a.pdata === "yes") {
      obligations.push({ key: "appi", chip: "now", priority: a.autoDecisions === "yes" });
    }
    if (a.genContent === "yes" || a.chatbots === "yes") {
      obligations.push({ key: "transparency", chip: "now" });
    }
    return { verdict, obligations };
  },
};
