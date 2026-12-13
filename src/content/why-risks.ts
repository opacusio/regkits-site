import type { Lang } from "@/types";
import { WHY_RISKS_CORE } from "./why-risks-core";
import { ES, ID, JA, KO, PT } from "./why-risks-more";

export type { WhyRisksContent, WhyItem, RiskCard, CoverageRow } from "./why-risks-core";

/**
 * Fully localized start-screen landing content for every supported language.
 * en/ru/vi are hand-written; ko/ja/id/es/pt localize the landing while the
 * checker UI itself falls back to English.
 */
export const WHY_RISKS: Record<Lang, typeof WHY_RISKS_CORE.en> = {
  ...WHY_RISKS_CORE,
  ko: KO,
  ja: JA,
  id: ID,
  es: ES,
  pt: PT,
};
