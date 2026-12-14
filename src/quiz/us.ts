/**
 * United States flow — 6 questions (state AI laws). Facts verified December
 * 2026 against primary sources (leg.colorado.gov, leginfo.ca.gov,
 * capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov DCWP; see the
 * SOURCES-Verification file in the US State AI Kit):
 * - Colorado SB 26-189 "ADMT Act" — signed 14.05.2026, repeals/re-enacts
 *   SB 24-205, effective 01.01.2027: covered ADMT that materially influences
 *   consequential decisions (education, employment, housing, financial/lending,
 *   insurance, healthcare, essential government services + differentiated
 *   pricing); developer documentation, point-of-interaction notice,
 *   plain-language disclosure within 30 days after an adverse outcome,
 *   3-year records, consumer rights to correct data and human review.
 *   AG enforcement via the Colorado Consumer Protection Act (deceptive trade
 *   practice), 60-day cure (before 01.01.2030), no new private right of action.
 *   HB 26-1263 Chatbot Safety Act — signed 01.07.2026, effective 01.01.2027.
 * - California: AB 2013 in force 01.01.2026 (training-data documentation);
 *   SB 942 (as moved by AB 853) effective 02.08.2026, expanded by SB 1000
 *   (signed 30.09.2026, effective immediately): provenance disclosures,
 *   detection/verification duties, licensee/platform duties 2027–2028,
 *   $5,000 per violation; CPPA ADMT duties from 01.01.2027; SB 243 chatbot
 *   duties from 01.01.2027; SB 53 frontier framework (>= 10^26 FLOP) in force.
 * - Texas TRAIGA (HB 149) — effective 01.01.2026: intent-based prohibitions,
 *   AG-exclusive enforcement, 60-day cure, $10,000–12,000 curable /
 *   $80,000–200,000 uncurable / $2,000–40,000 per day continuing violations.
 * - Utah SB 149 (Utah Code 13-75, 2025 amendments effective 07.05.2025):
 *   AI disclosure on request in consumer transactions; proactive disclosure
 *   for regulated occupations; penalties up to $2,500 per violation ($5,000
 *   for violating an AG order); repeal date extended to 01.07.2027 (SB 332).
 *   HB 452 (13-72a): mental-health chatbot disclosure + data limits.
 * - Illinois: BIPA (740 ILCS 14) — written consent, retention schedule,
 *   private right of action $1,000 negligent / $5,000 reckless-intentional,
 *   2024 amendment caps recovery at one per method; AIVIA (820 ILCS 42) —
 *   AI video interview notice/explanation/consent, deletion on request,
 *   IDHR demographic report; HB 3773 (Human Rights Act) effective 01.01.2026 —
 *   no AI use that discriminates in employment, notice duty, 4-year records.
 * - NYC LL 144 — AEDT duties since 05.07.2023: annual independent bias audit,
 *   published summary, candidate notice >= 10 business days before use,
 *   DCWP penalties $500 first / $500–1,500 subsequent (each day separate).
 *
 * Result logic:
 *   - biometrics / hiring tools / consequential decisions -> "High" (state
 *     duties with real money at stake: BIPA class actions, LL 144 audits,
 *     Colorado ADMT pack from 01.01.2027).
 *   - chatbots or AI-generated content -> "Limited" (transparency duties:
 *     Utah disclosure now, California provenance, Colorado chatbot act 2027).
 *   - otherwise -> "Minimal (good practice)".
 */
import type { ObligationResult, QuizDef, QuizOutcome, VerdictKey } from "@/types";

export const US_QUIZ: QuizDef = {
  id: "us",
  questions: [
    { id: "usUsers", options: ["yes", "no", "unsure"] },
    { id: "biometrics", options: ["yes", "no"] },
    { id: "hiring", options: ["yes", "no"] },
    { id: "consequential", options: ["yes", "no"] },
    { id: "chatbots", options: ["yes", "no"] },
    { id: "genContent", options: ["yes", "no", "unsure"] },
  ],
  evaluate: (a: Record<string, string>): QuizOutcome => {
    const verdict: VerdictKey =
      a.biometrics === "yes" || a.hiring === "yes" || a.consequential === "yes"
        ? "high"
        : a.chatbots === "yes" || a.genContent === "yes"
          ? "limited"
          : "minimal";

    const obligations: ObligationResult[] = [
      { key: "txScreen", chip: "now" },
    ];
    if (a.biometrics === "yes") {
      obligations.push({ key: "bipa", chip: "now", priority: true });
    }
    if (a.hiring === "yes") {
      obligations.push({ key: "aedt", chip: "now", priority: true });
      obligations.push({ key: "aivia", chip: "now" });
      obligations.push({ key: "il3773", chip: "now" });
    }
    if (a.consequential === "yes") {
      obligations.push({ key: "coAdmt", chip: "from", chipDate: "01.01.2027", priority: true });
      obligations.push({ key: "caAdmt", chip: "from", chipDate: "01.01.2027" });
    }
    if (a.chatbots === "yes") {
      obligations.push({ key: "utDisclosure", chip: "now" });
      obligations.push({ key: "chatbotSafety", chip: "from", chipDate: "01.01.2027" });
    }
    if (a.genContent === "yes") {
      obligations.push({ key: "caTransparency", chip: "now" });
      obligations.push({ key: "ab2013", chip: "now" });
    }
    return { verdict, obligations };
  },
};
