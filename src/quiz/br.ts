/**
 * Brazil flow — 6 questions. Facts (verified December 2026):
 * - LGPD (Lei 13.709/2018) in force; ANPD enforces with sanctions since
 *   01.08.2021: fines up to 2% of revenue, capped at BRL 50 million per
 *   infraction. Art. 20: right to request review of decisions taken solely
 *   on automated processing of personal data.
 * - AI bill PL 2338/2023: approved by the Senate on 10.12.2024; as of
 *   November 2026 still in the Chamber of Deputies (special committee,
 *   awaiting the rapporteur's report). If enacted: risk-based rules,
 *   excessive-risk ban, national system (SIA) coordinated by the ANPD,
 *   penalties up to BRL 50M / 2% of turnover.
 * - ANPD already applies the LGPD to AI: in 2024 it restricted Meta's use of
 *   Brazilians' personal data for AI training on legal-basis grounds.
 * - Result logic:
 *   - Personal data (Q3) yes AND significant automated decisions (Q4) yes ->
 *     "High-risk (LGPD)".
 *   - Otherwise personal data, AI training (Q5) or AI content (Q6) ->
 *     "Limited-risk".
 *   - Otherwise -> "Minimal risk".
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const BR_QUIZ: QuizDef = {
  id: "br",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "brUsers", options: ["yes", "no", "unsure"] },
    { id: "pdata", options: ["yes", "no"] },
    { id: "autoDecisions", options: ["yes", "no"] },
    { id: "aitrain", options: ["yes", "no"] },
    { id: "aiRiskyArea", options: ["yes", "no"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.pdata === "yes" && a.autoDecisions === "yes"
        ? "high"
        : a.pdata === "yes" || a.aitrain === "yes" || a.aiRiskyArea === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "lgpd", chip: "now", priority: a.pdata === "yes" },
    ];
    if (a.autoDecisions === "yes") {
      obligations.push({ key: "review", chip: "now", priority: true });
    }
    if (a.aitrain === "yes") {
      obligations.push({ key: "train", chip: "now" });
    }
    if (a.aiRiskyArea === "yes" || a.pdata === "yes") {
      obligations.push({ key: "pl2338", chip: "now" });
    }
    obligations.push({ key: "anpd", chip: "now" });
    return { verdict, obligations };
  },
};
