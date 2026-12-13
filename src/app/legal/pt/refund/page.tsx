import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Política de reembolso — RegKit",
  description: "Refund policy for regkits.com (pt). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/pt/refund/" },
  robots: { index: true, follow: true },
};

export default function RefundPage() {
  return <LegalPage doc={ REFUND.pt } lang="pt" current="refund" homeHref="/pt/" />;
}
