import type { Metadata } from "next";
import JurisdictionPage from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants, type JurisdictionPageFull } from "@/content/jurisdiction-urls";
import type { Lang } from "@/types";
import en from "@/content/jurisdictions/en";

/**
 * US State AI Laws — root URL (EN is the kit's home language). Other
 * languages live at /{lang}/us-ai-laws via the localized [slug] route.
 * The page data is the single EN source defined in content/jurisdictions/en.
 */
const page: JurisdictionPageFull = en["us-ai-laws"] as JurisdictionPageFull;
if (!page) throw new Error("us-ai-laws content missing in content/jurisdictions/en");

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: {
    canonical: `${SITE_URL}/us-ai-laws`,
    languages: Object.fromEntries(
      Object.entries(clusterLanguages("us-ai-laws")).map(([lang, path]) => [lang, `${SITE_URL}${path}`]),
    ),
  },
  openGraph: {
    title: page.meta.title,
    description: page.meta.description,
    url: `${SITE_URL}/us-ai-laws`,
    images: [{ url: page.data.ogImage, width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <JurisdictionPage data={page.data} langVariants={langVariants("us-ai-laws", "en" as Lang)} />;
}
