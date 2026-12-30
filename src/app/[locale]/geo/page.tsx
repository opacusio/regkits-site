import type { Metadata } from "next";
import GeoProjectPage, { geoPageMetadata } from "@/components/GeoProjectPage";
import { PROJECT_LOCALIZED_LANGS } from "@/content/project-urls";
import type { Lang } from "@/types";

/**
 * Localized GEO Journal pages: /{lang}/geo/ for the seven non-Russian
 * languages (the Russian home URL stays at /geo/).
 */

export function generateStaticParams(): { locale: string }[] {
  return PROJECT_LOCALIZED_LANGS.map((lang) => ({ locale: lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!PROJECT_LOCALIZED_LANGS.includes(locale as Lang)) return {};
  return geoPageMetadata(locale as Lang);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <GeoProjectPage lang={locale as Lang} />;
}
