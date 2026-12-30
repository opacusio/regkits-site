import type { Metadata } from "next";
import StoreProjectPage, { storePageMetadata } from "@/components/StoreProjectPage";
import { PROJECT_LOCALIZED_LANGS } from "@/content/project-urls";
import type { Lang } from "@/types";

/**
 * Localized Agent Store pages: /{lang}/store/ for the seven non-Russian
 * languages (the Russian home URL stays at /store/).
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
  return storePageMetadata(locale as Lang);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <StoreProjectPage lang={locale as Lang} />;
}
