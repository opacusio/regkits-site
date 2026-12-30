import { geoPageMetadata, default as GeoProjectPage } from "@/components/GeoProjectPage";

/**
 * Legacy root URL of the GEO Journal project page — serves the project's
 * home language (Russian). All other languages: /{lang}/geo/.
 */

export const metadata = geoPageMetadata("ru");

export default function Page() {
  return <GeoProjectPage lang="ru" />;
}
