/**
 * Korea flow — 7 questions. Facts (verified December 2026):
 * - AI Basic Act (Framework Act on the Development of AI and the Establishment
 *   of a Trust Base, Law No. 20676) — promulgated 21.01.2025, in force
 *   22.01.2026. Extraterritorial: AI services outside Korea that affect users
 *   or markets in Korea.
 * - Result logic:
 *   - High-impact area (Q3) yes -> "High-impact AI likely" (Art. 32 duties:
 *     safety/reliability measures, meaningful explanation, user protection
 *     plan, human oversight, rights impact assessment).
 *   - Otherwise generative content (Q4) or chatbot (Q5) -> "Limited-risk
 *     (transparency & labeling)" (Art. 31: advance notice, AI-generated
 *     content labeling).
 *   - Otherwise -> "Minimal risk (good practice)".
 * - Obligations:
 *   - transparency/notice — chip "Applies now" (when generative content or
 *     chatbot).
 *   - labeling of AI-generated content — chip "Applies now" (generative
 *     content).
 *   - high-impact assessment & safety measures — chip "Applies now" (high-
 *     impact area).
 *   - domestic agent (국내대리인) for foreign businesses over thresholds
 *     (revenue > KRW 1T, AI revenue > KRW 10B, or > 1M average daily KR users)
 *     — chip "Applies now" (no KR office + KR users).
 *   - high-performance AI (>= 10^26 FLOPs) risk management — chip "Applies
 *     now" (when training large models).
 *   - fines up to KRW 30M; fines are imposed after a one-year grace period
 *     (from January 2027).
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const KR_QUIZ: QuizDef = {
  id: "kr",
  questions: [
    { id: "role", options: ["build", "deploy", "both", "unsure"] },
    { id: "krUsers", options: ["yes", "no", "unsure"] },
    { id: "highImpactArea", options: ["yes", "no"] },
    { id: "genContent", options: ["yes", "no"] },
    { id: "chatbots", options: ["yes", "no"] },
    { id: "noKrOffice", options: ["yes", "no"] },
    { id: "bigModel", options: ["yes", "no", "unsure"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.highImpactArea === "yes"
        ? "high"
        : a.genContent === "yes" || a.chatbots === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      {
        key: "notice",
        chip: "now",
        priority: a.genContent === "yes" || a.chatbots === "yes",
      },
      { key: "highImpact", chip: "now", priority: a.highImpactArea === "yes" },
    ];
    if (a.genContent === "yes") {
      obligations.push({ key: "labeling", chip: "now" });
    }
    if (a.noKrOffice === "yes" && a.krUsers !== "no") {
      obligations.push({ key: "agent", chip: "now", priority: true });
    }
    if (a.bigModel === "yes") {
      obligations.push({ key: "safety", chip: "now" });
    }
    return { verdict, obligations };
  },
};
