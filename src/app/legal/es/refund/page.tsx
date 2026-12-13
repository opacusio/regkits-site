import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Política de reembolsos — RegKit",
  description: "Refund policy for regkits.com (es). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/es/refund/" },
  robots: { index: true, follow: true },
};

export default function RefundPage() {
  return <LegalPage doc={ REFUND.es } lang="es" current="refund" homeHref="/es/" />;
}
