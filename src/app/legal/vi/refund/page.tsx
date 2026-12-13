import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Chính sách hoàn tiền — RegKit",
  description:
    "Hoàn tiền cho bộ kit dạng số: 7 ngày nếu tệp chưa được tải; gửi lại miễn phí khi có sự cố bàn giao; thanh toán trùng được hoàn toàn bộ. Bản dự thảo v1.0, tháng 12/2026.",
  alternates: { canonical: "/legal/vi/refund/" },
  robots: { index: true, follow: true },
};

export default function ViRefundPage() {
  return <LegalPage doc={REFUND.vi} lang="vi" current="refund" homeHref="/vi/" />;
}
