import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACY } from "@/components/legal/privacy";

export const metadata: Metadata = {
  title: "Aviso de privacidad — RegKit",
  description: "Privacy policy for regkits.com (es). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/es/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <LegalPage doc={ PRIVACY.es } lang="es" current="privacy" homeHref="/es/" />;
}
