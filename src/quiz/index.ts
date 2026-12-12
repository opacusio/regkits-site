import type { Jurisdiction, QuizDef } from "@/types";
import { EU_QUIZ } from "./eu";
import { RU_QUIZ } from "./ru";
import { VN_QUIZ } from "./vn";

/** One data-driven quiz definition per jurisdiction, rendered generically. */
export const QUIZZES: Record<Jurisdiction, QuizDef> = {
  eu: EU_QUIZ,
  vn: VN_QUIZ,
  ru: RU_QUIZ,
};
