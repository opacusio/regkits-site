import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACY } from "@/components/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy policy — RegKit",
  description:
    "What regkits.com collects (only your e-mail if you type it), what it never collects (checker answers), storage terms and your rights. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY.en} lang="en" current="privacy" homeHref="/" />;
}
