import { storePageMetadata, default as StoreProjectPage } from "@/components/StoreProjectPage";

/**
 * Legacy root URL of the Agent Store project page — serves the project's
 * home language (Russian). All other languages: /{lang}/store/.
 */

export const metadata = storePageMetadata("ru");

export default function Page() {
  return <StoreProjectPage lang="ru" />;
}
