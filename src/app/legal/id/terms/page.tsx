import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "Syarat penjualan — RegKit (penawaran publik)",
  description: "Terms of sale for regkits.com (id). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/id/terms/" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalPage doc={ TERMS.id } lang="id" current="terms" homeHref="/id/" />;
}
