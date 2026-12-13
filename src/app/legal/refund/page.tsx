import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Refund policy — RegKit",
  description:
    "Refund policy for digital kits: 7 days if files were not downloaded, free fixes for delivery problems, duplicate payments refunded in full. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/refund/" },
  robots: { index: true, follow: true },
};

export default function RefundPage() {
  return <LegalPage doc={REFUND.en} lang="en" current="refund" homeHref="/" />;
}
