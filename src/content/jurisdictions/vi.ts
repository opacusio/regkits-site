/**
 * VI content for the jurisdiction detail pages that have no legacy root URL
 * (/luat-ai-vn is the VI source). Facts mirror the EN /eu-ai-act and RU /243-fz
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "eu-ai-act": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · phản ánh AI Omnibus (Quy định 2026/1744)",
      title: "EU AI Act cho đội SaaS nhỏ: áp dụng gì và từ khi nào",
      subtitle:
        "Bản đồ nghĩa vụ theo EU AI Act (Quy định (EU) 2024/1689) bằng tiếng Việt sau AI Omnibus — các thời hạn quan trọng với chatbot, nội dung AI và hệ thống rủi ro cao, cùng mẫu biểu giúp bạn triển khai trong một buổi tối thay vì thuê luật sư tính theo giờ.",
      ogImage: "/og/og-eu.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng (2025–2028)",
          bullets: [
            "Từ 02.02.2025 — đào tạo hiểu biết AI (Điều 4) và lệnh cấm các hành vi bị cấm (Điều 5): chấm điểm xã hội, nhận diện cảm xúc nơi làm việc và trường học, thu thập ảnh khuôn mặt hàng loạt và các hành vi khác.",
            "Từ 02.08.2025 — nghĩa vụ với mô hình đa mục đích (GPAI): tài liệu kỹ thuật, chính sách bản quyền, tóm tắt dữ liệu huấn luyện.",
            "Từ 02.08.2026 — minh bạch theo Điều 50: chatbot phải thông báo người dùng đang trò chuyện với AI; hệ thống nhận diện cảm xúc và phân loại sinh trắc học phải thông báo cho người bị tác động; deepfake phải được công bố.",
            "Từ 02.12.2026 — gắn nhãn nội dung AI dạng máy đọc được (Điều 50(2)) áp dụng cho hệ thống đã ra mắt; thêm một hành vi bị cấm mới (tạo hình ảnh nhạy cảm không có sự đồng ý và CSAM bằng AI).",
            "02.12.2027 — nghĩa vụ rủi ro cao (Phụ lục III) áp dụng: quản trị rủi ro, quản lý dữ liệu, ghi nhật ký, giám sát của con người, đánh giá phù hợp. Được hoãn từ 02.08.2026 bởi AI Omnibus.",
            "02.08.2028 — AI rủi ro cao tích hợp trong sản phẩm được quản lý (Phụ lục I).",
          ],
        },
        {
          h2: "Đội SaaS nhỏ cần làm gì ngay",
          bullets: [
            "Lập danh mục mọi tính năng AI bạn phát hành hoặc sử dụng, ghi rõ nhà cung cấp mô hình.",
            "Rà soát từng kịch bản theo danh mục hành vi bị cấm Điều 5 và lưu kết quả rà soát.",
            "Nếu có chatbot, thêm thông báo đang tương tác với AI; nếu phát hành ảnh/âm thanh/video do AI tạo, thêm gắn nhãn máy đọc được và nhãn hiển thị (Điều 50).",
            "Tổ chức đào tạo hiểu biết AI cho nhân viên vận hành hoặc giám sát AI và lưu hồ sơ (Điều 4).",
            "Nếu hệ thống thuộc Phụ lục III (tuyển dụng, tín dụng, giáo dục, dịch vụ thiết yếu), bắt đầu đánh giá khoảng cách ngay — thời hạn 02.12.2027 ngắn hơn bạn nghĩ.",
          ],
        },
        {
          h2: "Mức phạt",
          paragraphs: [
            "Lên đến 35 triệu euro hoặc 7% doanh thu toàn cầu cho hành vi bị cấm; đến 15 triệu euro hoặc 3% cho phần lớn nghĩa vụ khác. Mức trần thấp hơn áp dụng cho SME và nhà cung cấp nhỏ — nhưng mức phạt cỡ 15 triệu euro là tồn tại với một nhóm nhỏ, vì vậy kỷ luật tài liệu quan trọng hơn văn bản pháp lý.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "EU AI Act Kit Core (149 USD) là bộ tài liệu tự phục vụ: gói công bố và gắn nhãn Điều 50 (thông báo chatbot sẵn sàng dán, nhãn nội dung AI), danh mục hệ thống AI, checklist rà soát Điều 5, đào tạo hiểu biết AI kèm bài kiểm tra và chứng nhận, mẫu yêu cầu tài liệu GPAI từ nhà cung cấp. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "EU AI Act có áp dụng với SaaS của tôi nếu công ty nằm ngoài EU?",
          a: "Có. Quy định áp dụng với nhà cung cấp đưa hệ thống AI ra thị trường EU và bên triển khai có đầu ra hệ thống được sử dụng tại EU. Nếu khách hàng EU dùng sản phẩm của bạn, bạn thuộc phạm vi áp dụng bất kể nơi đăng ký.",
        },
        {
          q: "Chatbot có thực sự phải thông báo từ tháng 8/2026?",
          a: "Có — Điều 50(1) áp dụng từ 02.08.2026: người dùng phải được thông báo khi tương tác với hệ thống AI, trừ khi điều đó hiển nhiên với người quan sát bình thường. AI Omnibus không hoãn nghĩa vụ này; chỉ dời thời hạn gắn nhãn máy đọc được cho hệ thống đã ra mắt sang 02.12.2026.",
        },
        {
          q: "AI Omnibus đã thay đổi chính xác những gì?",
          a: "Công bố trên Công báo ngày 24.07.2026 (Quy định 2026/1744): nghĩa vụ rủi ro cao (Phụ lục III) dời sang 02.12.2027 và hệ thống tích hợp Phụ lục I sang 02.08.2028; hành vi bị cấm mới (tạo NCII/CSAM) áp dụng từ 02.12.2026; hiểu biết AI được nới thành nghĩa vụ hỗ trợ nhân viên thay vì bảo đảm mức độ.",
        },
        {
          q: "Có cần đánh giá phù hợp ngay bây giờ không?",
          a: "Chỉ khi hệ thống của bạn là rủi ro cao (Phụ lục III hoặc Phụ lục I). Phần lớn SaaS — chatbot, tạo nội dung, gợi ý — là rủi ro giới hạn và cần biện pháp minh bạch, không phải đánh giá phù hợp. Chạy bài kiểm tra miễn phí để biết kịch bản của bạn thuộc lớp nào.",
        },
        {
          q: "Mức phạt là bao nhiêu?",
          a: "Phạt hành chính đến 35 triệu euro hoặc 7% doanh thu toàn cầu cho hành vi bị cấm, đến 15 triệu euro hoặc 3% cho phần lớn vi phạm khác, trần thấp hơn cho SME và nhà cung cấp nhỏ. Cơ quan các nước thành viên thực thi từ 02.08.2026.",
        },
      ],
      cta: {
        title: "Triển khai Điều 50 trong một buổi tối",
        text: "Mẫu biểu, trình tạo thông báo chatbot và bài kiểm tra miễn phí — bắt đầu với tự đánh giá miễn phí, mua bộ kit khi bạn sẵn sàng điền tài liệu.",
        primaryLabel: "EU AI Act Kit Core — 149 USD",
        primaryHref: "/landing/vi/#pricing-vi",
        checkerLabel: "Chạy kiểm tra miễn phí trước",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("eu-ai-act", "vi"),
        { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn phản ánh AI Omnibus (Quy định (EU) 2026/1744) tính đến tháng 12/2026 — hãy kiểm tra văn bản hiện hành trước khi dựa vào một thời hạn cụ thể.",
    },
    meta: {
      title: "EU AI Act tiếng Việt: thời hạn, nghĩa vụ, mẫu biểu (2026–2028)",
      description:
        "EU AI Act sau AI Omnibus: áp dụng với chatbot và nội dung AI từ 02.08.2026, thời hạn rủi ro cao (02.12.2027 / 02.08.2028), mức phạt, mẫu biểu triển khai Điều 50 trong một buổi tối.",
    },
  },

  "243-fz": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · Luật 243-FZ, lớp 152-FZ",
      title: "Luật liên bang Nga 243-FZ và gắn nhãn nội dung AI: website và SaaS cần làm gì",
      subtitle:
        "Bản đồ nghĩa vụ theo Luật liên bang Nga số 243-FZ về trí tuệ nhân tạo và lớp dữ liệu cá nhân 152-FZ liên quan — kèm thời hạn cụ thể, không gây hoảng loạn, với mẫu biểu điền được trong một buổi tối.",
      ogImage: "/og/og-ru.png",
      sections: [
        {
          h2: "Thời hạn quan trọng",
          bullets: [
            "01.09.2026 — các quy định khung của 243-FZ có hiệu lực: cách tiếp cận hệ thống AI, danh mục, yêu cầu cơ sở.",
            "01.03.2027 — gắn nhãn nội dung AI bắt buộc (Điều 9 243-FZ). Trước thời hạn này gắn nhãn là quyền của người dùng; sau đó là nghĩa vụ của chủ sở hữu dịch vụ và website.",
            "Hiệu lực ngay, không thời hạn — lớp 152-FZ: chính sách xử lý dữ liệu cá nhân, biểu mẫu đồng ý, thông báo Roskomnadzor cho chủ vận hành, nội địa hóa cơ sở dữ liệu công dân Nga.",
            "Các văn bản hướng dẫn (mẫu phân loại, biểu mẫu thông báo) ban hành theo giai đoạn — theo dõi cập nhật để không phải làm lại.",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Lập danh mục hệ thống AI: bạn dùng AI ở đâu — tự xây hay bên thứ ba, cho mục đích gì, nhà cung cấp mô hình là ai.",
            "Chuẩn bị cơ chế gắn nhãn trước 01.03.2027: nội dung AI xuất hiện ở đâu trên website và sản phẩm, nhãn trông như thế nào, cách gắn tự động.",
            "Cập nhật chính sách xử lý dữ liệu cá nhân và biểu mẫu đồng ý; kiểm tra đã thông báo Roskomnadzor chưa.",
            "Nếu là sản phẩm mới, xây gắn nhãn ngay từ đầu — làm lại sau 01.03.2027 tốn kém hơn.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Vi phạm quy định gắn nhãn nội dung AI và lỗi trong xử lý dữ liệu cá nhân phát sinh trách nhiệm hành chính theo Bộ luật hành chính Nga (KoAP): phạt tiền, mệnh lệnh khắc phục, với một số vi phạm 152-FZ còn có phạt theo doanh thu. Cấu thành và mức phạt cụ thể tùy vi phạm; hãy kiểm tra văn bản KoAP hiện hành trước khi ra quyết định.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Bộ kit «243-FZ Start» (9.900 RUB) gồm danh mục hệ thống AI, chính sách sử dụng AI, checklist gắn nhãn và mẫu thông báo: Word/PDF + Excel, hoàn thành trong 2–4 giờ. Bộ «152-FZ Site» (4.900 RUB) thêm chính sách quyền riêng tư cho website, biểu mẫu đồng ý, thông báo Roskomnadzor và checklist trang. Cả hai giúp bạn tự tạo tài liệu theo hướng dẫn từng bước — không cần luật sư 4.000–20.000 RUB.",
          ],
        },
      ],
      faq: [
        {
          q: "243-FZ áp dụng với ai?",
          a: "Mọi người tạo hoặc sử dụng hệ thống AI tại Nga: website có nội dung AI, dịch vụ chatbot, SaaS có tạo nội dung. Với doanh nghiệp nhỏ, luật đặt yêu cầu cơ sở không siết theo ngành.",
        },
        {
          q: "Có phải gắn nhãn nội dung AI ngay bây giờ không?",
          a: "Đến 01.03.2027, gắn nhãn là quyền của người dùng, không phải nghĩa vụ của chủ sở hữu. Nhưng hãy xây cơ chế sớm: sau 01.03.2027, thiếu nhãn trở thành vi phạm và sửa sản phẩm phút chót tốn kém hơn.",
        },
        {
          q: "152-FZ với một website thông thường thì sao?",
          a: "Lớp 152-FZ đã áp dụng từ lâu: cần chính sách xử lý dữ liệu cá nhân cập nhật, đồng ý cho thu thập (cookies, biểu mẫu, phân tích) và thông báo Roskomnadzor cho chủ vận hành. Đây là lý do khiếu nại phổ biến nhất với website — và rẻ nhất để khắc phục.",
        },
        {
          q: "Phạt vì thiếu gắn nhãn là bao nhiêu?",
          a: "Vi phạm quy định về AI và dữ liệu cá nhân bị phạt hành chính theo KoAP Nga. Mức cụ thể tùy cấu thành vi phạm và văn bản KoAP hiện hành — kit có bảng chế tài cập nhật, và gói Giám sát cập nhật liên tục.",
        },
        {
          q: "Có cần luật sư không?",
          a: "Với website điển hình hoặc SaaS nhỏ — không: kit cung cấp tài liệu sẵn và hướng dẫn. Luật sư cần cho trường hợp không chuẩn: chấm điểm khách hàng, dữ liệu y tế, thuật toán nhân sự — nơi bắt đầu chế độ rủi ro cao.",
        },
      ],
      cta: {
        title: "Hoàn tất gắn nhãn trong một buổi tối",
        text: "Chạy kiểm tra miễn phí trước — xem nghĩa vụ của bạn theo thời hạn. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Kit «243-FZ Start» — 9.900 RUB",
        primaryHref: "/pay/ru/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("243-fz", "vi"),
        { href: "/tools/ai-label", label: "Trình tạo nhãn nội dung AI" },
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản luật và văn bản hướng dẫn hiện hành trước khi ra quyết định.",
    },
    meta: {
      title: "Luật Nga 243-FZ: gắn nhãn nội dung AI từ 01.03.2027 — cần làm gì",
      description:
        "243-FZ về AI và lớp 152-FZ: thời hạn quan trọng (01.09.2026, 01.03.2027), danh mục hệ thống AI, gắn nhãn nội dung AI, chính sách và đồng ý, thông báo Roskomnadzor. Mẫu biểu và checklist trong kit «243-FZ Start», 9.900 RUB.",
    },
  },
};

export default pages;
