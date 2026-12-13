import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACY } from "@/components/legal/privacy";

export const metadata: Metadata = {
  title: "Chính sách bảo vệ dữ liệu cá nhân — RegKit",
  description:
    "Dữ liệu regkits.com thu thập (chỉ e-mail bạn tự nhập), dữ liệu không thu thập (câu trả lời của công cụ kiểm tra), thời gian lưu trữ và quyền của bạn. Bản dự thảo v1.0, tháng 12/2026.",
  alternates: { canonical: "/legal/vi/privacy/" },
  robots: { index: true, follow: true },
};

export default function ViPrivacyPage() {
  return <LegalPage doc={PRIVACY.vi} lang="vi" current="privacy" homeHref="/vi/" />;
}
