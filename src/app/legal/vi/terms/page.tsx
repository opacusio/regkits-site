import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "Điều khoản bán hàng — RegKit (chào hàng công khai)",
  description:
    "Điều khoản bán các bộ kit RegKit: thông tin bên bán, bàn giao qua e-mail trong một ngày làm việc, phạm vi giấy phép, kênh thanh toán và giải quyết tranh chấp. Bản dự thảo v1.0, tháng 12/2026.",
  alternates: { canonical: "/legal/vi/terms/" },
  robots: { index: true, follow: true },
};

export default function ViTermsPage() {
  return <LegalPage doc={TERMS.vi} lang="vi" current="terms" homeHref="/vi/" />;
}
