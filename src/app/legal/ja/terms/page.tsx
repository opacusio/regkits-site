import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "販売条件（利用規約）— RegKit（公開オファー）",
  description: "Terms of sale for regkits.com (ja). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/ja/terms/" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <LegalPage doc={ TERMS.ja } lang="ja" current="terms" homeHref="/ja/" />;
}
