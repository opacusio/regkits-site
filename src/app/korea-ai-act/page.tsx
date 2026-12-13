import type { Metadata } from "next";
import JurisdictionPage from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants } from "@/content/jurisdiction-urls";
import ko from "@/content/jurisdictions/ko";

/**
 * Root URL for the Korea AI Basic Act page. It serves the Korean version (the
 * kit's home language); all other languages live under /{lang}/korea-ai-act
 * via the [locale]/[slug] route.
 */
const page = ko["korea-ai-act"]!;
const slug = "korea-ai-act" as const;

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
  return <JurisdictionPage data={page.data} langVariants={langVariants(slug, "ko")} />;
}
