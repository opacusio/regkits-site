import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "이용약관(판매 조건) — RegKit (공개 제안)",
  description: "Terms of sale for regkits.com (ko). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/ko/terms/" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalPage doc={ TERMS.ko } lang="ko" current="terms" homeHref="/ko/" />;
}
