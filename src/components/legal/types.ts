/** Shared types for the legal-page content modules. */

export type LegalLang = "en" | "ru" | "vi" | "ko" | "ja" | "id" | "es" | "pt";

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: Array<{ h: string; p: string[]; list?: string[] }>;
  note: string;
}

/**
 * Bundle of the three legal docs in one language. One file per language
 * (src/components/legal/docs/{lang}.ts) so per-language translation work
 * never conflicts; the TERMS / PRIVACY / REFUND records merge them.
 */
export interface LegalDocsBundle {
  terms: LegalDoc;
  privacy: LegalDoc;
  refund: LegalDoc;
}
