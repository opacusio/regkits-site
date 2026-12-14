import type { Metadata } from "next";
import JurisdictionPage from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import type { JurisdictionPageFull, JurisdictionSlug } from "@/content/jurisdiction-urls";
import { clusterLanguages, jurisdictionHref, langVariants, LOCALIZED_SLUG_PAIRS } from "@/content/jurisdiction-urls";
import type { Lang } from "@/types";

import en from "@/content/jurisdictions/en";
import ru from "@/content/jurisdictions/ru";
import vi from "@/content/jurisdictions/vi";
import ko from "@/content/jurisdictions/ko";
import ja from "@/content/jurisdictions/ja";
import id from "@/content/jurisdictions/id";
import es from "@/content/jurisdictions/es";
import pt from "@/content/jurisdictions/pt";

/**
 * Localized jurisdiction detail pages: /{lang}/{slug} for every (lang, slug)
 * pair EXCEPT the three legacy root URLs (/eu-ai-act = EN, /243-fz = RU,
 * /luat-ai-vn = VI), which stay as their own static routes. Static export
 * prerenders exactly the pairs listed in generateStaticParams; everything
 * else falls through to the 404 page.
 */

const MODULES: Record<Lang, Partial<Record<JurisdictionSlug, JurisdictionPageFull>>> = {
  en,
  ru,
  vi,
  ko,
  ja,
  id,
  es,
  pt,
};

const LANG_SET = new Set<string>(Object.keys(MODULES));
const SLUG_SET = new Set<string>([
  "eu-ai-act",
  "us-ai-laws",
  "243-fz",
  "luat-ai-vn",
  "korea-ai-act",
  "japan-ai-act",
  "uu-pdp",
  "lgpd-brasil",
  "mexico-datos",
]);

export function generateStaticParams(): { locale: string; slug: string }[] {
  return LOCALIZED_SLUG_PAIRS.map(({ lang, slug }) => ({ locale: lang, slug }));
}

function resolve(locale: string, slug: string) {
  if (!LANG_SET.has(locale) || !SLUG_SET.has(slug)) return undefined;
  return MODULES[locale as Lang][slug as JurisdictionSlug];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = resolve(locale, slug);
  if (!page) return {};

  const href = jurisdictionHref(slug as JurisdictionSlug, locale as Lang);
  const cluster = clusterLanguages(slug as JurisdictionSlug);
  const absolute = (path: string) => `${SITE_URL}${path}`;

  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: {
      canonical: absolute(href),
      languages: Object.fromEntries(
        Object.entries(cluster).map(([lang, path]) => [lang, absolute(path)]),
      ),
    },
    openGraph: {
      type: "article",
      siteName: "AI Compliance Checker",
      title: page.meta.title,
      description: page.meta.description,
      url: absolute(href),
      images: [{ url: page.data.ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function LocalizedJurisdictionPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = resolve(locale, slug);
  if (!page) return;

  return (
    <JurisdictionPage
      data={page.data}
      langVariants={langVariants(slug as JurisdictionSlug, locale as Lang)}
    />
  );
}
