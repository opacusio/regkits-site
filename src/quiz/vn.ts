/**
 * Vietnam flow — 6 questions. Result logic:
 * - Q4 (credit / employment / education / health / public services) yes -> "Likely High-Risk".
 * - Otherwise chatbots / AI content / deepfakes / recommendation (Q3) yes -> "Limited-Risk".
 * - Otherwise -> "Minimal Risk".
 * Obligations:
 * - AI Law 134/2025/QH15 risk classification: "Classify before launch" (applies now) for
 *   systems launched after 01.03.2026, "From 01.03.2027" grace-period chip for systems
 *   already operating before 01.03.2026. Skipped when the organisation does neither
 *   (Q1 = no).
 * - Chatbot disclosure and content labeling (when Q3 yes).
 * - DTI Law 71/2025/QH15 conformity (when Q4 yes).
 * - PDPL consent / assessments / data subject rights (when Q5 yes or unsure).
 * - PDPL explicit consent for sensitive data (when Q6 yes or unsure).
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const VN_QUIZ: QuizDef = {
  id: "vn",
  questions: [
    { id: "role", options: ["provide", "deploy", "both", "no"] },
    { id: "timing", options: ["before", "after"] },
    { id: "content", options: ["yes", "no"] },
    { id: "sensitiveArea", options: ["yes", "no"] },
    { id: "pdata", options: ["yes", "no", "unsure"] },
    { id: "sensitive", options: ["yes", "no", "unsure"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.sensitiveArea === "yes"
        ? "high"
        : a.content === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [];
    if (a.role !== "no") {
      if (a.timing === "after") {
        obligations.push({ key: "classifyNew", chip: "now" });
      } else {
        obligations.push({ key: "classifyExisting", chip: "from", chipDate: "01.03.2027" });
      }
    }
    if (a.content === "yes") {
      obligations.push({ key: "transparency", chip: "now" });
    }
    if (a.sensitiveArea === "yes") {
      obligations.push({ key: "dti", chip: "now" });
    }
    if (a.pdata === "yes" || a.pdata === "unsure") {
      obligations.push({ key: "pdpl", chip: "now" });
    }
    if (a.sensitive === "yes" || a.sensitive === "unsure") {
      obligations.push({ key: "sensitive", chip: "now" });
    }
    return { verdict, obligations };
  },
};
