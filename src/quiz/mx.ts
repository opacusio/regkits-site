/**
 * Mexico flow — 6 questions. Facts (verified December 2026):
 * - New LFPDPPP (Ley Federal de Protección de Datos Personales en Posesión de
 *   Sujetos Privados) — published in the DOF on 20.03.2025, in force from
 *   21.03.2025, replacing the 2010 law. INAI is dissolved; supervision and
 *   sanctions moved to the Secretaría Anticorrupción y Buen Gobierno.
 *   Administrative fines up to 320,000 UMA (about MX$36M), up to double for
 *   sensitive data; ARCO rights; right to oppose automated processing that
 *   produces legal or similarly significant effects (Art. 26); AI training on
 *   personal data must stay within the purposes of the privacy notice.
 * - No AI-specific law yet; the LFPDPPP does not define AI.
 * - Result logic:
 *   - Personal data (Q3) yes AND significant automated processing (Q4) yes ->
 *     "High-risk (LFPDPPP)".
 *   - Otherwise personal data or AI training/content -> "Limited-risk".
 *   - Otherwise -> "Minimal risk".
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const MX_QUIZ: QuizDef = {
  id: "mx",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "mxUsers", options: ["yes", "no", "unsure"] },
    { id: "pdata", options: ["yes", "no"] },
    { id: "autoDecisions", options: ["yes", "no"] },
    { id: "aitrain", options: ["yes", "no"] },
    { id: "notice", options: ["yes", "no"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.pdata === "yes" && a.autoDecisions === "yes"
        ? "high"
        : a.pdata === "yes" || a.aitrain === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "lfpdppp", chip: "now", priority: a.pdata === "yes" },
    ];
    if (a.autoDecisions === "yes") {
      obligations.push({ key: "adm", chip: "now", priority: true });
    }
    if (a.aitrain === "yes") {
      obligations.push({ key: "ainotice", chip: "now" });
    }
    if (a.pdata === "yes") {
      obligations.push({ key: "arco", chip: "now" });
    }
    obligations.push({ key: "regime", chip: "now" });
    return { verdict, obligations };
  },
};
