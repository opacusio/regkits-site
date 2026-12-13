/**
 * Indonesia flow — 6 questions. Facts (verified December 2026):
 * - PDP Law (Law No. 27 of 2022 on Personal Data Protection) — fully in force
 *   since 17.10.2024 after a two-year transition. Implementing Government
 *   Regulation No. 33 of 2026 (GR 33/2026) promulgated 16.07.2026, effective
 *   16.01.2027; it details lawful bases, DPIAs, DPOs, transfers, 72-hour
 *   breach notification (from certainty) and clarifies that fines (up to 2%
 *   of annual revenue) are computed on gross receipts. Extraterritorial.
 * - PDP Law Art. 10: right to object to solely automated decisions incl.
 *   profiling with legal or significant effects; Art. 34: DPIA duty.
 * - PSE registration for electronic system providers serving Indonesia
 *   (GR 71/2019 + Kominfo regulation) — enforced by blocking.
 * - No binding AI law yet: Komdigi Circular SE 9/2023 sets voluntary AI ethics
 *   principles.
 * - Result logic:
 *   - Personal data (Q3) yes AND automated decisions/profiling (Q5) yes ->
 *     "High-risk (PDP)".
 *   - Otherwise personal data or AI content (Q6) -> "Limited-risk".
 *   - Otherwise -> "Minimal risk".
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const ID_QUIZ: QuizDef = {
  id: "id",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "idUsers", options: ["yes", "no", "unsure"] },
    { id: "pdata", options: ["yes", "no"] },
    { id: "pse", options: ["yes", "plan", "no", "unknown"] },
    { id: "autoDecisions", options: ["yes", "no"] },
    { id: "aicontent", options: ["yes", "no"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.pdata === "yes" && a.autoDecisions === "yes"
        ? "high"
        : a.pdata === "yes" || a.aicontent === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "pdp", chip: "now", priority: a.pdata === "yes" },
    ];
    if (a.pse === "yes" || a.pse === "plan" || a.pse === "unknown") {
      obligations.push({ key: "pse", chip: "now", priority: a.pse === "unknown" });
    }
    if (a.pdata === "yes" && a.autoDecisions === "yes") {
      obligations.push({ key: "dpiadpo", chip: "now" });
    }
    if (a.autoDecisions === "yes") {
      obligations.push({ key: "adm", chip: "now" });
    }
    if (a.pdata === "yes") {
      obligations.push({ key: "breach", chip: "now" });
    }
    if (a.aicontent === "yes") {
      obligations.push({ key: "aiEthics", chip: "now" });
    }
    return { verdict, obligations };
  },
};
