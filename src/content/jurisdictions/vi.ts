/**
 * VI content for the jurisdiction detail pages that have no legacy root URL
 * (/luat-ai-vn is the VI source). Facts mirror the EN /eu-ai-act and RU /243-fz
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "us-ai-laws": {
    data: {
      badge:
        "Cập nhật: tháng 12/2026 · Colorado SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA/AIVIA · NYC LL 144 · UT SB 149",
      title:
        "Luật AI của các bang Mỹ dành cho đội ngũ nhỏ: Colorado, California, Texas, Illinois, NYC — điều gì áp dụng và khi nào",
      subtitle:
        "Ở Mỹ chưa có luật AI liên bang, nhưng các bang không chờ: nghĩa vụ về \"quyết định hệ trọng\" ở Colorado từ 01.01.2027, quy tắc nguồn gốc nội dung ở California, quy định cấm ở Texas từ 01.01.2026, kiện tập thể về dữ liệu sinh trắc học ở Illinois và kiểm toán thiên lệch ở NYC. Một bản đồ duy nhất các nghĩa vụ ảnh hưởng đến SaaS hoặc doanh nghiệp trực tuyến nhỏ — kèm mẫu tài liệu sẵn dùng.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các mốc thời gian quan trọng",
          bullets: [
            "Từ 01.01.2026 — Texas TRAIGA (HB 149) có hiệu lực: quy định cấm theo mục đích (xúi giục tự hại/bạo lực, phân biệt đối xử, deepfake/CSAM liên quan trẻ vị thành niên, xâm phạm quyền hiến định), nghĩa vụ của cơ quan nhà nước; chỉ tổng chưởng lý Texas thực thi, khung khắc phục 60 ngày, phạt $10.000–12.000 (khắc phục được) / $80.000–200.000 (không khắc phục) / $2.000–40.000 mỗi ngày cho vi phạm tiếp diễn.",
            "Từ 01.01.2026 — California AB 2013: công bố công khai tài liệu dữ liệu huấn luyện cho mô hình generative phát hành từ 01.01.2022; nghĩa vụ đánh giá rủi ro của CPPA cũng áp dụng; California SB 53 bổ sung khung cho mô hình frontier (≥ 10^26 FLOP).",
            "Từ 02.08.2026 — California AI Transparency Act (SB 942 theo AB 853): dữ liệu nguồn gốc, nhãn ẩn/hiện và nghĩa vụ phát hiện cho nhà cung cấp thuộc phạm vi — mở rộng bởi SB 1000 (ký ngày 30.09.2026): bỏ ngưỡng 1 triệu người dùng, thêm nghĩa vụ licensee/nền tảng cho 2027–2028. $5.000 mỗi vi phạm.",
            "Từ 2024–2025 — Utah SB 149: công bố AI theo yêu cầu trong giao dịch tiêu dùng, công bố chủ động cho nghề được cấp phép, phạt tối đa $2.500; Utah HB 452 bổ sung nghĩa vụ chatbot sức khỏe tâm thần; Illinois HB 3773 (từ 01.01.2026) cấm AI phân biệt trong tuyển dụng và yêu cầu thông báo.",
            "Hiệu lực từ 05.07.2023 — NYC Local Law 144: kiểm toán thiên lệch độc lập hằng năm cho công cụ tuyển dụng tự động, công bố tóm tắt kết quả và thông báo cho ứng viên tối thiểu 10 ngày làm việc; phạt DCWP $500 lần đầu / $500–1.500 lần sau, mỗi ngày là một vi phạm riêng. Illinois BIPA (kiện tập thể, $1.000–$5.000 mỗi vi phạm) áp dụng từ 2008.",
            "Từ 01.01.2027 — Colorado SB 26-189 (ADMT Act, ký 14.05.2026, thay thế SB 24-205): tài liệu nhà phát triển, thông báo tại điểm tương tác, giải thích dễ hiểu trong 30 ngày sau kết quả bất lợi, quyền sửa dữ liệu và xem xét lại bởi con người, lưu hồ sơ 3 năm; quy định AG trước 01.01.2027. Cùng ngày: Colorado HB 26-1263 (Chatbot Safety Act) và nghĩa vụ chatbot theo California SB 243; nghĩa vụ thông báo/opt-out ADMT của CPPA cũng bắt đầu 01.01.2027.",
          ],
        },
        {
          h2: "Cần làm ngay bây giờ",
          bullets: [
            "Vẽ bản đồ hiện diện tại Mỹ: người dùng, ứng viên và nhân viên ở đâu, và bạn chạm tới những lĩnh vực được quản lý nào — tuyển dụng, nhà ở, tín dụng, bảo hiểm, giáo dục, y tế, dịch vụ công thiết yếu.",
            "Rà soát luồng sinh trắc học trước: đồng ý bằng văn bản (Illinois BIPA), lịch lưu trữ-xóa, không bán dữ liệu sinh trắc — đây là rủi ro kiện tập thể lớn nhất ở Mỹ.",
            "Nếu tuyển dụng bằng AI: lên lịch kiểm toán NYC LL 144, thêm thông báo ứng viên 10 ngày làm việc và quy trình thay thế, kiểm tra luồng đồng ý Illinois AIVIA (và xóa trong 30 ngày) và nghĩa vụ thông báo HB 3773.",
            "Chuẩn bị gói Colorado ADMT trước 01.01.2027: thông báo tại điểm tương tác, mẫu giải thích kết quả bất lợi, yêu cầu tài liệu nhà phát triển, lưu hồ sơ 3 năm. Cùng gói này phủ nghĩa vụ CPPA bắt đầu cùng ngày.",
            "Có chatbot — hãy công bố AI (Utah — theo yêu cầu ngay bây giờ; bảo vệ teen Colorado — từ 01.01.2027). Phát hành AI generative — công bố tài liệu dữ liệu huấn luyện (AB 2013) và kiểm tra nghĩa vụ nguồn gốc (SB 942/SB 1000).",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Thực thi ở Mỹ được thiết kế hỗn hợp. Illinois BIPA được thực thi qua kiện tập thể tư nhân ($1.000 cẩu thả / $5.000 cố ý mỗi vi phạm, một lần bồi thường mỗi phương thức thu thập sau sửa đổi 2024). Texas và Colorado chỉ do tổng chưởng lý thực thi — với khung khắc phục 60 ngày (Colorado kéo dài đến 01.01.2030), còn DCWP ở New York tính mỗi ngày vi phạm là một vi phạm riêng.",
            "Hai sự kiện cấp liên bang đáng theo dõi nhưng không làm ngừng các nghĩa vụ: Executive Order 14365 (ký 11.12.2025) gây áp lực lên các bang qua nguồn kinh phí, và vụ kiện xAI v. Weiser (D. Colo.) đã tạm ngừng thi hành SB 24-205 cũ — vốn được thay bằng ADMT Act từ 01.01.2027.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "US State AI Kit ($79) biến bản đồ này thành tài liệu: ma trận luật các bang với trạng thái tháng 12/2026 của từng nghĩa vụ, mẫu đánh giá tác động ADMT, gói thông báo và công bố (thông báo ứng viên NYC, đồng ý Illinois AIVIA, công bố chatbot Utah, thông báo tại điểm tương tác Colorado), danh mục hệ thống AI, bộ câu hỏi thẩm định nhà cung cấp và hướng dẫn kiểm toán NYC. Word/PDF + Excel, 2–4 giờ hoàn thành — mọi sự kiện đều được xác minh theo nguồn sơ cấp liệt kê trong file SOURCES của kit.",
          ],
        },
      ],
      faq: [
        {
          q: "Chưa có luật AI liên bang — luật của các bang có thực sự áp dụng cho công ty tôi?",
          a: "Có, và chúng không chờ Washington. Năm 2025 có 1.208 dự luật AI được đệ trình ở các bang (145 được thông qua), đến tháng 3/2026 thêm 1.561 nữa. Luật các bang áp dụng cả với công ty ngoài nước Mỹ khi hệ thống của họ ảnh hưởng tới người dùng tại đó. EO 14365 gây áp lực qua kinh phí, nhưng thực sự bị tạm ngừng chỉ có Colorado SB 24-205 đang bị kiện — và nó được thay bằng SB 26-189.",
        },
        {
          q: "Đạo luật nào nguy hiểm nhất cho một đội nhỏ?",
          a: "Illinois BIPA — kiện tập thể tư nhân $1.000–$5.000/người/vi phạm, còn tính năng sinh trắc (đăng nhập bằng mặt, xác minh giấy tờ) dễ thêm mà không nhận ra nghĩa vụ. Thứ hai là NYC LL 144: $500–$1.500/vi phạm, tính theo từng ngày, cộng hồ sơ thông báo. Từ 01.01.2027 Colorado tham gia.",
        },
        {
          q: "Colorado SB 26-189 yêu cầu cụ thể những gì?",
          a: "Nó thay SB 24-205 bằng khung \"thông báo và công bố\" cho ADMT ảnh hưởng đáng kể tới quyết định hệ trọng: tài liệu nhà phát triển (mục đích, nhóm dữ liệu huấn luyện, giới hạn, hướng dẫn xem xét bởi con người), thông báo tại điểm tương tác, giải thích dễ hiểu trong 30 ngày sau kết quả bất lợi, quyền sửa dữ liệu và yêu cầu xem xét bởi con người, lưu hồ sơ 3 năm. Không còn nghĩa vụ đánh giá tác động hằng năm — nhưng quy định cuối của AG dự kiến trước 01.01.2027.",
        },
        {
          q: "Quy tắc minh bạch của California có áp dụng khi công ty tôi không ở California?",
          a: "Nếu dịch vụ generative của bạn tiếp tới người dùng ở California — có: nghĩa vụ SB 942/SB 1000 (dữ liệu nguồn gốc, công bố, giao diện phát hiện) áp dụng cho nhà cung cấp phục vụ người California, và SB 1000 đã bỏ ngưỡng 1 triệu người dùng/tháng trước đây. Nghĩa vụ AB 2013 áp dụng cho mô hình phát hành từ 01.01.2022.",
        },
        {
          q: "Colorado SB 24-205 đã \"chết\"?",
          a: "Thực tế là có: thi hành bị tạm ngừng bởi tòa trong xAI v. Weiser (tháng 4/2026), và tháng 5/2026 cơ quan lập pháp đã bãi bỏ rồi ban hành lại thành SB 26-189, hiệu lực từ 01.01.2027. Hãy chuẩn bị theo khung ADMT — thông báo, công bố, hồ sơ — chứ không theo chế độ quản trị rủi ro và đánh giá hằng năm cũ.",
        },
      ],
      cta: {
        title: "Sẵn sàng cho làn sóng 01.01.2027 trong một buổi tối",
        text: "Chạy kiểm tra miễn phí trước — xem sản phẩm của bạn kích hoạt luật bang nào. Sau đó lấy kit và điền mẫu: thông báo, đồng ý, hướng dẫn kiểm toán và danh mục.",
        primaryLabel: "US State AI Kit — $79",
        primaryHref: "/pay/en/",
        checkerLabel: "Kiểm tra miễn phí trước",
        telegramNote: "Chúng tôi theo dõi thay đổi luật AI hằng ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("us-ai-laws", "vi"),
        { href: "/tools/chatbot-disclosure", label: "Miễn phí: trình tạo công bố chatbot" },
        { href: "/tools/deadline-calculator", label: "Miễn phí: máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Sự kiện được xác minh theo nguồn sơ cấp (leg.colorado.gov, leginfo.ca.gov, capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov) tính đến 13/12/2026; việc xây dựng quy định vẫn đang tiếp diễn — hãy xác minh trước khi ra quyết định.",
    },
    meta: {
      title: "Luật AI các bang Mỹ 2026–2027: Colorado ADMT, California, Texas TRAIGA — cần làm gì",
      description:
        "Bản đồ luật AI các bang cho đội nhỏ: nghĩa vụ Colorado SB 26-189 từ 01.01.2027, quy tắc nguồn gốc California SB 942/SB 1000, quy định cấm Texas TRAIGA từ 01.01.2026, Illinois BIPA/AIVIA, kiểm toán NYC LL 144, Utah SB 149. Thông báo, đồng ý và kit $79.",
    },
  },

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
            "01.03.2027 — quy định gắn nhãn tại Điều 9, luật 243-FZ có hiệu lực: các nền tảng có hơn 500.000 người dùng hằng ngày từ Nga phải cung cấp khả năng gắn nhãn nội dung AI, còn việc gắn nhãn vẫn là quyền của người dùng. Gắn nhãn bắt buộc với nhà phát triển mô hình nền tảng lớn chỉ áp dụng khi dự luật số 131978-8 được thông qua.",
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
          a: "Gắn nhãn là quyền của người dùng, không phải nghĩa vụ của chủ sở hữu, và vẫn là quyền sau 01.03.2027. Từ ngày này, nghĩa vụ mới chỉ áp dụng với các nền tảng có hơn 500.000 người dùng hằng ngày từ Nga: cung cấp khả năng gắn nhãn; gắn nhãn bắt buộc với nhà phát triển mô hình nền tảng lớn chỉ khi dự luật số 131978-8 được thông qua. Vẫn hãy xây cơ chế sớm: sửa sản phẩm phút chót tốn kém hơn.",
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

  "korea-ai-act": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · AI Basic Act (Law No. 20676) + PIPA",
      title: "AI Basic Act Hàn Quốc: nhà cung cấp và bên triển khai cần làm gì từ 22.01.2026",
      subtitle:
        "Bản đồ tiếng Việt về luật khung của Hàn Quốc (Framework Act on the Development of AI and the Establishment of a Trust Base) — minh bạch cho AI tạo sinh, nghĩa vụ tác động cao (high-impact), quy định đại diện nội địa (domestic agent) và mức phạt đến 30 triệu won — cùng mẫu biểu bạn điền được trong một buổi tối.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng",
          bullets: [
            "21.01.2025 — AI Basic Act (Law No. 20676) được công bố.",
            "22.01.2026 — luật có hiệu lực cùng nghị định thi hành (Enforcement Decree): nghĩa vụ minh bạch cho AI tạo sinh và AI tác động cao, tự đánh giá tác động cao, ngưỡng áp dụng đại diện nội địa.",
            "31.12.2025 — nghị định thi hành được ban hành, cụ thể hóa danh sách lĩnh vực tác động cao và các ngưỡng.",
            "Tháng 1/2027 — hết thời gian ân hạn một năm: bắt đầu áp dụng phạt hành chính (đến 30 triệu won).",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Lập danh mục hệ thống và dịch vụ AI bạn cung cấp cho người dùng tại Hàn Quốc hoặc có tác động đến họ — luật áp dụng ngoài lãnh thổ với AI được sử dụng từ bên ngoài Hàn Quốc.",
            "Rà soát từng kịch bản theo các lĩnh vực tác động cao (y tế, năng lượng, giao thông, tuyển dụng, phân tích sinh trắc học và các lĩnh vực khác được nêu trong nghị định) và lưu hồ sơ tự đánh giá.",
            "Thêm thông báo trước về việc sử dụng AI và nhãn nội dung AI cho các tính năng tạo sinh (Điều 31).",
            "Nếu không có văn phòng tại Hàn Quốc, kiểm tra ngưỡng đại diện nội địa: doanh thu trên 1 nghìn tỷ won, doanh thu dịch vụ AI trên 10 tỷ won, hoặc hơn 1 triệu người dùng trung bình mỗi ngày tại Hàn Quốc.",
            "Nếu huấn luyện mô hình từ 10^26 FLOPs trở lên, hãy chuẩn bị kế hoạch quản trị rủi ro mà MSIT có thể yêu cầu.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Phạt hành chính đến 30 triệu won cho việc không thông báo người dùng về việc sử dụng AI, không bổ nhiệm đại diện nội địa, bỏ qua lệnh khắc phục hoặc từ chối thanh tra. Phạt được áp dụng sau thời gian ân hạn một năm — từ tháng 1/2027. Không có mức phạt theo doanh thu cỡ EU, nhưng bị cơ quan nhà nước thực thi công khai với một dịch vụ nước ngoài chính là kịch bản rủi ro uy tín cần tránh.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Korea AI Kit Core (₩199,000) là bộ tài liệu tự phục vụ: bảng tự đánh giá tác động cao, bộ thông báo trước về việc sử dụng AI, hướng dẫn gắn nhãn nội dung AI, checklist và danh mục cho đại diện nội địa, cùng phần đối chiếu PIPA cho các tính năng AI. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "AI Basic Act có áp dụng với công ty ngoài Hàn Quốc không?",
          a: "Có. Luật áp dụng với doanh nghiệp kinh doanh AI có hệ thống tác động đến người dùng hoặc thị trường tại Hàn Quốc, kể cả khi vận hành từ nước ngoài. Doanh nghiệp nước ngoài vượt ngưỡng doanh thu/người dùng phải bổ nhiệm đại diện nội địa tại Hàn Quốc (domestic agent).",
        },
        {
          q: "AI nào được coi là tác động cao (high-impact)?",
          a: "AI tác động đáng kể đến đời sống, an toàn hoặc quyền cơ bản của con người — nghị định thi hành nêu các lĩnh vực như y tế, năng lượng, giao thông, tuyển dụng và phân tích sinh trắc học. Bạn tự đánh giá trước khi triển khai và có thể yêu cầu MSIT đánh giá.",
        },
        {
          q: "Có phải gắn nhãn nội dung do AI tạo không?",
          a: "Nhà vận hành AI tạo sinh phải xác định nội dung do AI tạo, và cần thông báo rõ ràng khi âm thanh, hình ảnh hoặc video do AI tạo khó phân biệt với sản phẩm do con người tạo. Điều này song song với nghĩa vụ minh bạch của Điều 50 EU AI Act.",
        },
        {
          q: "Mức phạt là bao nhiêu?",
          a: "Đến 30 triệu won mỗi vi phạm cho việc thiếu thông báo cho người dùng, thiếu đại diện nội địa, bỏ qua lệnh khắc phục hoặc từ chối thanh tra — áp dụng sau thời gian ân hạn một năm (từ tháng 1/2027).",
        },
        {
          q: "Có cần luật sư không?",
          a: "Với tính năng tạo sinh thông thường — không: nghĩa vụ là thông báo, gắn nhãn và tự đánh giá, đều làm được bằng mẫu biểu. Luật sư cần cho trường hợp triển khai hệ thống tác động cao (tuyển dụng, y tế, tài chính) và để rà soát việc bổ nhiệm đại diện nội địa.",
        },
      ],
      cta: {
        title: "Sẵn sàng cho Hàn Quốc trong một buổi tối",
        text: "Chạy kiểm tra miễn phí trước — xem nghĩa vụ của bạn theo AI Basic Act gắn với thời hạn. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Korea AI Kit Core — ₩199,000",
        primaryHref: "/pay/ko/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("korea-ai-act", "vi"),
        { href: "/tools/ai-label", label: "Trình tạo nhãn nội dung AI" },
        { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản hiện hành của luật, nghị định thi hành và hướng dẫn của MSIT trước khi ra quyết định.",
    },
    meta: {
      title: "AI Basic Act Hàn Quốc: nghĩa vụ từ 22.01.2026 — checklist cho nhà cung cấp",
      description:
        "AI Basic Act của Hàn Quốc (Law No. 20676) có hiệu lực từ 22.01.2026: minh bạch cho AI tạo sinh, tự đánh giá tác động cao, ngưỡng đại diện nội địa, phạt đến 30 triệu won. Mẫu biểu và checklist bằng tiếng Việt.",
    },
  },

  "japan-ai-act": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · AI Promotion Act (Act No. 74 of 2025) + APPI",
      title: "AI Promotion Act Nhật Bản và APPI: bản đồ nhẹ nhàng cho sản phẩm của bạn",
      subtitle:
        "Nhật Bản điều tiết AI nhẹ nhàng: AI Promotion Act (Act No. 74 of 2025, có hiệu lực từ 04.06.2025) không có phạt tiền và đề nghị doanh nghiệp hợp tác với các biện pháp của chính phủ — trong khi APPI điều hành dữ liệu cá nhân trong AI. Đây là những gì cần ghi hồ sơ và những gì cần theo dõi.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng",
          bullets: [
            "28.05.2025 — AI Promotion Act (Act No. 74 of 2025) được Quốc hội (Diet) thông qua.",
            "04.06.2025 — phần lớn quy định có hiệu lực: Trụ sở Chiến lược AI (AI Strategy Headquarters) trong Nội các, nghĩa vụ của doanh nghiệp hợp tác với các biện pháp của chính phủ.",
            "2025–2026 — AI Guidelines for Business là tài liệu tham chiếu quản trị liên ngành của chính phủ; Basic AI Plan đang được hoàn thiện.",
            "Luôn luôn — APPI áp dụng đầy đủ với xử lý dữ liệu cá nhân bằng AI: giới hạn mục đích, báo cáo sự cố cho PPC, quyền yêu cầu cung cấp thông tin.",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Duy trì danh mục AI có người phụ trách — lớp nền cho mọi khung quy định của Nhật Bản.",
            "Cập nhật chính sách quyền riêng tư và thông báo để bao phủ xử lý dữ liệu cá nhân bằng AI (APPI): mục đích, chuyển giao cho bên thứ ba, quyền yêu cầu cung cấp/đính chính.",
            "Áp dụng tự đánh giá theo AI Guidelines for Business và lưu hồ sơ — đây là tài liệu tham chiếu mà cơ quan quản lý và tòa án nhìn vào.",
            "Thêm thông báo mềm về việc sử dụng AI và nhãn nội dung cho các tính năng tạo sinh.",
            "Theo dõi Basic AI Plan và hướng dẫn của PPC; cập nhật chính sách khi chúng thay đổi.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "AI Promotion Act không quy định hình phạt; thực thi mang tính hợp tác — nhưng việc công khai nêu tên vẫn có thể xảy ra với các vi phạm quyền đáng kể, và ở Nhật Bản dư luận tự thân đã là rủi ro kinh doanh. APPI mới có sức mạnh thực thi: lệnh của PPC, các vụ thực thi được công bố và trách nhiệm hình sự với việc đánh cắp hoặc lạm dụng cơ sở dữ liệu. Lớp tuân thủ thực tế cho AI tại Nhật Bản là bảo vệ dữ liệu cộng với quản trị luật mềm được ghi hồ sơ.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Japan AI Kit Core (¥23,000) là bộ tài liệu tự phục vụ: chính sách sử dụng AI phù hợp với AI Guidelines for Business, mẫu thông báo và cung cấp thông tin APPI cho tính năng AI, checklist quyết định tự động hóa, và bảng theo dõi Basic AI Plan. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "AI Promotion Act có đặt nghĩa vụ cho doanh nghiệp của tôi không?",
          a: "Không có nghĩa vụ cứng: doanh nghiệp được đề nghị nỗ lực hợp lý để hợp tác với các biện pháp của chính phủ. Không có hình phạt — nhưng chính phủ có thể điều tra các vi phạm quyền đáng kể và phản hồi, kể cả bằng cách công bố các vụ việc.",
        },
        {
          q: "Vậy Nhật Bản có an toàn cho sản phẩm AI không?",
          a: "Nhật Bản đặt đổi mới lên hàng đầu, nhưng APPI áp dụng đầy đủ với AI: mục đích hợp pháp, thông báo, báo cáo sự cố cho PPC, quyền yêu cầu cung cấp thông tin và đính chính, cùng xử lý cẩn trọng các quyết định tự động hóa. Phần lớn rủi ro thực thi ở Nhật Bản là rủi ro bảo vệ dữ liệu.",
        },
        {
          q: "AI Guidelines for Business là gì?",
          a: "Hướng dẫn luật mềm liên ngành của chính phủ về phát triển và sử dụng AI: quản trị, đánh giá rủi ro và thực hành minh bạch. Tự nguyện — nhưng đây là tài liệu tham chiếu mà mọi người tại Nhật Bản nhìn vào, và việc áp dụng nó là hồ sơ với chi phí thấp.",
        },
        {
          q: "Có cần gắn nhãn nội dung do AI tạo tại Nhật Bản không?",
          a: "Hiện nay không theo luật. AI Guidelines for Business khuyến nghị minh bạch về việc sử dụng AI và gắn nhãn khi khả thi — chúng tôi khuyến nghị tuân theo cho người dùng tại Nhật Bản; đây sẽ là nền tảng của thực thi mềm trong tương lai.",
        },
        {
          q: "Tôi nên theo dõi những gì?",
          a: "Basic AI Plan, các cập nhật của AI Guidelines for Business, và hướng dẫn của PPC về dịch vụ LLM và AI. RegKit Monitor theo dõi cả ba cho bạn.",
        },
      ],
      cta: {
        title: "Xây lớp quản trị cho Nhật Bản ngay tối nay",
        text: "Chạy kiểm tra miễn phí trước — xem nơi APPI và khung luật mềm chạm đến sản phẩm của bạn. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Japan AI Kit Core — ¥23,000",
        primaryHref: "/pay/ja/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("japan-ai-act", "vi"),
        { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản hiện hành của Act No. 74 of 2025, APPI và các hướng dẫn trước khi ra quyết định.",
    },
    meta: {
      title: "AI Promotion Act Nhật Bản (Act No. 74 of 2025) + APPI: cần ghi hồ sơ gì",
      description:
        "AI Promotion Act của Nhật Bản (có hiệu lực từ 04.06.2025) không có hình phạt — ưu tiên hợp tác. APPI áp dụng với dữ liệu cá nhân trong AI. AI Guidelines for Business, Basic AI Plan, hướng dẫn PPC: checklist và mẫu biểu bằng tiếng Việt.",
    },
  },

  "uu-pdp": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · PDP Law 27/2022 + GR 33/2026",
      title: "PDP Law Indonesia và GR 33/2026: nhà cung cấp cần làm gì ngay bây giờ",
      subtitle:
        "Bản đồ tiếng Việt về nghĩa vụ Bảo vệ Dữ liệu Cá nhân của Indonesia — có hiệu lực từ 17.10.2024, được chi tiết hóa bởi GR 33/2026 từ 16.01.2027 — cùng đăng ký PSE và quy tắc đạo đức AI tự nguyện. Thời hạn, mức phạt và mẫu biểu sẵn sàng.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng",
          bullets: [
            "17.10.2024 — PDP Law (Law 27/2022) có hiệu lực đầy đủ sau hai năm chuyển tiếp: căn cứ hợp pháp, thông báo, quyền, an ninh, thông báo vi phạm.",
            "16.07.2026 — Government Regulation No. 33 of 2026 (văn bản hướng dẫn thi hành) được công bố.",
            "16.01.2027 — GR 33/2026 có hiệu lực: quy định chi tiết về căn cứ hợp pháp, DPIA, DPO, chuyển giao và chế tài (phạt đến 2% doanh thu hằng năm, tính trên tổng doanh thu).",
            "Luôn luôn — nghĩa vụ thông báo vi phạm trong 72 giờ bắt đầu tính từ thời điểm xác định chắc chắn có vi phạm, kể cả khi chỉ một người bị ảnh hưởng.",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Vẽ bản đồ dữ liệu cá nhân bạn xử lý về người tại Indonesia và các căn cứ hợp pháp — PDP Law áp dụng ngoài lãnh thổ với xử lý có hậu quả pháp lý tại Indonesia.",
            "Xác minh đăng ký PSE cho mọi hệ thống điện tử phục vụ Indonesia (website, ứng dụng, API) — không đăng ký bị xử lý bằng chặn truy cập.",
            "Thêm kênh phản đối quyết định tự động hóa: chủ thể dữ liệu có thể từ chối các quyết định được đưa ra hoàn toàn bằng phương tiện tự động, kể cả profiling (Điều 10).",
            "Chuẩn bị mẫu thông báo vi phạm 72 giờ và danh sách liên hệ trước khi cần đến.",
            "Soạn DPIA và bổ nhiệm hoặc rà soát DPO — GR 33/2026 nêu rõ AI và machine learning là “công nghệ mới” cho đánh giá tác động.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Phạt hành chính đến 2% doanh thu hằng năm, kèm cảnh cáo, đình chỉ và lệnh xóa; trách nhiệm hình sự với việc tiết lộ trái phép và đánh cắp dữ liệu. Indonesia chưa có luật AI ràng buộc — công văn SE 9/2023 của Komdigi đặt các nguyên tắc đạo đức AI tự nguyện. Nhưng thực thi PDP đang chuyển sang cơ quan giám sát mới, và rủi ro lớn nhất với sản phẩm nhỏ là xử lý sai yêu cầu quyền hoặc thông báo vi phạm chậm.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Indonesia PDP Kit ($99) là bộ tài liệu tự phục vụ: danh mục tuân thủ PDP, mẫu thông báo quyền riêng tư và căn cứ hợp pháp, quy trình phản đối quyết định tự động hóa Điều 10, bộ thông báo vi phạm 72 giờ, bảng làm việc DPIA và DPO, và checklist đăng ký PSE. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "PDP Law có áp dụng với công ty ngoài Indonesia không?",
          a: "Có — hiệu lực ngoài lãnh thổ: bao phủ xử lý ngoài Indonesia có hậu quả pháp lý tại Indonesia. GR 33/2026 xác nhận cùng phạm vi.",
        },
        {
          q: "Đăng ký PSE là gì và tại sao quan trọng?",
          a: "Nhà cung cấp hệ thống điện tử phục vụ Indonesia phải đăng ký PSE theo khung GR 71/2019. Indonesia thực thi bằng cách chặn các dịch vụ chưa đăng ký — hãy kiểm tra trạng thái của bạn trước tiên.",
        },
        {
          q: "GR 33/2026 thay đổi những gì?",
          a: "Văn bản hướng dẫn thi hành (công bố 16.07.2026, hiệu lực 16.01.2027) chi tiết hóa căn cứ hợp pháp, nghĩa vụ DPIA và DPO, cơ chế chuyển giao, quy tắc vi phạm 72 giờ và cách tính phạt — doanh thu là tổng doanh thu, và trần vẫn là 2% mỗi năm.",
        },
        {
          q: "Có thể dùng AI trên dữ liệu cá nhân tại Indonesia không?",
          a: "Có, theo quy định của PDP Law: căn cứ hợp pháp, minh bạch và quyền của chủ thể dữ liệu phản đối các quyết định hoàn toàn tự động có tác động đáng kể (Điều 10). GR 33/2026 coi AI là “công nghệ mới” liên quan đến đánh giá tác động. Công văn đạo đức SE 9/2023 là tự nguyện.",
        },
        {
          q: "Mức phạt là bao nhiêu?",
          a: "Phạt hành chính đến 2% doanh thu hằng năm, kèm cảnh cáo, đình chỉ và lệnh xóa; trách nhiệm hình sự với tiết lộ trái phép và đánh cắp dữ liệu. Thực thi đang chuyển sang cơ quan giám sát mới.",
        },
      ],
      cta: {
        title: "Sẵn sàng PDP trước khi GR 33/2026 có hiệu lực",
        text: "Chạy kiểm tra miễn phí trước — xem nghĩa vụ PDP của bạn gắn với thời hạn. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Indonesia PDP Kit — $99",
        primaryHref: "/pay/id/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("uu-pdp", "vi"),
        { href: "/tools/ai-label", label: "Trình tạo nhãn nội dung AI" },
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản hiện hành của Law 27/2022 và GR 33/2026 trước khi ra quyết định.",
    },
    meta: {
      title: "PDP Law Indonesia 27/2022 & GR 33/2026: nghĩa vụ, đăng ký PSE, mức phạt",
      description:
        "PDP Law Indonesia có hiệu lực từ 17.10.2024; GR 33/2026 hiệu lực 16.01.2027 (DPIA, DPO, chuyển giao, phạt 2%); đăng ký PSE; phản đối quyết định tự động hóa Điều 10; thông báo vi phạm 72 giờ. Checklist bằng tiếng Việt.",
    },
  },

  "lgpd-brasil": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · LGPD (Lei 13.709/2018) + PL 2338/2023",
      title: "Brazil cho sản phẩm AI: nghĩa vụ LGPD hôm nay, PL 2338/2023 ngày mai",
      subtitle:
        "Bản đồ tiếng Việt về Brazil: LGPD được ANPD thực thi với mức phạt đến 2% doanh thu (trần 50 triệu real Brazil) — kể cả huấn luyện AI trên dữ liệu cá nhân — và dự luật AI PL 2338/2023 thêm một lớp theo rủi ro. Xây một lần, bao phủ cả hai.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng",
          bullets: [
            "01.08.2021 — chế tài ANPD theo LGPD có hiệu lực: phạt đến 2% doanh thu, trần 50 triệu real Brazil cho mỗi vi phạm.",
            "10.12.2024 — Thượng viện thông qua dự luật AI PL 2338/2023 (theo rủi ro, hệ thống SIA do ANPD phối hợp).",
            "2026 — PL 2338/2023 ở Hạ viện: tính đến tháng 11/2026 đang chờ báo cáo của báo cáo viên (rapporteur) trong Ủy ban đặc biệt. Chưa thành luật.",
            "2024 — ANPD đã hạn chế huấn luyện AI của Meta trên dữ liệu cá nhân của người Brazil: quy định dữ liệu đã áp dụng với AI ngay hôm nay.",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Vẽ bản đồ căn cứ pháp lý LGPD cho mọi cách dùng AI, kể cả dữ liệu huấn luyện — hồ sơ tài liệu là tuyến phòng thủ chính của bạn.",
            "Triển khai kênh Điều 20: người dùng có thể yêu cầu xem xét lại các quyết định được đưa ra hoàn toàn dựa trên xử lý tự động (tín dụng, chấm điểm, truy cập). Cung cấp tiêu chí và người xem xét là con người.",
            "Làm mới thông báo quyền riêng tư để bao phủ tính năng AI và profiling.",
            "Đăng ký hoặc xác nhận encarregado (DPO) và các kênh liên hệ với ANPD.",
            "Chạy phân loại rủi ro các cách dùng AI của bạn theo văn bản Thượng viện để đón đầu PL 2338/2023 — logic của nó phản chiếu EU AI Act, nên một chương trình có thể bao phủ cả hai.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Chế tài LGPD đang có hiệu lực: phạt đến 2% doanh thu (trần 50 triệu real Brazil) cho mỗi vi phạm, cảnh cáo công khai, chặn và cấm một phần. Dự luật AI đang chờ phản chiếu mức đó cho vi phạm AI. Thực thi có ví dụ thực: lệnh phòng ngừa 2024 của ANPD chống huấn luyện AI của Meta cho thấy ANPD coi huấn luyện AI là xử lý dữ liệu cá nhân.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Brazil LGPD+AI Kit (R$549) là bộ tài liệu tự phục vụ: bản đồ căn cứ pháp lý LGPD cho AI, quy trình xem xét lại quyết định tự động hóa Điều 20, mẫu thông báo quyền riêng tư và encarregado, bảng làm việc căn cứ cho dữ liệu huấn luyện, và checklist sẵn sàng PL 2338/2023 đối chiếu văn bản Thượng viện. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "Brazil đã có luật AI chưa?",
          a: "Chưa. PL 2338/2023 được Thượng viện thông qua ngày 10.12.2024 và vẫn còn ở Hạ viện — tính đến tháng 11/2026 đang chờ báo cáo của báo cáo viên (rapporteur). Cho đến khi được ban hành, LGPD là lớp ràng buộc cho AI xử lý dữ liệu cá nhân.",
        },
        {
          q: "LGPD yêu cầu gì cho AI hôm nay?",
          a: "Căn cứ hợp pháp cho mọi xử lý (kể cả dữ liệu huấn luyện), minh bạch, quyền chủ thể dữ liệu, và quyền Điều 20 yêu cầu xem xét lại các quyết định hoàn toàn tự động. ANPD thực thi với phạt đến 2% doanh thu (trần 50 triệu real Brazil).",
        },
        {
          q: "Có thể huấn luyện mô hình trên dữ liệu cá nhân của người Brazil không?",
          a: "Chỉ với căn cứ pháp lý hợp lệ và tuân thủ được ghi hồ sơ. Năm 2024 ANPD đã hạn chế việc Meta dùng dữ liệu của người Brazil để huấn luyện AI trên đúng các căn cứ này. Vẽ bản đồ dữ liệu, chọn căn cứ, giữ hồ sơ.",
        },
        {
          q: "PL 2338/2023 sẽ thay đổi gì?",
          a: "Văn bản Thượng viện cấm các cách dùng rủi ro quá mức, thêm nghĩa vụ cho AI rủi ro cao (đánh giá tác động, quản trị, giám sát của con người), tạo hệ thống quốc gia (SIA) do ANPD phối hợp, và đặt hình phạt đến 50 triệu real Brazil / 2% doanh thu. Logic rủi ro bám sát EU AI Act.",
        },
        {
          q: "Có cần luật sư không?",
          a: "Với SaaS thông thường — không: nghĩa vụ LGPD là quy trình và tài liệu, làm được bằng mẫu biểu. Luật sư cần cho chấm điểm tín dụng/nhân sự, dữ liệu nhạy cảm và khi PL 2338/2023 được ban hành.",
        },
      ],
      cta: {
        title: "Bao phủ Brazil trong một buổi tối",
        text: "Chạy kiểm tra miễn phí trước — xem nghĩa vụ LGPD và mức phơi nhiễm PL 2338/2023 của bạn. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Brazil LGPD+AI Kit — R$549",
        primaryHref: "/pay/pt/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("lgpd-brasil", "vi"),
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
        { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản LGPD hiện hành và tình trạng PL 2338/2023 trước khi ra quyết định.",
    },
    meta: {
      title: "LGPD Brazil cho AI + tình trạng PL 2338/2023: checklist cho nhà cung cấp",
      description:
        "Brazil: LGPD được ANPD thực thi (phạt đến 2%, trần 50 triệu real Brazil), xem xét lại quyết định tự động hóa Điều 20, căn cứ pháp lý huấn luyện AI; PL 2338/2023 ở Hạ viện. Checklist và mẫu biểu bằng tiếng Việt.",
    },
  },

  "mexico-datos": {
    data: {
      badge: "Cập nhật: tháng 12/2026 · LFPDPPP mới (DOF 20.03.2025)",
      title: "Chế độ bảo vệ dữ liệu mới của Mexico: sản phẩm AI cần làm gì",
      subtitle:
        "Bản đồ tiếng Việt về LFPDPPP mới của Mexico — có hiệu lực từ 21.03.2025, giám sát chuyển từ INAI đã giải thể sang Secretaría Anticorrupción y Buen Gobierno, mức phạt đến 320.000 UMA — cùng ý nghĩa với huấn luyện AI và các quyết định tự động hóa.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Các thời hạn quan trọng",
          bullets: [
            "20.03.2025 — Ley Federal de Protección de Datos Personales en Posesión de Sujetos Privados (LFPDPPP) mới được công bố trên DOF.",
            "21.03.2025 — chế độ mới có hiệu lực, thay thế luật 2010; INAI bị giải thể và giám sát chuyển sang Secretaría Anticorrupción y Buen Gobierno.",
            "Luôn luôn — quyền ARCO (truy cập, đính chính, hủy bỏ, phản đối) và quyền phản đối xử lý tự động hóa có hậu quả pháp lý hoặc tác động đáng kể (Điều 26).",
            "Chưa có luật AI — Mexico chưa có luật riêng về AI; LFPDPPP không định nghĩa AI. Quy định dữ liệu là lớp tuân thủ AI thực tế.",
          ],
        },
        {
          h2: "Việc cần làm ngay",
          bullets: [
            "Làm mới aviso de privacidad theo văn bản của luật mới và bao phủ việc dùng AI với dữ liệu cá nhân.",
            "Thêm kênh phản đối Điều 26: người dùng có thể phản đối xử lý tự động hóa tạo ra hậu quả pháp lý hoặc ảnh hưởng đáng kể đến họ — cung cấp phương án thủ công thay thế.",
            "Giữ huấn luyện AI trong các mục đích nêu trong thông báo quyền riêng tư; mục đích khác cần đồng ý mới.",
            "Chỉ định người hoặc bộ phận xử lý yêu cầu ARCO và kiểm tra thời hạn trả lời theo luật.",
            "Vẽ bản đồ biện pháp an ninh và hồ sơ giải trình — chế độ mới giữ các nguyên tắc (hợp pháp, giới hạn mục đích, trung thực, chất lượng, tương xứng) và thêm sức mạnh thực thi.",
          ],
        },
        {
          h2: "Trách nhiệm pháp lý",
          paragraphs: [
            "Phạt hành chính đến 320.000 UMA (khoảng MX$36 triệu) và gấp đôi cho vi phạm liên quan dữ liệu nhạy cảm, kèm khiển trách công khai. Mexico chưa có luật riêng về AI — nhưng quyền phản đối quyết định tự động hóa và giới hạn mục đích khiến bảo vệ dữ liệu trở thành con đường thực thi chính cho sản phẩm AI.",
          ],
        },
        {
          h2: "RegKit giúp gì",
          paragraphs: [
            "Mexico Data+AI Kit (MX$2,490) là bộ tài liệu tự phục vụ: mẫu thông báo quyền riêng tư phù hợp với LFPDPPP mới, quy trình phản đối xử lý tự động hóa Điều 26, phụ lục đồng ý mục đích AI, mẫu yêu cầu ARCO và checklist biện pháp an ninh. Word/PDF + Excel, hoàn thành trong 2–4 giờ, giấy phép cho một công ty.",
          ],
        },
      ],
      faq: [
        {
          q: "Điều gì thay đổi ở Mexico năm 2025?",
          a: "LFPDPPP mới (DOF 20.03.2025, hiệu lực từ 21.03.2025) thay thế luật 2010, INAI bị giải thể (cải cách hiến pháp tháng 12/2024) và giám sát chuyển sang Secretaría Anticorrupción y Buen Gobierno. Chế tài được tính bằng UMA thay vì lương tối thiểu.",
        },
        {
          q: "Mexico có điều tiết AI không?",
          a: "Không bằng đạo luật riêng — không có luật AI và LFPDPPP không định nghĩa AI. Nhưng Điều 26 của luật mới (phản đối xử lý tự động hóa có hậu quả pháp lý hoặc tác động đáng kể) và giới hạn mục đích trên thực tế bao phủ sản phẩm AI.",
        },
        {
          q: "Có thể huấn luyện AI trên dữ liệu cá nhân tại Mexico không?",
          a: "Có, nếu cách dùng phù hợp các mục đích nêu trong thông báo quyền riêng tư; mục đích khác cần đồng ý mới, trừ khi ngoại lệ luật định áp dụng. Ghi hồ sơ căn cứ và giữ thông báo luôn cập nhật.",
        },
        {
          q: "Mức phạt là bao nhiêu?",
          a: "Đến 320.000 UMA (khoảng MX$36 triệu), gấp đôi cho vi phạm dữ liệu nhạy cảm, kèm cảnh cáo công khai — do Secretaría Anticorrupción y Buen Gobierno thực thi.",
        },
        {
          q: "Có cần luật sư không?",
          a: "Với sản phẩm thông thường — không: nghĩa vụ là thông báo, quy trình và hồ sơ, làm được bằng mẫu biểu. Luật sư cần cho dữ liệu nhạy cảm quy mô lớn và quy định theo ngành (tài chính, y tế).",
        },
      ],
      cta: {
        title: "Sẵn sàng cho Mexico trong một buổi tối",
        text: "Chạy kiểm tra miễn phí trước — xem nghĩa vụ LFPDPPP của bạn gắn với câu trả lời. Sau đó lấy kit: điền mẫu theo hướng dẫn.",
        primaryLabel: "Mexico Data+AI Kit — MX$2,490",
        primaryHref: "/pay/es/",
        checkerLabel: "Kiểm tra miễn phí",
        telegramNote: "Chúng tôi theo dõi luật AI mỗi ngày —",
        telegramLabel: "Bản tin Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("mexico-datos", "vi"),
        { href: "/tools/chatbot-disclosure", label: "Trình tạo thông báo chatbot" },
        { href: "/tools/deadline-calculator", label: "Máy tính thời hạn" },
      ],
      disclaimer:
        "Trang này cung cấp thông tin chung, không phải tư vấn pháp lý. Thời hạn và yêu cầu cập nhật đến tháng 12/2026; hãy kiểm tra văn bản hiện hành của LFPDPPP mới trước khi ra quyết định.",
    },
    meta: {
      title: "LFPDPPP Mexico 2025: chế độ dữ liệu mới — nghĩa vụ AI, ARCO, mức phạt",
      description:
        "LFPDPPP mới của Mexico có hiệu lực từ 21.03.2025: INAI giải thể, Secretaría Anticorrupción thực thi, phạt đến 320.000 UMA, phản đối xử lý tự động hóa Điều 26, huấn luyện AI trong phạm vi mục đích của thông báo. Checklist bằng tiếng Việt.",
    },
  },
};

export default pages;
