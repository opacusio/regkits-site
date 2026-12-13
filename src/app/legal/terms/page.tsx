import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "Terms of sale — RegKit (public offer)",
  description:
    "Terms of sale for regkits.com: seller details, digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/terms/" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalPage doc={TERMS.en} lang="en" current="terms" homeHref="/" />;
}
