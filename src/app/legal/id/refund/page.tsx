import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Kebijakan pengembalian dana — RegKit",
  description: "Refund policy for regkits.com (id). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: { canonical: "/legal/id/refund/" },
  robots: { index: true, follow: true },
};

export default function RefundPage() {
  return <LegalPage doc={ REFUND.id } lang="id" current="refund" homeHref="/id/" />;
}
