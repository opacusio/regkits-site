import type { Metadata } from "next";
import JurisdictionPage from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants } from "@/content/jurisdiction-urls";
import ja from "@/content/jurisdictions/ja";

/**
 * Root URL for the Japan AI Promotion Act page. It serves the Japanese version
 * (the kit's home language); all other languages live under
 * /{lang}/japan-ai-act via the [locale]/[slug] route.
 */
const page = ja["japan-ai-act"]!;
const slug = "japan-ai-act" as const;

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: {
    canonical: `${SITE_URL}/${slug}`,
    languages: Object.fromEntries(
      Object.entries(clusterLanguages(slug)).map(([lang, path]) => [lang, `${SITE_URL}${path}`]),
    ),
  },
  openGraph: {
    title: page.meta.title,
    description: page.meta.description,
    url: `${SITE_URL}/${slug}`,
    images: [{ url: page.data.ogImage, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <JurisdictionPage data={page.data} langVariants={langVariants(slug, "ja")} />;
}
