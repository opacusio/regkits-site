import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACY } from "@/components/legal/privacy";

export const metadata: Metadata = {
  title: "개인정보 처리방침 — RegKit",
  description: "Privacy policy for regkits.com (ko). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/ko/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <LegalPage doc={ PRIVACY.ko } lang="ko" current="privacy" homeHref="/ko/" />;
}
