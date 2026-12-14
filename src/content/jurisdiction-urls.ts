import { LANGS, LANG_LABELS } from "@/i18n";
import type { JurisdictionPageData } from "@/components/JurisdictionPage";
import type { Jurisdiction, Lang } from "@/types";

/** One prerendered jurisdiction page: template data + SEO metadata. */
export interface JurisdictionPageFull {
  data: JurisdictionPageData;
  meta: { title: string; description: string };
}

/** Slugs of the per-jurisdiction SEO detail pages. */
export type JurisdictionSlug =
  | "eu-ai-act"
  | "us-ai-laws"
  | "243-fz"
  | "luat-ai-vn"
  | "korea-ai-act"
  | "japan-ai-act"
  | "uu-pdp"
  | "lgpd-brasil"
  | "mexico-datos";

/** Checker jurisdiction → detail page slug. */
export const JURISDICTION_SLUGS: Record<Jurisdiction, JurisdictionSlug> = {
  eu: "eu-ai-act",
  us: "us-ai-laws",
  ru: "243-fz",
  vn: "luat-ai-vn",
  kr: "korea-ai-act",
  jp: "japan-ai-act",
  id: "uu-pdp",
  br: "lgpd-brasil",
  mx: "mexico-datos",
};

/**
 * The language each LEGACY root URL serves. These pages existed before the
 * multi-language rollout (e.g. /243-fz is Russian, /luat-ai-vn is Vietnamese,
 * /eu-ai-act is English). They keep their URL and language — zero breakage —
 * while every other language lives under the locale prefix. New kits launched
 * with the multi-language setup follow the same convention: the root URL
 * serves the kit's home language.
 */
const LEGACY_LANG: Record<JurisdictionSlug, Lang> = {
  "eu-ai-act": "en",
  "us-ai-laws": "en",
  "243-fz": "ru",
  "luat-ai-vn": "vi",
  "korea-ai-act": "ko",
  "japan-ai-act": "ja",
  "uu-pdp": "id",
  "lgpd-brasil": "pt",
  "mexico-datos": "es",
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

/** "See also" links to the other jurisdictions, in the same language. */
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
    "us-ai-laws": {
      en: "US: State AI Laws (EN)",
      ru: "США: законы штатов об ИИ",
      vi: "Mỹ: luật AI của các bang",
      ko: "미국: 주별 AI 법률",
      ja: "米国：州AI法",
      id: "AS: Hukum AI negara bagian",
      es: "EE. UU.: leyes estatales de IA",
      pt: "EUA: leis estaduais de IA",
    },
    "korea-ai-act": {
      en: "Korea: AI Basic Act (EN)",
      ru: "Корея: AI Basic Act",
      vi: "Hàn Quốc: Luật AI cơ bản",
      ko: "한국: AI 기본법",
      ja: "韓国：AI基本法",
      id: "Korea: AI Basic Act",
      es: "Corea: Ley Básica de IA",
      pt: "Coreia: Lei Básica de IA",
    },
    "japan-ai-act": {
      en: "Japan: AI Promotion Act (EN)",
      ru: "Япония: закон о развитии ИИ",
      vi: "Nhật Bản: Luật xúc tiến AI",
      ko: "일본: AI 진흥법",
      ja: "日本：AI推進法",
      id: "Jepang: UU Promosi AI",
      es: "Japón: Ley de Fomento de la IA",
      pt: "Japão: Lei de Fomento da IA",
    },
    "uu-pdp": {
      en: "Indonesia: PDP Law (EN)",
      ru: "Индонезия: закон о данных PDP",
      vi: "Indonesia: Luật PDP",
      ko: "인도네시아: PDP법",
      ja: "インドネシア：PDP法",
      id: "Indonesia: UU PDP",
      es: "Indonesia: Ley PDP",
      pt: "Indonésia: Lei PDP",
    },
    "lgpd-brasil": {
      en: "Brazil: LGPD + AI bill (EN)",
      ru: "Бразилия: LGPD + закон об ИИ",
      vi: "Brazil: LGPD + dự luật AI",
      ko: "브라질: LGPD + AI 법안",
      ja: "ブラジル：LGPD＋AI法案",
      id: "Brasil: LGPD + RUU AI",
      es: "Brasil: LGPD + proyecto de IA",
      pt: "Brasil: LGPD + PL de IA",
    },
    "mexico-datos": {
      en: "Mexico: LFPDPPP 2025 (EN)",
      ru: "Мексика: LFPDPPP 2025",
      vi: "Mexico: LFPDPPP 2025",
      ko: "멕시코: LFPDPPP 2025",
      ja: "メキシコ：LFPDPPP 2025",
      id: "Meksiko: LFPDPPP 2025",
      es: "México: LFPDPPP 2025",
      pt: "México: LFPDPPP 2025",
    },
  };
  return (Object.keys(JURISDICTION_SLUGS) as Jurisdiction[])
    .map((j) => JURISDICTION_SLUGS[j])
    .filter((s) => s !== slug)
    .map((s) => ({ href: jurisdictionHref(s, lang), label: labels[s][lang] }));
}
