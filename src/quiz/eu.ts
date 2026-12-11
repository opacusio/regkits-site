/**
 * EU flow — 8 questions. Result logic per spec:
 * - Q4 (high-risk area) yes -> "Likely High-Risk (Annex III)".
 * - Otherwise chatbot (Q5) or AI content publishing (Q6) -> "Limited-Risk (Transparency Required)".
 * - Otherwise -> "Minimal Risk".
 * Obligations: Art. 4 literacy (always, priority when staff use AI), Art. 5 prohibited
 * practices check (always, priority when ML/high-risk relevant), Art. 50 transparency
 * (when chatbots or AI content), GPAI provider duties (when integrating third-party
 * GPAI models AND acting as provider).
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const EU_QUIZ: QuizDef = {
  id: "eu",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "ml", options: ["yes", "no", "unsure"] },
    { id: "euUsers", options: ["yes", "no", "unsure"] },
    { id: "highRiskArea", options: ["yes", "no"] },
    { id: "chatbots", options: ["yes", "no"] },
    { id: "content", options: ["yes", "no"] },
    { id: "staffUse", options: ["yes", "no"] },
    { id: "gpai", options: ["yes", "no", "unsure"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.highRiskArea === "yes"
        ? "high"
        : a.chatbots === "yes" || a.content === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "literacy", chip: "now", priority: a.staffUse === "yes" },
      { key: "prohibited", chip: "now", priority: a.ml === "yes" || a.highRiskArea === "yes" },
    ];
    if (a.chatbots === "yes" || a.content === "yes") {
      obligations.push({ key: "transparency", chip: "now" });
    }
    if (a.gpai === "yes" && (a.role === "build" || a.role === "both")) {
      obligations.push({ key: "gpai", chip: "now" });
    }
    return { verdict, obligations };
  },
};
