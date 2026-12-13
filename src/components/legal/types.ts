/** Shared types for the legal-page content modules. */

export type LegalLang = "en" | "ru" | "vi";

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: Array<{ h: string; p: string[]; list?: string[] }>;
  note: string;
}
