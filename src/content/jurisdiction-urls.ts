import { LANGS, LANG_LABELS } from "@/i18n";
import type { JurisdictionPageData } from "@/components/JurisdictionPage";
import type { Jurisdiction, Lang } from "@/types";

/** One prerendered jurisdiction page: template data + SEO metadata. */
export interface JurisdictionPageFull {
  data: JurisdictionPageData;
  meta: { title: string; description: string };
}

/** Slugs of the per-jurisdiction SEO detail pages. */
export type JurisdictionSlug = "eu-ai-act" | "243-fz" | "luat-ai-vn";

/** Checker jurisdiction → detail page slug. */
export const JURISDICTION_SLUGS: Record<Jurisdiction, JurisdictionSlug> = {
  eu: "eu-ai-act",
  ru: "243-fz",
  vn: "luat-ai-vn",
};

/**
 * The language each LEGACY root URL serves. These pages existed before the
 * multi-language rollout (e.g. /243-fz is Russian, /luat-ai-vn is Vietnamese,
 * /eu-ai-act is English). They keep their URL and language — zero breakage —
 * while every other language lives under the locale prefix.
 */
const LEGACY_LANG: Record<JurisdictionSlug, Lang> = {
  "eu-ai-act": "en",
  "243-fz": "ru",
  "luat-ai-vn": "vi",
};

/**
 * URL of the detail page for one jurisdiction in one language.
 * The legacy language keeps the root URL; all others get /{lang}/{slug}.
 * Example: jurisdictionHref("243-fz", "ko") = "/ko/243-fz",
 *          jurisdictionHref("243-fz", "ru") = "/243-fz" (legacy, stays).
 */
export function jurisdictionHref(slug: JurisdictionSlug, lang: Lang): string {
  return LEGACY_LANG[slug] === lang ? `/${slug}` : `/${lang}/${slug}`;
}

/** (lang, slug) pairs that are prerendered: all EXCEPT the legacy ones. */
export const LOCALIZED_SLUG_PAIRS: ReadonlyArray<{ lang: Lang; slug: JurisdictionSlug }> =
  LANGS.flatMap((lang) =>
    (Object.keys(JURISDICTION_SLUGS) as Jurisdiction[]).map((j) => JURISDICTION_SLUGS[j])
      .filter((slug) => LEGACY_LANG[slug] !== lang)
      .map((slug) => ({ lang, slug })),
  );

/**
 * Full hreflang cluster (all 8 languages, incl. the legacy root URL) for one
 * jurisdiction page — used in metadata.alternates.languages (absolute URLs).
 */
export function clusterLanguages(slug: JurisdictionSlug): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of LANGS) {
    out[lang] = jurisdictionHref(slug, lang);
  }
  return out;
}

/** Pill row for the on-page language switcher of a detail page. */
export function langVariants(slug: JurisdictionSlug, active: Lang): {
  lang: Lang;
  href: string;
  label: string;
  active: boolean;
}[] {
  return LANGS.map((lang) => ({
    lang,
    href: jurisdictionHref(slug, lang),
    label: LANG_LABELS[lang],
    active: lang === active,
  }));
}

/** "See also" links to the other two jurisdictions, in the same language. */
export function siblingJurisdictionLinks(slug: JurisdictionSlug, lang: Lang): {
  href: string;
  label: string;
}[] {
  const labels: Record<JurisdictionSlug, Record<Lang, string>> = {
    "eu-ai-act": {
      en: "EU AI Act (EN)",
      ru: "ЕС: EU AI Act",
      vi: "EU: Luật AI Act",
      ko: "EU: AI 법규",
      ja: "EU：AI規則",
      id: "Uni Eropa: AI Act",
      es: "UE: Reglamento de IA",
      pt: "UE: Regulamento de IA",
    },
    "243-fz": {
      en: "Russia: 243-FZ (EN)",
      ru: "Россия: 243-ФЗ",
      vi: "Nga: Luật 243-FZ",
      ko: "러시아: 243-FZ",
      ja: "ロシア：243-FZ",
      id: "Rusia: 243-FZ",
      es: "Rusia: 243-FZ",
      pt: "Rússia: 243-FZ",
    },
    "luat-ai-vn": {
      en: "Vietnam: AI Law 134/2025 (EN)",
      ru: "Вьетнам: закон об ИИ 134/2025",
      vi: "Việt Nam: Luật AI 134/2025",
      ko: "베트남: AI법 134/2025",
      ja: "ベトナム：AI法 134/2025",
      id: "Vietnam: UU AI 134/2025",
      es: "Vietnam: Ley de IA 134/2025",
      pt: "Vietname: Lei IA 134/2025",
    },
  };
  return (Object.keys(JURISDICTION_SLUGS) as Jurisdiction[])
    .map((j) => JURISDICTION_SLUGS[j])
    .filter((s) => s !== slug)
    .map((s) => ({ href: jurisdictionHref(s, lang), label: labels[s][lang] }));
}
