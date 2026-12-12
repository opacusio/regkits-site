import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "Kiểm tra tuân thủ AI trong 5 phút — EU AI Act, Luật AI Việt Nam, 243-FZ";
const SEO_DESCRIPTION =
  "Tự đánh giá miễn phí: trả lời bảng câu hỏi ngắn và nhận mức độ rủi ro, danh sách nghĩa vụ và thời hạn theo EU AI Act, Luật AI 134/2025/QH15 + PDPL 91/2025/QH15 của Việt Nam, hoặc luật 243-FZ của Nga. Không cần đăng ký — câu trả lời không rời khỏi trình duyệt.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/vi",
    languages: { en: "/", ru: "/ru", vi: "/vi", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/vi`,
    locale: "vi_VN",
    images: [{ url: "/og/og-vn.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-vn.png"],
  },
};

export default function ViHome() {
  return <CheckerApp initialLang="vi" />;
}
