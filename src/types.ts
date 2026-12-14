/**
 * Supported UI languages. en/ru/vi ship full dictionaries (quiz, results,
 * chrome). ko/ja/id/es/pt are "landing-first" locales: the start-screen
 * landing (why / risks / coverage) is fully localized, while the checker UI
 * itself falls back to English (see DICTIONARIES in src/i18n.ts).
 */
export type Lang = "en" | "vi" | "ru" | "ko" | "ja" | "id" | "es" | "pt";

/**
 * Jurisdiction flows offered by the checker. Nine kits as of December 2026:
 * eu (EU AI Act), us (US state AI laws), vn (Vietnam AI Law + PDPL),
 * ru (Russia 243-FZ), kr (Korea AI Basic Act), jp (Japan AI Promotion Act
 * + APPI), id (Indonesia PDP Law), br (Brazil LGPD), mx (Mexico LFPDPPP).
 */
export type Jurisdiction =
  | "eu"
  | "us"
  | "vn"
  | "ru"
  | "kr"
  | "jp"
  | "id"
  | "br"
  | "mx";

/** Risk verdict levels, shared across jurisdictions. */
export type VerdictKey = "high" | "limited" | "minimal";

/** Status chip kinds for obligations. */
export type ChipKind = "now" | "from";

/** A single quiz question's localized text: question + option labels. */
export interface QText {
  text: string;
  options: Record<string, string>;
}

/** Localized quiz text for one jurisdiction. */
export interface JurisdictionQuizText {
  questions: Record<string, QText>;
}

/** Localized verdict text: display label + explanatory detail. */
export interface VerdictText {
  label: string;
  detail: string;
}

/** Localized obligation text. */
export interface ObligationText {
  title: string;
  desc: string;
}

/** Localized result-screen text for one jurisdiction. */
export interface JurisdictionResultText {
  intro: string;
  verdicts: Record<VerdictKey, VerdictText>;
  obligations: Record<string, ObligationText>;
  fines: { title: string; text: string };
  note: { title: string; text: string };
  steps: string[];
}

/** Shared UI chrome text (header, hero, cards, quiz shell, result shell, footer). */
export interface UiText {
  langLabel: string;
  free: string;
  hero: { badge: string; title: string; subtitle: string; trust: string };
  steps: { jurisdiction: string; quiz: string; result: string };
  jurisdictionCards: Record<
    Jurisdiction,
    { name: string; laws: string; desc: string; start: string; more: string }
  >;
  quiz: {
    progressOf: string;
    back: string;
    next: string;
    seeResults: string;
    selectHint: string;
  };
  result: {
    title: string;
    riskLevelLabel: string;
    meter: Record<VerdictKey, string>;
    obligationsTitle: string;
    stepsTitle: string;
    chipNow: string;
    chipFrom: string;
    priorityBadge: string;
    ctaTitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    restart: string;
    print: string;
    /** Paid tripwire offer card shown under next steps. */
    tripwire: { badge: string; title: string; text: string; btn: string };
    /** Opt-in email capture block (report + deadline calendar). */
    email: {
      title: string;
      placeholder: string;
      button: string;
      note: string;
      success: string;
      fallback: string;
    };
    /** Telegram digest teaser shown on the result screen. */
    telegram: string;
  };
  telegramLabel: string;
  footer: string;
}

/** Complete dictionary for one language. */
export interface Dictionary {
  ui: UiText;
  quiz: Record<Jurisdiction, JurisdictionQuizText>;
  results: Record<Jurisdiction, JurisdictionResultText>;
}

/** One question in a data-driven quiz definition (ids resolved via the dictionary). */
export interface QuizQuestionDef {
  id: string;
  options: readonly string[];
}

/** A computed obligation for the result screen. */
export interface ObligationResult {
  /** Key into Dictionary.results[jurisdiction].obligations. */
  key: string;
  chip: ChipKind;
  /** Required when chip === "from", e.g. "02.08.2027". */
  chipDate?: string;
  /** Marks the obligation as priority (highlighted chip). */
  priority?: boolean;
}

/** The outcome of evaluating a completed quiz. */
export interface QuizOutcome {
  verdict: VerdictKey;
  obligations: ObligationResult[];
}

/** Data-driven quiz definition per jurisdiction, rendered generically. */
export interface QuizDef {
  id: Jurisdiction;
  questions: readonly QuizQuestionDef[];
  evaluate: (answers: Record<string, string>) => QuizOutcome;
}

/** Application step of the funnel. */
export type Step = "jurisdiction" | "quiz" | "result";
