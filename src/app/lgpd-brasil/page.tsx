import type { Metadata } from "next";
import JurisdictionPage from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants } from "@/content/jurisdiction-urls";
import pt from "@/content/jurisdictions/pt";

/**
 * Root URL for the Brazil LGPD + AI bill page. It serves the Portuguese
 * version (the kit's home language); all other languages live under
 * /{lang}/lgpd-brasil via the [locale]/[slug] route.
 */
const page = pt["lgpd-brasil"]!;
const slug = "lgpd-brasil" as const;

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
  return <JurisdictionPage data={page.data} langVariants={langVariants(slug, "pt")} />;
}
