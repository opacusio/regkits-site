import type { Metadata } from "next";
import JurisdictionPage, { type JurisdictionPageData } from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants, siblingJurisdictionLinks } from "@/content/jurisdiction-urls";

const data: JurisdictionPageData = {
  badge: "Cập nhật: tháng 12/2026 · Luật AI 134/2025/QH15 + PDPL 91/2025/QH15",
  title: "Luật AI 134/2025 và PDPL 91/2025: checklist cho sản phẩm của bạn",
  subtitle:
    "Bản đồ nghĩa vụ bằng tiếng Việt: phân loại rủi ro, minh bạch chatbot, gắn nhãn nội dung AI, dữ liệu cá nhân — kèm thời hạn cụ thể và mẫu biểu dùng được ngay, không cần thuê luật sư tính theo giờ.",
  ogImage: "/og/og-vn.png",
  sections: [
    {
      h2: "Thời hạn quan trọng",
      bullets: [
        "01.01.2026 — PDPL 91/2025/QH15 có hiệu lực: đồng ý là căn cứ chính, đánh giá tác động, 11 quyền của chủ thể dữ liệu. Luật Công nghiệp công nghệ số 71/2025/QH15 bắt đầu áp dụng phần AI.",
        "01.03.2026 — Luật AI 134/2025/QH15 có hiệu lực: phân loại hệ thống theo mức rủi ro trước khi ra mắt, minh bạch chatbot, gắn nhãn nội dung AI và deepfake.",
        "01.05.2026 — Nghị định 142/2026/NĐ-CP (định hướng triển khai chi tiết) có hiệu lực.",
        "01.03.2027 — thời hạn chuyển tiếp: hệ thống đã vận hành trước 01.03.2026 phải hoàn tất phân loại rủi ro và thông báo cho cơ quan quản lý.",
      ],
    },
    {
      h2: "Việc cần làm ngay",
      bullets: [
        "Phân loại mọi hệ thống AI theo mức rủi ro (cao/trung bình/thấp) và lưu hồ sơ phân loại.",
        "Công khai chatbot: người dùng phải biết họ đang nói chuyện với AI; gắn nhãn nội dung do AI tạo và deepfake.",
        "Rà soát luồng đồng ý theo PDPL: không còn căn cứ \"lợi ích hợp pháp\" rộng — cần đồng ý rõ ràng cho từng mục đích.",
        "Dữ liệu nhạy cảm (sức khỏe, sinh trắc học, vị trí, tài chính, hành vi trực tuyến, ảnh giấy tờ tùy thân): đồng ý rõ ràng bắt buộc theo Nghị định 356/2025/NĐ-CP.",
        "Chuẩn bị quy trình xử lý quyền của chủ thể dữ liệu: xác nhận trong 2 ngày làm việc, trả lời trong 7-10 ngày làm việc.",
        "Tổ chức nước ngoài xử lý dữ liệu của người tại Việt Nam với khối lượng lớn: bổ nhiệm đầu mối liên hệ tại Việt Nam.",
      ],
    },
    {
      h2: "Chế tài",
      paragraphs: [
        "Cơ quan thực thi chính là Bộ Công an (đơn vị A05) cùng với cơ quan quản lý ngành. Vi phạm Luật AI và PDPL có thể dẫn đến phạt hành chính, tạm dừng hệ thống hoặc dịch vụ và các biện pháp chế tài khác. Với nhóm nhỏ, rủi ro lớn nhất là đơn khiếu nại của người dùng về dữ liệu cá nhân — hãy chuẩn bị hồ sơ đồng ý và quy trình xử lý quyền từ sớm.",
      ],
    },
    {
      h2: "RegKit giúp gì",
      paragraphs: [
        "Bộ kit tiếng Việt theo Luật AI 134/2025 + PDPL đang hoàn thiện (đối chiếu bởi luật sư Việt Nam) — để lại email để nhận thông báo phát hành và giá sớm. Trong lúc chờ: chạy bài kiểm tra miễn phí để xem nghĩa vụ của bạn theo thời hạn, và dùng bộ EU AI Act Kit Core (149 USD) nếu bạn phục vụ khách hàng EU.",
      ],
    },
  ],
  faq: [
    {
      q: "Luật AI 134/2025 áp dụng với sản phẩm nhỏ không?",
      a: "Có. Luật áp dụng cho nhà cung cấp và bên triển khai hệ thống AI tại Việt Nam, kể cả nhóm nhỏ. Phần lớn nghĩa vụ hiện tại là minh bạch (chatbot, nội dung AI) và phân loại rủi ro — không phải đánh giá phù hợp tốn kém như hệ thống rủi ro cao.",
    },
    {
      q: "Chatbot của tôi có phải thông báo là AI không?",
      a: "Có. Từ 01.03.2026, chatbot phải thông báo cho người dùng biết họ đang trò chuyện với hệ thống AI; nội dung do AI tạo và deepfake phải được gắn nhãn. Đây là nghĩa vụ trực tiếp và dễ thực hiện nhất — hãy làm ngay.",
    },
    {
      q: "PDPL thay đổi gì so với trước?",
      a: "PDPL 91/2025 (hiệu lực 01.01.2026) đưa đồng ý thành căn cứ pháp lý chính — không còn \"lợi ích hợp pháp\" rộng; yêu cầu đánh giá tác động xử lý dữ liệu; xác lập 11 quyền của chủ thể dữ liệu với thời hạn phản hồi cụ thể; dữ liệu nhạy cảm cần đồng ý rõ ràng.",
    },
    {
      q: "Hệ thống đã chạy trước 01.03.2026 thì sao?",
      a: "Có thời gian chuyển tiếp đến 01.03.2027: hoàn tất phân loại rủi ro và thông báo cho cơ quan quản lý. Hệ thống ra mắt sau 01.03.2026 phải phân loại trước khi ra mắt.",
    },
    {
      q: "Dữ liệu nhạy cảm gồm những gì?",
      a: "Sức khỏe, sinh trắc học, vị trí, tài chính, dữ liệu hành vi trực tuyến, hình ảnh giấy tờ tùy thân và thông tin đăng nhập — theo Nghị định 356/2025/NĐ-CP. Xử lý các loại này cần đồng ý rõ ràng, không thể ẩn trong điều khoản chung.",
    },
  ],
  cta: {
    title: "Kiểm tra miễn phí trong 5 phút",
    text: "Chạy bài kiểm tra để xem nghĩa vụ của bạn theo thời hạn. Bộ kit tiếng Việt sắp ra mắt — để lại email để nhận thông báo.",
    primaryLabel: "Chạy kiểm tra miễn phí",
    primaryHref: "/",
    checkerLabel: "Xem bộ kit EU (EN)",
    telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
    telegramLabel: "Bản tin Telegram",
  },
  seeAlso: [
    ...siblingJurisdictionLinks("luat-ai-vn", "vi"),
    { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
    { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
  ],
  disclaimer:
    "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu phản ánh tình trạng tháng 12/2026 — hãy kiểm tra văn bản hiện hành trước khi ra quyết định.",
};

export const metadata: Metadata = {
  title: "Luật AI 134/2025 & PDPL 91/2025: checklist và thời hạn cho sản phẩm",
  description:
    "Việt Nam: Luật AI 134/2025/QH15 (hiệu lực 01.03.2026), PDPL 91/2025/QH15 (01.01.2026), Nghị định 142/2026/NĐ-CP (01.05.2026). Phân loại rủi ro, minh bạch chatbot, gắn nhãn nội dung AI, đồng ý PDPL — checklist tiếng Việt.",
  alternates: {
    canonical: `${SITE_URL}/luat-ai-vn`,
    languages: Object.fromEntries(
      Object.entries(clusterLanguages("luat-ai-vn")).map(([lang, path]) => [lang, `${SITE_URL}${path}`]),
    ),
  },
  openGraph: {
    title: "Luật AI 134/2025 & PDPL 91/2025: checklist cho sản phẩm của bạn",
    description: "Thời hạn, nghĩa vụ minh bạch, dữ liệu cá nhân — checklist tiếng Việt.",
    url: `${SITE_URL}/luat-ai-vn`,
    images: [{ url: "/og/og-vn.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <JurisdictionPage data={data} langVariants={langVariants("luat-ai-vn", "vi")} />;
}
