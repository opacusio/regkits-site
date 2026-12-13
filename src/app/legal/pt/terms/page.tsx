import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "Termos de venda — RegKit (oferta pública)",
  description: "Terms of sale for regkits.com (pt). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/pt/terms/" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalPage doc={ TERMS.pt } lang="pt" current="terms" homeHref="/pt/" />;
}
