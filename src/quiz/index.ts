/**
 * Quiz definitions per jurisdiction, rendered generically by <Quiz/>.
 * EU/VN/RU — original flows; KR/JP/ID/BR/MX — added December 2026;
 * US (state AI laws) — added in v1.1 (facts verified against primary
 * sources, see each file's header).
 */
import type { Jurisdiction, QuizDef } from "@/types";
import { EU_QUIZ } from "./eu";
import { US_QUIZ } from "./us";
import { RU_QUIZ } from "./ru";
import { VN_QUIZ } from "./vn";
import { KR_QUIZ } from "./kr";
import { JP_QUIZ } from "./jp";
import { ID_QUIZ } from "./id";
import { BR_QUIZ } from "./br";
import { MX_QUIZ } from "./mx";

export const QUIZZES: Record<Jurisdiction, QuizDef> = {
  eu: EU_QUIZ,
  us: US_QUIZ,
  vn: VN_QUIZ,
  ru: RU_QUIZ,
  kr: KR_QUIZ,
  jp: JP_QUIZ,
  id: ID_QUIZ,
  br: BR_QUIZ,
  mx: MX_QUIZ,
};
