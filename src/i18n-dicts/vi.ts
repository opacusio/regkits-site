/**
 * Vietnamese dictionary (full UI text: chrome, quiz, results for all
 * jurisdictions). Extracted from i18n.ts so per-language work stays in its
 * own file; imported by src/i18n.ts.
 */
import type { Dictionary } from "@/types";

const VI_OPTS = {
  yes: "Có",
  no: "Không",
  unsure: "Không chắc",
  unknown: "Không biết",
  plan: "Đang lên kế hoạch",
};

export const vi: Dictionary = {
  ui: {
    langLabel: "Ngôn ngữ",
    free: "Miễn phí",
    hero: {
      badge: "Tự đánh giá miễn phí",
      title: "Kiểm tra tuân thủ AI của bạn trong 5 phút",
      subtitle:
        "Trả lời một bảng câu hỏi ngắn và nhận bản đồ sơ bộ về nghĩa vụ của bạn theo EU AI Act, Luật AI cơ bản Hàn Quốc, AI Promotion Act Nhật Bản, Luật AI và PDPL Việt Nam, Luật PDP Indonesia, LGPD Brazil, LFPDPPP Mexico hoặc 243-FZ Nga — kèm đánh giá rủi ro, thời hạn và các bước tiếp theo nên làm.",
      trust: "Không cần đăng ký. Câu trả lời của bạn không rời khỏi trình duyệt.",
    },
    steps: {
      jurisdiction: "Pháp lý",
      quiz: "Câu hỏi",
      result: "Kết quả",
    },
    jurisdictionCards: {
      eu: {
        name: "EU AI Act",
        laws: "Quy định (EU) 2024/1689",
        desc: "Dành cho tổ chức xây dựng hoặc sử dụng AI tại EU: phân loại rủi ro, nghĩa vụ minh bạch và mức phạt lên đến 7% doanh thu toàn cầu.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      us: {
        name: "Luật AI các bang Mỹ",
        laws: "CO SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA · NYC LL 144 · UT SB 149",
        desc: "Cho sản phẩm có người dùng tại Mỹ: nghĩa vụ ADMT ở Colorado từ 01.01.2027, quy tắc minh bạch của California, quy định cấm của Texas, luật dữ liệu sinh trắc học và tuyển dụng Illinois, kiểm toán thiên lệch ở NYC.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      vn: {
        name: "Luật AI Việt Nam + PDPL",
        laws: "Luật 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Dành cho nhà cung cấp và bên triển khai hệ thống AI tại Việt Nam: phân loại rủi ro trước khi ra mắt và quy tắc dữ liệu cá nhân dựa trên đồng ý.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      ru: {
        name: "Nga 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "Dành cho doanh nghiệp làm việc với AI tại Nga: gắn nhãn nội dung AI từ 01.03.2027, chế độ pháp lý thử nghiệm và nghĩa vụ dữ liệu theo 152-FZ.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      kr: {
        name: "Hàn Quốc: Luật AI cơ bản",
        laws: "Framework Act on AI (Law No. 20676) · PIPA",
        desc: "Dành cho nhà cung cấp và người dùng AI có người dùng tại Hàn Quốc: nghĩa vụ AI tác động cao, minh bạch và gắn nhãn, quy định đại diện trong nước — có hiệu lực từ 22.01.2026.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      jp: {
        name: "Nhật Bản: Luật AI + APPI",
        laws: "AI Promotion Act (Act No. 74 of 2025) · APPI",
        desc: "Dành cho nhóm xây dựng hoặc sử dụng AI cho thị trường Nhật: AI Promotion Act ưu tiên đổi mới, hướng dẫn doanh nghiệp và nghĩa vụ APPI với dữ liệu trong AI.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      id: {
        name: "Indonesia: Luật PDP",
        laws: "Law 27/2022 · GR 33/2026",
        desc: "Dành cho nhà cung cấp xử lý dữ liệu cá nhân tại Indonesia: nghĩa vụ PDP có hiệu lực từ 17.10.2024, GR 33/2026 từ 16.01.2027, đăng ký PSE và quy tắc đạo đức AI.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      br: {
        name: "Brazil: LGPD + dự luật AI",
        laws: "LGPD (Lei 13.709/2018) · PL 2338/2023",
        desc: "Dành cho doanh nghiệp phục vụ Brazil: nghĩa vụ LGPD do ANPD thực thi, quyền rà soát quyết định tự động và sự sẵn sàng cho dự luật AI PL 2338/2023.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      mx: {
        name: "Mexico: dữ liệu + AI",
        laws: "LFPDPPP 2025 (DOF 20.03.2025)",
        desc: "Dành cho doanh nghiệp xử lý dữ liệu cá nhân tại Mexico: chế độ LFPDPPP mới từ 21.03.2025, quyền ARCO và quyền phản đối xử lý tự động.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
    },
    quiz: {
      progressOf: "Câu hỏi {n}/{total}",
      back: "Quay lại",
      next: "Tiếp theo",
      seeResults: "Xem kết quả",
      selectHint: "Chọn một phương án để tiếp tục.",
    },
    result: {
      title: "Bức tranh tuân thủ của bạn",
      riskLevelLabel: "Đánh giá rủi ro",
      meter: { minimal: "Tối thiểu", limited: "Giới hạn", high: "Cao" },
      obligationsTitle: "Nghĩa vụ áp dụng",
      stepsTitle: "Các bước tiếp theo nên làm",
      chipNow: "Áp dụng ngay",
      chipFrom: "Từ",
      priorityBadge: "Ưu tiên",
      ctaTitle: "Sẵn sàng đi sâu hơn?",
      ctaPrimary: "Nhận bộ tài liệu tuân thủ — {price}",
      ctaSecondary: "Liên hệ với chúng tôi",
      restart: "Làm lại từ đầu",
      print: "In / Lưu PDF",
      tripwire: {
        badge: "Tiện ích trả phí",
        title: "Báo cáo cá nhân đầy đủ (PDF)",
        text:
          "PDF cá nhân xây dựng từ kết quả kiểm tra của bạn và phiếu thông tin ngắn (gửi ngay sau khi đặt hàng): bản đồ nghĩa vụ đầy đủ, lịch thời hạn gắn với ngày ra mắt sản phẩm và kế hoạch hành động sẵn cho nhóm. Báo cáo kèm mã giảm giá cho bộ kit — về cơ bản tự hoàn vốn.",
        btn: "Đặt báo cáo — {price}",
      },
      email: {
        title: "Nhận kết quả này dạng PDF kèm lịch thời hạn?",
        placeholder: "ban@congty.vn",
        button: "Gửi tôi báo cáo + lịch",
        note:
          "Chỉ khi bạn đồng ý: câu trả lời không rời khỏi trình duyệt — chúng tôi chỉ nhận email và mức rủi ro.",
        success: "Xong — báo cáo sẽ tới hộp thư trong khoảng 1 ngày làm việc.",
        fallback: "Muốn viết trực tiếp? Liên hệ chúng tôi",
      },
      telegram: "Chúng tôi theo dõi thay đổi luật AI hằng ngày — bản tin ngắn, không spam:",
    },
    telegramLabel: "Bản tin Telegram",
    footer:
      "Công cụ này cung cấp thông tin chung, không phải tư vấn pháp lý. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        ml: {
          text: "Hệ thống AI của bạn có sử dụng máy học hoặc tạo nội dung dựa trên LLM không (ví dụ: chatbot, công cụ tạo nội dung, tạo hình ảnh, mô hình phân tích/ML)?",
          options: VI_OPTS,
        },
        euUsers: {
          text: "Có người dùng hoặc khách hàng tại EU tương tác với hệ thống AI của bạn không?",
          options: VI_OPTS,
        },
        highRiskArea: {
          text: "Có trường hợp sử dụng AI nào thuộc các lĩnh vực sau không: việc làm (sàng lọc CV, quyết định thăng chức), giáo dục (chấm điểm, tuyển sinh), chấm điểm tín dụng hoặc định giá bảo hiểm, hạ tầng thiết yếu, nhận diện sinh trắc học, hỗ trợ thực thi pháp luật, nhập cư/tỵ nạn?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        chatbots: {
          text: "Bạn có vận hành chatbot trên website, ứng dụng hoặc kênh nhắn tin không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        content: {
          text: "Bạn có công bố hình ảnh, video, âm thanh hoặc văn bản do AI tạo ra cho công chúng (marketing, mạng xã hội) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        staffUse: {
          text: "Nhân viên của bạn có sử dụng công cụ AI (ChatGPT, Copilot, v.v.) trong công việc không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        gpai: {
          text: "Bạn có tích hợp các mô hình AI đa năng (GPAI) của bên thứ ba (OpenAI, Google, Anthropic, v.v.) không?",
          options: VI_OPTS,
        },
      },
    },
    us: {
      questions: {
        usUsers: {
          text: "Bạn có cung cấp sản phẩm hoặc dịch vụ cho người dùng, khách hàng hoặc nhân viên đang ở Hoa Kỳ không?",
          options: VI_OPTS,
        },
        biometrics: {
          text: "Bạn có thu thập định danh sinh trắc học (nhận diện khuôn mặt, vân tay, giọng nói) của ứng viên, nhân viên hoặc khách hàng — đăng nhập bằng khuôn mặt, xác minh giấy tờ, chấm công sinh trắc học?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        hiring: {
          text: "Bạn có dùng AI hoặc công cụ tự động để sàng lọc, chấm điểm hoặc lọc ứng viên (xếp hạng CV, phân tích phỏng vấn video, bài kiểm tra gamified)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        consequential: {
          text: "Bạn có dùng AI để đưa ra hoặc ảnh hưởng đáng kể đến các quyết định về việc làm, nhà ở, cho vay/tín dụng, bảo hiểm, giáo dục, y tế hoặc dịch vụ công thiết yếu?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        chatbots: {
          text: "Bạn có vận hành chatbot hoặc AI companion tương tác với người tiêu dùng (hỗ trợ khách hàng, bot mang tính cảm xúc hoặc hỗ trợ sức khỏe tâm thần)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        genContent: {
          text: "Bạn có tạo hoặc phân phối nội dung do AI tạo (hình ảnh, video, âm thanh, văn bản) cho người dùng tại California, hoặc huấn luyện/phát hành mô hình generative?",
          options: VI_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Bạn có cung cấp hệ thống AI ra thị trường hoặc triển khai hệ thống AI tại Việt Nam không (của riêng bạn hoặc của bên thứ ba)?",
          options: {
            provide: "Chúng tôi cung cấp hệ thống AI ra thị trường",
            deploy: "Chúng tôi triển khai hệ thống AI (của mình hoặc của bên thứ ba)",
            both: "Cả hai",
            no: "Không / chưa",
          },
        },
        timing: {
          text: "Hệ thống AI của bạn đã vận hành trước ngày 01.03.2026, hay ra mắt sau ngày này?",
          options: {
            before: "Đã vận hành trước 01.03.2026",
            after: "Ra mắt sau 01.03.2026",
          },
        },
        content: {
          text: "Hệ thống của bạn có bao gồm chatbot, nội dung do AI tạo, deepfake hoặc hệ thống gợi ý (recommendation) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        sensitiveArea: {
          text: "Hệ thống có thể được sử dụng trong các lĩnh vực như tín dụng, việc làm, giáo dục, y tế hoặc dịch vụ công không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        pdata: {
          text: "Bạn có thu thập dữ liệu cá nhân của người tại Việt Nam không (khách hàng, người truy cập website, người dùng ứng dụng)?",
          options: VI_OPTS,
        },
        sensitive: {
          text: "Bạn có xử lý dữ liệu nhạy cảm không (sức khỏe, sinh trắc học, vị trí, tài chính, dữ liệu hành vi trực tuyến)?",
          options: VI_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "Công ty của bạn có sử dụng hệ thống AI không (chatbot, tạo nội dung, phân tích ML)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no, plan: VI_OPTS.plan },
        },
        aicontent: {
          text: "Bạn có tạo nội dung bằng AI cho ấn phẩm, quảng cáo hoặc tài liệu không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của khách hàng hoặc nhân viên không (bao gồm website có biểu mẫu)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        deploy: {
          text: "Bạn có kế hoạch đưa AI vào sản phẩm hoặc dịch vụ dành cho khách hàng không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        epr: {
          text: "Bạn có biết những hệ thống nào của mình có thể thuộc chế độ pháp lý thử nghiệm (EPR) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no, unknown: VI_OPTS.unknown },
        },
      },
    },
    kr: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        krUsers: {
          text: "Có người dùng hoặc khách hàng tại Hàn Quốc tương tác với sản phẩm hoặc dịch vụ AI của bạn không?",
          options: VI_OPTS,
        },
        highImpactArea: {
          text: "AI của bạn có được sử dụng trong các lĩnh vực mà Luật AI cơ bản coi là tác động cao không: y tế, năng lượng, giao thông, tuyển dụng/việc làm, phân tích sinh trắc học, hoặc các lĩnh vực khác được nêu trong nghị định thực thi?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        genContent: {
          text: "Bạn có tạo hoặc công bố hình ảnh, video, âm thanh hoặc văn bản do AI tạo ra không (kể cả nội dung khó phân biệt với nội dung do con người tạo)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        chatbots: {
          text: "Bạn có vận hành AI tạo sinh hoặc chatbot cho người dùng tại Hàn Quốc không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        noKrOffice: {
          text: "Công ty của bạn có hoạt động bên ngoài Hàn Quốc mà không có văn phòng tại Hàn Quốc không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        bigModel: {
          text: "Bạn có huấn luyện mô hình AI với tính toán từ 10^26 FLOPs trở lên, hoặc vận hành dịch vụ AI quy mô lớn không?",
          options: VI_OPTS,
        },
      },
    },
    jp: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        jpUsers: {
          text: "Có người dùng hoặc khách hàng tại Nhật Bản tương tác với sản phẩm hoặc dịch vụ AI của bạn không?",
          options: VI_OPTS,
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của người tại Nhật Bản (khách hàng, người truy cập website, người dùng ứng dụng) không — kể cả thông qua AI?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        genContent: {
          text: "Bạn có tạo hoặc công bố hình ảnh, video, âm thanh hoặc văn bản do AI tạo ra không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        chatbots: {
          text: "Bạn có vận hành chatbot hoặc dịch vụ AI tạo sinh không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        autoDecisions: {
          text: "Hệ thống của bạn có đưa ra quyết định tự động với tác động đáng kể đến con người không (chấm điểm, định giá, tuyển dụng, chặn truy cập, hệ thống gợi ý quyết định quyền tiếp cận)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
      },
    },
    id: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        idUsers: {
          text: "Có người dùng hoặc khách hàng tại Indonesia tương tác với sản phẩm hoặc dịch vụ AI của bạn không?",
          options: VI_OPTS,
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của người tại Indonesia (khách hàng, người truy cập website, người dùng ứng dụng) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        pse: {
          text: "Bạn có vận hành hệ thống điện tử cho thị trường Indonesia không (website, ứng dụng, API)? Nếu có — hệ thống đã được đăng ký PSE chưa?",
          options: {
            yes: "Có, đã đăng ký PSE",
            plan: "Đang vận hành, chưa đăng ký",
            no: "Không có hệ thống điện tử",
            unknown: "Không chắc",
          },
        },
        autoDecisions: {
          text: "Hệ thống của bạn có đưa ra quyết định tự động hoặc hồ sơ hóa (profiling) với tác động đáng kể không (chấm điểm, định giá, quyền tiếp cận, kiểm duyệt)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        aicontent: {
          text: "Bạn có tạo hoặc công bố nội dung do AI tạo ra cho công chúng không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
      },
    },
    br: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        brUsers: {
          text: "Có người dùng hoặc khách hàng tại Brazil tương tác với sản phẩm hoặc dịch vụ AI của bạn không?",
          options: VI_OPTS,
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của người tại Brazil (khách hàng, người truy cập website, người dùng ứng dụng) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        autoDecisions: {
          text: "Hệ thống của bạn có đưa ra quyết định tự động ảnh hưởng đến con người không (tín dụng, chấm điểm, định giá, tuyển dụng, quyền tiếp cận, kiểm duyệt)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        aitrain: {
          text: "Bạn có huấn luyện hoặc tinh chỉnh (fine-tune) mô hình AI trên dữ liệu cá nhân không (của bạn hoặc của khách hàng)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        aiRiskyArea: {
          text: "AI có được sử dụng trong các lĩnh vực mà dự luật AI coi là rủi ro cao không: việc làm, tín dụng, giáo dục, y tế, dịch vụ thiết yếu, an toàn?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
      },
    },
    mx: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        mxUsers: {
          text: "Có người dùng hoặc khách hàng tại Mexico tương tác với sản phẩm hoặc dịch vụ AI của bạn không?",
          options: VI_OPTS,
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của người tại Mexico (khách hàng, người truy cập website, người dùng ứng dụng) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        autoDecisions: {
          text: "Hệ thống của bạn có thực hiện xử lý tự động tạo ra hiệu lực pháp lý hoặc ảnh hưởng đáng kể đến con người không (chấm điểm, định giá, quyền tiếp cận, chặn truy cập)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        aitrain: {
          text: "Bạn có sử dụng dữ liệu cá nhân để huấn luyện hoặc vận hành mô hình AI không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        notice: {
          text: "Bạn có thông báo quyền riêng tư (aviso de privacidad) được cập nhật cho việc sử dụng AI không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Quy định (EU) 2024/1689 (EU AI Act).",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao (Phụ lục III)",
          detail:
            "Trường hợp sử dụng AI của bạn thuộc các lĩnh vực rủi ro cao Phụ lục III (việc làm, giáo dục, tín dụng/bảo hiểm, hạ tầng thiết yếu, sinh trắc học, thực thi pháp luật, nhập cư). Theo AI Omnibus (Quy định 2026/1744), nghĩa vụ rủi ro cao áp dụng từ 02.12.2027 (hệ thống gắn trong Phụ lục I — từ 02.08.2028): yêu cầu quản trị rủi ro, quản trị dữ liệu, ghi nhật ký, giám sát của con người và đánh giá phù hợp.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Bạn tương tác với người dùng qua chatbot hoặc công bố nội dung do AI tạo. Nghĩa vụ minh bạch theo Điều 50 áp dụng: người dùng phải được thông báo rằng họ đang trò chuyện với AI, và nội dung do AI tạo phải được gắn nhãn.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố rủi ro cao hay nghĩa vụ minh bạch trong câu trả lời của bạn. Nghĩa vụ cơ bản vẫn áp dụng với mọi tổ chức: năng lực về AI (Điều 4) và lệnh cấm các thực hành bị cấm (Điều 5).",
        },
      },
      obligations: {
        literacy: {
          title: "Điều 4 — Năng lực về AI: đào tạo nhân viên",
          desc: "Đào tạo nhân viên về AI là bắt buộc và áp dụng từ 02.02.2025 — đảm bảo mọi người vận hành hoặc giám sát AI thay mặt bạn có đủ kỹ năng và hiểu biết cần thiết.",
        },
        prohibited: {
          title: "Điều 5 — Rà soát các thực hành bị cấm",
          desc: "Từ 02.02.2025, các hành vi sau bị cấm: chấm điểm xã hội, nhận diện cảm xúc tại nơi làm việc hoặc trong giáo dục, phòng ngừa tội phạm dự đoán, thu thập hình ảnh khuôn mặt hàng loạt không chọn lọc, và AI thao túng hoặc bóc lột. Rà soát từng trường hợp sử dụng theo danh sách này.",
        },
        transparency: {
          title: "Điều 50 — Minh bạch cho chatbot và nội dung AI",
          desc: "Từ 02.08.2026: chatbot phải thông báo cho người dùng rằng họ đang trò chuyện với AI; hình ảnh, video, âm thanh và văn bản do AI tạo phải được gắn nhãn; deepfake phải được đánh dấu.",
        },
        gpai: {
          title: "Nghĩa vụ của nhà cung cấp GPAI",
          desc: "Từ 02.08.2025, nhà cung cấp mô hình AI đa năng phải duy trì tài liệu kỹ thuật, chính sách liên quan đến bản quyền và tóm tắt dữ liệu huấn luyện, đồng thời phối hợp với bên triển khai phía sau.",
        },
      },
      fines: {
        title: "Mức phạt theo EU AI Act",
        text: "Lên đến 35 triệu euro hoặc 7% doanh thu toàn cầu đối với các thực hành bị cấm; lên đến 15 triệu euro hoặc 3% đối với hầu hết các vi phạm khác. Mức trần thấp hơn áp dụng cho doanh nghiệp vừa và nhỏ (SME) và nhà cung cấp nhỏ.",
      },
      note: {
        title: "Cập nhật liên tục",
        text: "AI Omnibus (Quy định 2026/1744) đã đẩy các thời hạn rủi ro cao sang 02.12.2027 (Phụ lục III) và 02.08.2028 (Phụ lục I), đồng thời bổ sung một thực hành bị cấm mới từ 02.12.2026. Đăng ký nhận cập nhật để theo dõi thay đổi trước khi hoàn thiện kế hoạch tuân thủ.",
      },
      steps: [
        "Lập danh mục mọi hệ thống AI bạn xây dựng hoặc sử dụng, và chỉ định người phụ trách cho từng hệ thống.",
        "Rà soát từng trường hợp sử dụng theo danh sách thực hành bị cấm tại Điều 5 và lưu hồ sơ kiểm tra.",
        "Nếu bạn vận hành chatbot hoặc công bố nội dung do AI tạo, bổ sung thông báo AI và gắn nhãn nội dung (Điều 50).",
        "Nếu áp dụng Phụ lục III, thực hiện đánh giá khoảng cách với các yêu cầu rủi ro cao (quản trị rủi ro, quản trị dữ liệu, ghi nhật ký, giám sát của con người, đánh giá phù hợp) trước 02.12.2027 — thời hạn đã được dời theo AI Omnibus.",
        "Tổ chức đào tạo năng lực về AI (Điều 4) và lưu hồ sơ hoàn thành.",
      ],
    },
    us: {
      intro:
        "Dựa trên câu trả lời của bạn — vị trí ước tính theo các đạo luật AI của bang hàng đầu tại Mỹ: Colorado SB 26-189 (ADMT Act), gói minh bạch của California, Texas TRAIGA, Illinois BIPA/AIVIA/HB 3773, NYC LL 144 và Utah SB 149.",
      verdicts: {
        high: {
          label: "Nhiều nghĩa vụ của bang có khả năng áp dụng (cao)",
          detail:
            "Định danh sinh trắc học, tuyển dụng bằng AI hoặc các quyết định \"hệ trọng\" khiến bạn thuộc phạm vi của Illinois BIPA, NYC LL 144, Illinois AIVIA/HB 3773 và Colorado ADMT Act — những quy định có tiền thật sự vào cuộc: kiện tập thể và phạt của tổng chưởng lý bang.",
        },
        limited: {
          label: "Rủi ro giới hạn (nghĩa vụ minh bạch)",
          detail:
            "Chatbot hoặc nội dung do AI tạo kích hoạt nghĩa vụ công bố: Utah SB 149 (công bố theo yêu cầu đã hiệu lực), quy tắc nguồn gốc nội dung của California (SB 942/SB 1000 — từ 02.08.2026) và từ 01.01.2027 là Colorado Chatbot Safety Act cùng nghĩa vụ chatbot theo California SB 243.",
        },
        minimal: {
          label: "Rủi ro tối thiểu (thực hành tốt)",
          detail:
            "Không tìm thấy yếu tố kích hoạt luật của bang nào trong câu trả lời của bạn. Giữ danh mục hệ thống AI và kiểm tra lại khi thêm tính năng AI mới — luật AI của các bang thay đổi hằng quý (năm 2025 có 1.208 dự luật AI được đệ trình ở các bang).",
        },
      },
      obligations: {
        txScreen: {
          title: "Texas TRAIGA — rà soát hành vi bị cấm",
          desc: "Từ 01.01.2026, không được phát triển hoặc triển khai AI nhằm xúi giục tự hại/bạo lực, khuyến khích phạm tội, phân biệt đối xử trái pháp luật, tạo deepfake/CSAM liên quan đến trẻ vị thành niên hoặc xâm phạm quyền hiến định. Tổng chưởng lý Texas là cơ quan thực thi duy nhất; trước khi phạt có khung 60 ngày để khắc phục ($10.000–12.000 có thể khắc phục, $80.000–200.000 không khắc phục được, $2.000–40.000/ngày cho vi phạm tiếp diễn).",
        },
        bipa: {
          title: "Illinois BIPA — đồng ý sinh trắc học và lịch lưu trữ",
          desc: "Đồng ý bằng văn bản trước khi thu thập dữ liệu khuôn mặt/giọng nói/vân tay, lịch lưu trữ-xóa công khai, không bán hoặc hưởng lợi từ định danh sinh trắc học. Thực thi qua kiện tập thể: $1.000 (cẩu thả) / $5.000 (cố ý) mỗi vi phạm; sửa đổi 2024 giới hạn mỗi phương thức thu thập chỉ một lần bồi thường.",
        },
        aedt: {
          title: "NYC LL 144 — kiểm toán thiên lệch và thông báo cho tuyển dụng AEDT",
          desc: "Kiểm toán thiên lệch độc lập tối thiểu mỗi năm một lần, công bố tóm tắt kết quả kèm ngày kiểm toán, thông báo cho ứng viên tối thiểu 10 ngày làm việc trước khi dùng công cụ (30 ngày làm việc cho nhân viên hiện hữu khi dùng trong thăng tiến), và quy trình thay thế theo yêu cầu. Phạt DCWP: $500 lần đầu, $500–1.500 cho lần sau — mỗi ngày là một vi phạm riêng.",
        },
        aivia: {
          title: "Illinois AI Video Interview Act — thông báo, giải thích, đồng ý",
          desc: "Trước khi ghi hình: giải thích AI phân tích video như thế nào và đánh giá đặc điểm nào, xin sự đồng ý, chỉ chia sẻ bản ghi cho người xem xét đã được đào tạo, và xóa trong 30 ngày theo yêu cầu ứng viên. Khi AI sàng lọc ứng viên, Illinois thu thống kê nhân khẩu học; phạt dân sự tối đa $1.000 mỗi vi phạm.",
        },
        il3773: {
          title: "Illinois HB 3773 — cấm AI phân biệt đối xử trong tuyển dụng",
          desc: "Từ 01.01.2026, nhà tuyển dụng không được dùng AI (kể cả chỉ số thay thế) gây phân biệt trong quyết định việc làm và phải thông báo cho nhân viên/ứng viên khi dùng AI. Lưu hồ sơ 4 năm; quy định IDHR về nội dung thông báo đang hoàn thiện.",
        },
        coAdmt: {
          title: "Colorado SB 26-189 (ADMT Act) — thông báo, công bố, hồ sơ",
          desc: "Từ 01.01.2027, nếu ADMT của bạn ảnh hưởng đáng kể đến quyết định hệ trọng (việc làm, nhà ở, tín dụng, bảo hiểm, giáo dục, y tế, dịch vụ công thiết yếu): tài liệu từ nhà phát triển, thông báo tại điểm tương tác, giải thích bằng ngôn ngữ dễ hiểu trong 30 ngày sau kết quả bất lợi, quyền yêu cầu sửa dữ liệu và xem xét lại bởi con người, lưu hồ sơ 3 năm. Tổng chưởng lý thực thi với khung 60 ngày khắc phục; quy định cuối dự kiến trước 01.01.2027.",
        },
        caAdmt: {
          title: "California CPPA — thông báo và quyền từ chối cho ADMT",
          desc: "Từ 01.01.2027, quy định CPPA bổ sung thông báo trước khi dùng, quyền opt-out và quyền truy cập cho các quyết định tự động quan trọng (phạt điều chỉnh theo lạm phát tối đa $7.988/vi phạm cố ý). Nghĩa vụ đánh giá rủi ro đã áp dụng từ 01.01.2026.",
        },
        utDisclosure: {
          title: "Utah SB 149 — công bố rằng người dùng đang nói với AI",
          desc: "Từ 2024/2025: theo yêu cầu, cho người tiêu dùng biết họ đang tương tác với AI; công bố chủ động với các nghề được cấp phép trong tương tác rủi ro cao. Chatbot sức khỏe tâm thần (HB 452) phải công bố trước khi dùng, sau khoảng nghỉ 7 ngày và theo yêu cầu; không được bán dữ liệu sức khỏe định danh hay chạy quảng cáo nhắm mục tiêu theo nội dung người dùng nhập. Phạt tối đa $2.500/vi phạm.",
        },
        chatbotSafety: {
          title: "Colorado Chatbot Safety Act + California SB 243 — bảo vệ trẻ vị thành niên",
          desc: "Từ 01.01.2027: nhà vận hành chatbot phải ước tính tuổi người dùng, công bố tương tác AI, bảo vệ tuổi teen khỏi nội dung khiêu dâm và \"phụ thuộc cảm xúc mô phỏng\", xây dựng quy trình ứng phó tự hại, và không được mạo danh dịch vụ có giấy phép; California SB 243 bổ sung công bố cho companion bot và chuyển tiếp khủng hoảng tới cơ quan hỗ trợ.",
        },
        caTransparency: {
          title: "California SB 942/SB 1000 — dữ liệu nguồn gốc và công cụ phát hiện",
          desc: "Từ 02.08.2026 (SB 942 + AB 853; mở rộng bởi SB 1000 ngày 30.09.2026 — bỏ ngưỡng 1 triệu người dùng/tháng): nhà cung cấp thuộc phạm vi phải cung cấp dữ liệu nguồn gốc cho nội dung tạo ra, nhãn ẩn/hiện và giao diện phát hiện/xác minh. $5.000 mỗi vi phạm.",
        },
        ab2013: {
          title: "California AB 2013 — công bố tài liệu dữ liệu huấn luyện",
          desc: "Từ 01.01.2026, nhà phát triển AI generative phát hành từ 01.01.2022 phải công khai tài liệu về bộ dữ liệu huấn luyện (nguồn, có dữ liệu cá nhân hoặc nội dung có bản quyền không, thời gian thu thập).",
        },
      },
      fines: {
        title: "Rủi ro thực thi tại Mỹ",
        text: "Kiện tập thể theo Illinois BIPA: $1.000–$5.000/người/vi phạm. Texas TRAIGA: $10.000–$200.000/vi phạm (chỉ tổng chưởng lý, khung khắc phục 60 ngày). California SB 942/SB 1000: $5.000/vi phạm. NYC LL 144: $500–$1.500/vi phạm, mỗi ngày tính riêng. Colorado: thực thi như \"thương mại lừa dối\" với khung khắc phục 60 ngày.",
      },
      note: {
        title: "Quy định đang trong quá trình xây dựng",
        text: "Quy định cuối của Colorado AG về ADMT dự kiến trước 01.01.2027, quy định thông báo của IDHR (Subpart J) chuẩn bị đệ trình lại, và lệnh hành pháp liên bang (EO 14365) cùng vụ kiện xAI v. Weiser đang định hình bối cảnh. Kiểm tra lại bản chụp này hằng tháng.",
      },
      steps: [
        "Vẽ bản đồ hiện diện tại Mỹ: người dùng, ứng viên và nhân viên ở đâu, và bạn chạm tới những lĩnh vực được quản lý nào (tuyển dụng, tín dụng, nhà ở, bảo hiểm, giáo dục, y tế).",
        "Rà soát luồng dữ liệu sinh trắc học trước — kiện tập thể BIPA là rủi ro lớn nhất: đồng ý bằng văn bản, lịch lưu trữ và không bán dữ liệu sinh trắc.",
        "Nếu tuyển dụng bằng AI: lên lịch kiểm toán NYC LL 144, thêm thông báo 10 ngày làm việc và quy trình thay thế, kiểm tra luồng đồng ý Illinois AIVIA và nghĩa vụ thông báo HB 3773.",
        "Chuẩn bị gói Colorado ADMT trước 01.01.2027: thông báo tại điểm tương tác, mẫu giải thích kết quả bất lợi, yêu cầu tài liệu từ nhà phát triển, lưu hồ sơ 3 năm.",
        "Thêm công bố AI cho chatbot (Utah — theo yêu cầu ngay bây giờ; bảo vệ teen ở Colorado — từ 01.01.2027) và tài liệu nguồn gốc/dữ liệu huấn luyện của California nếu phát hành AI generative — sau đó kiểm tra lại hằng quý.",
      ],
    },
    vn: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật AI 134/2025/QH15 của Việt Nam (hiệu lực từ 01.03.2026 — luật AI toàn diện đầu tiên tại Đông Nam Á), PDPL 91/2025/QH15 và Luật Công nghiệp công nghệ số 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao",
          detail:
            "Hệ thống của bạn có thể được sử dụng trong tín dụng, việc làm, giáo dục, y tế hoặc dịch vụ công. Theo Luật AI, nhà cung cấp và bên triển khai phải phân loại hệ thống theo mức độ rủi ro, thông báo cho cơ quan quản lý đối với hệ thống rủi ro trung bình và cao, và đáp ứng yêu cầu phù hợp theo Luật Công nghiệp công nghệ số đối với AI rủi ro cao.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Hệ thống của bạn có chatbot, nội dung do AI tạo, deepfake hoặc hệ thống gợi ý. Luật AI yêu cầu công khai chatbot và gắn nhãn deepfake/nội dung do AI tạo.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố rủi ro cao trong câu trả lời của bạn. Nghĩa vụ cơ bản theo Luật AI vẫn áp dụng: phân loại rủi ro trước khi ra mắt và minh bạch khi bổ sung chatbot hoặc nội dung AI sau này.",
        },
      },
      obligations: {
        classifyNew: {
          title: "Luật AI — phân loại theo mức rủi ro trước khi ra mắt",
          desc: "Theo Luật AI 134/2025/QH15 (hiệu lực 01.03.2026), nhà cung cấp và bên triển khai phải phân loại hệ thống AI theo mức độ rủi ro trước khi ra mắt. Hệ thống rủi ro trung bình và cao phải được thông báo cho cơ quan quản lý.",
        },
        classifyExisting: {
          title: "Luật AI — phân loại hệ thống đang vận hành trước 01.03.2027",
          desc: "Hệ thống đã vận hành trước 01.03.2026 có thời gian chuyển tiếp: hoàn tất phân loại rủi ro và thông báo cho cơ quan quản lý trước 01.03.2027.",
        },
        transparency: {
          title: "Luật AI — công khai chatbot và gắn nhãn nội dung",
          desc: "Chatbot phải thông báo rằng người dùng đang trò chuyện với AI; deepfake và nội dung do AI tạo phải được gắn nhãn. Áp dụng ngay.",
        },
        dti: {
          title: "Luật Công nghiệp công nghệ số 71/2025/QH15 — phù hợp cho AI rủi ro cao",
          desc: "Từ 01.01.2026, hệ thống AI rủi ro cao phải đáp ứng yêu cầu phù hợp theo Luật Công nghiệp công nghệ số.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — đồng ý, đánh giá tác động và quyền của chủ thể dữ liệu",
          desc: "Hiệu lực 01.01.2026: đồng ý là căn cứ pháp lý chính (không có căn cứ lợi ích hợp pháp rộng). Yêu cầu đánh giá tác động. Chủ thể dữ liệu có 11 quyền — xác nhận yêu cầu trong 2 ngày làm việc và phản hồi nội dung trong 7-10 ngày làm việc. Cơ quan thực thi: Bộ Công an (A05). Tổ chức nước ngoài xử lý dữ liệu của người tại Việt Nam với khối lượng lớn phải bổ nhiệm đầu mối liên hệ tại Việt Nam.",
        },
        sensitive: {
          title: "PDPL — đồng ý rõ ràng cho dữ liệu nhạy cảm",
          desc: "Dữ liệu nhạy cảm (sức khỏe, sinh trắc học, vị trí, tài chính, hành vi trực tuyến) yêu cầu đồng ý rõ ràng. Nghị định 356/2025/NĐ-CP bổ sung dữ liệu hành vi trực tuyến, hình ảnh giấy tờ tùy thân và thông tin đăng nhập vào nhóm dữ liệu nhạy cảm.",
        },
      },
      fines: {
        title: "Rủi ro bị xử phạt",
        text: "Vi phạm Luật AI và PDPL có thể dẫn đến xử phạt hành chính, bao gồm tiền phạt, tạm ngừng hệ thống hoặc dịch vụ và các biện pháp chế tài khác. Bộ Công an (A05) chủ trì thực thi cùng các cơ quan quản lý ngành.",
      },
      note: {
        title: "Văn bản hướng dẫn",
        text: "Nghị định 142/2026/NĐ-CP đã được ban hành ngày 30/4/2026 (hiệu lực từ 01/5/2026). Theo dõi các hướng dẫn tiếp theo khi được công bố — biểu mẫu phân loại và thông báo có thể được cập nhật. Đăng ký nhận cập nhật.",
      },
      steps: [
        "Phân loại mọi hệ thống AI theo mức độ rủi ro — trước khi ra mắt với hệ thống mới, trước 01.03.2027 với hệ thống đang vận hành.",
        "Thông báo cho cơ quan quản lý về hệ thống rủi ro trung bình và cao, lưu hồ sơ phân loại.",
        "Cập nhật thông báo quyền riêng tư và luồng đồng ý để đồng ý là căn cứ pháp lý chính theo PDPL.",
        "Chuẩn bị đánh giá tác động và quy trình xử lý quyền chủ thể dữ liệu: xác nhận trong 2 ngày làm việc, phản hồi trong 7-10 ngày làm việc.",
        "Nếu xử lý dữ liệu nhạy cảm, triển khai đồng ý rõ ràng — bao gồm dữ liệu hành vi trực tuyến, hình ảnh giấy tờ tùy thân và thông tin đăng nhập.",
      ],
    },
    ru: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật liên bang số 243-FZ về trí tuệ nhân tạo (thông qua 26.07.2026) và Luật liên bang số 152-FZ về dữ liệu cá nhân.",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao",
          detail:
            "Đưa AI vào sản phẩm hoặc dịch vụ cho khách hàng kết hợp với xử lý dữ liệu cá nhân đồng nghĩa với áp dụng toàn bộ yêu cầu của 152-FZ, cần kiểm tra khả năng áp dụng chế độ pháp lý thử nghiệm (EPR) và chuẩn bị gắn nhãn nội dung AI trước 01.03.2027.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Bạn tạo nội dung AI hoặc dự kiến sản phẩm AI cho khách hàng. Quy định gắn nhãn nội dung AI (Điều 9, luật 243-FZ) có hiệu lực từ 01.03.2027 — trước ngày này, gắn nhãn là quyền của người dùng chứ không phải nghĩa vụ.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố yêu cầu nâng cao trong câu trả lời của bạn. Nghĩa vụ chính liên quan đến 152-FZ khi xử lý dữ liệu cá nhân; đào tạo nhân viên về AI là thực hành được khuyến nghị.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — dữ liệu cá nhân",
          desc: "Luật áp dụng đầy đủ: sự đồng ý của chủ thể dữ liệu, thông báo cho Roskomnadzor (đưa vào sổ đăng ký bên xử lý), nội địa hóa cơ sở dữ liệu của công dân Nga và chính sách xử lý dữ liệu cá nhân cập nhật.",
        },
        marking: {
          title: "243-FZ Điều 9 — gắn nhãn nội dung AI",
          desc: "Quy định gắn nhãn nội dung AI có hiệu lực từ 01.03.2027 — trước ngày này, gắn nhãn là quyền của người dùng chứ không phải nghĩa vụ. Dự luật sửa đổi số 131978-8 đã được trình Quốc hội Nga — hãy chuẩn bị sẵn cơ chế gắn nhãn.",
        },
        epr: {
          title: "EPR — chế độ pháp lý thử nghiệm",
          desc: "Chế độ thử nghiệm (EPR) cho AI được thiết lập bằng văn bản của Chính phủ. Kiểm tra xem sản phẩm của bạn có thuộc EPR hiện hành nào không và theo dõi các chế độ mới.",
        },
        training: {
          title: "Đào tạo nhân viên về làm việc với AI",
          desc: "Đào tạo nhân viên làm việc với AI là thực hành được khuyến nghị: giảm rủi ro sai sót và rò rỉ, đồng thời giúp đội ngũ sẵn sàng cho việc gắn nhãn nội dung AI.",
        },
      },
      fines: {
        title: "Rủi ro bị xử phạt",
        text: "Vi phạm yêu cầu của 152-FZ làm phát sinh trách nhiệm hành chính: phạt vì thiếu sự đồng ý, chính sách không đầy đủ hoặc không thông báo cho Roskomnadzor. Từ 01.03.2027, các nền tảng có hơn 500.000 người dùng hằng ngày từ Nga phải cung cấp khả năng gắn nhãn nội dung AI, còn việc gắn nhãn vẫn là quyền của người dùng; chỉ trở thành bắt buộc đối với nhà phát triển mô hình nền tảng lớn nếu dự luật số 131978-8 được thông qua — xây dựng cơ chế gắn nhãn sớm giúp giảm rủi ro bị xử lý.",
      },
      note: {
        title: "Điểm cộng đáng chú ý",
        text: "Chuẩn bị kỹ cho việc gắn nhãn tạo lợi thế uy tín: minh bạch về việc sử dụng AI làm tăng niềm tin của khách hàng và đối tác.",
      },
      steps: [
        "Lập danh mục các hệ thống AI và quy trình xử lý dữ liệu cá nhân.",
        "Kiểm tra các chế độ pháp lý thử nghiệm (EPR) hiện hành và đánh giá khả năng áp dụng với sản phẩm của bạn.",
        "Chuẩn bị cơ chế gắn nhãn nội dung AI trước 01.03.2027 (Điều 9, luật 243-FZ).",
        "Cập nhật chính sách xử lý dữ liệu cá nhân, biểu mẫu đồng ý và thông báo cho Roskomnadzor.",
        "Triển khai đào tạo nhân viên về làm việc với AI và lưu kết quả.",
      ],
    },
    kr: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật AI cơ bản của Hàn Quốc (Framework Act on the Development of AI and Establishment of a Trust Base, Law No. 20676 — có hiệu lực từ 22.01.2026).",
      verdicts: {
        high: {
          label: "Có khả năng AI tác động cao",
          detail:
            "AI của bạn được sử dụng trong lĩnh vực mà luật coi là tác động cao (y tế, năng lượng, giao thông, tuyển dụng, sinh trắc học và các lĩnh vực khác được nêu trong nghị định thực thi). Kể từ khi triển khai, bạn phải chạy các biện pháp an toàn và độ tin cậy: giải thích kết quả một cách có ý nghĩa, kế hoạch bảo vệ người dùng, giám sát của con người, hồ sơ tài liệu và đánh giá tác động quyền cơ bản.",
        },
        limited: {
          label: "Rủi ro giới hạn (minh bạch và gắn nhãn)",
          detail:
            "Bạn tương tác với người dùng qua AI tạo sinh hoặc công bố nội dung do AI tạo. Luật yêu cầu thông báo trước rằng AI đang được sử dụng, và nhận diện rõ nội dung do AI tạo — kể cả nội dung khó phân biệt với nội dung do con người tạo.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố tác động cao hay minh bạch trong câu trả lời của bạn. Nghĩa vụ cơ bản vẫn áp dụng: danh mục AI cập nhật, phối hợp với các biện pháp của chính phủ, và theo dõi nghị định thực thi cùng hướng dẫn của MSIT.",
        },
      },
      obligations: {
        notice: {
          title: "Thông báo trước về việc sử dụng AI (Điều 31)",
          desc: "Nhà cung cấp AI tạo sinh và AI tác động cao phải thông báo trước cho người dùng rằng sản phẩm hoặc dịch vụ sử dụng AI. Thông báo phải rõ ràng và đặt ở nơi người dùng thực sự nhìn thấy.",
        },
        labeling: {
          title: "Gắn nhãn nội dung do AI tạo",
          desc: "Khi âm thanh, hình ảnh hoặc video do AI tạo khó phân biệt với nội dung do con người tạo, bạn phải thông báo rõ cho người dùng — và khi được yêu cầu, áp dụng gắn nhãn có thể đọc bằng máy cho đầu ra của AI tạo sinh.",
        },
        highImpact: {
          title: "Đánh giá AI tác động cao và biện pháp an toàn",
          desc: "Trước khi triển khai AI trong lĩnh vực tác động cao, tự đánh giá tác động (bạn có thể yêu cầu MSIT đánh giá). Sau đó duy trì: giải thích kết quả và tiêu chí một cách có ý nghĩa, tóm tắt dữ liệu huấn luyện, kế hoạch bảo vệ người dùng, giám sát của con người và hồ sơ tài liệu.",
        },
        agent: {
          title: "Đại diện trong nước (국내대리인)",
          desc: "Doanh nghiệp nước ngoài không có văn phòng tại Hàn Quốc phải bổ nhiệm đại diện trong nước nếu vượt các ngưỡng: tổng doanh thu trên 1 nghìn tỷ won, doanh thu dịch vụ AI trên 10 tỷ won, hoặc hơn 1 triệu người dùng trung bình mỗi ngày tại Hàn Quốc.",
        },
        safety: {
          title: "Quản trị rủi ro cho AI hiệu năng cao",
          desc: "Hệ thống được huấn luyện với tính toán từ 10^26 FLOPs trở lên có thể cần kế hoạch quản trị rủi ro và biện pháp bảo vệ người dùng, với kết quả báo cáo cho MSIT.",
        },
      },
      fines: {
        title: "Mức phạt theo Luật AI cơ bản",
        text: "Tiền phạt hành chính lên đến 30 triệu won vì không thông báo cho người dùng, không bổ nhiệm đại diện trong nước hoặc bỏ qua lệnh khắc phục. Phạt được áp dụng sau thời gian ân hạn một năm (từ tháng 1 năm 2027) — hãy sửa các phần cơ bản ngay bây giờ.",
      },
      note: {
        title: "Vì sao nên hành động ngay",
        text: "Luật có hiệu lực từ 22.01.2026 và nghị định thực thi bổ sung danh sách tác động cao cùng các ngưỡng. Có hồ sơ tài liệu và tự đánh giá là cách bảo vệ rẻ nhất trong khi MSIT và PIPC công bố hướng dẫn chi tiết.",
      },
      steps: [
        "Lập danh mục mọi hệ thống và dịch vụ AI bạn cung cấp cho người dùng tại Hàn Quốc hoặc ảnh hưởng đến họ, kèm người phụ trách nội bộ.",
        "Đối chiếu từng trường hợp sử dụng với các lĩnh vực tác động cao (y tế, năng lượng, giao thông, tuyển dụng, sinh trắc học) và lưu hồ sơ đánh giá.",
        "Bổ sung thông báo trước về việc sử dụng AI và gắn nhãn nội dung AI cho các tính năng tạo sinh (Điều 31).",
        "Nếu bạn không có văn phòng tại Hàn Quốc nhưng phục vụ thị trường này ở quy mô lớn, kiểm tra các ngưỡng đại diện trong nước và bổ nhiệm khi cần.",
        "Thiết lập quy trình theo dõi nhẹ nhàng các cập nhật hướng dẫn của MSIT và nghị định thực thi.",
      ],
    },
    jp: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo AI Promotion Act của Nhật Bản (Act No. 74 of 2025, hiệu lực từ 04.06.2025) và APPI.",
      verdicts: {
        high: {
          label: "Nâng cao — tập trung APPI",
          detail:
            "Bạn xử lý dữ liệu cá nhân tại Nhật và hệ thống của bạn đưa ra các quyết định tự động đáng kể. Bản thân AI Promotion Act không có chế tài, nhưng APPI áp dụng đầy đủ: giới hạn mục đích, công khai dữ liệu lưu trữ và xử lý cẩn trọng các quyết định tự động. Ghi hồ sơ cho cả hai lớp.",
        },
        limited: {
          label: "Rủi ro giới hạn (minh bạch mềm)",
          detail:
            "Bạn sử dụng AI tạo sinh với người dùng tại Nhật. AI Promotion Act yêu cầu doanh nghiệp phối hợp với các biện pháp của chính phủ; AI Guidelines for Business đặt ra các thực hành minh bạch mềm — thông báo cho người dùng về việc sử dụng AI và gắn nhãn nội dung AI khi khả thi.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố APPI hay minh bạch trong câu trả lời của bạn. Giữ vệ sinh cơ bản: danh mục AI, hướng dẫn cho nhân viên và theo dõi Kế hoạch AI cơ bản (Basic AI Plan) sắp ban hành.",
        },
      },
      obligations: {
        act74: {
          title: "Act No. 74 — nghĩa vụ phối hợp",
          desc: "Doanh nghiệp được kỳ vọng nỗ lực hợp lý để phối hợp với các biện pháp AI của chính phủ. Không có chế tài, nhưng việc nêu tên công khai là có thể đối với các vi phạm quyền nghiêm trọng — phối hợp và ghi hồ sơ là bảo vệ uy tín.",
        },
        guidelines: {
          title: "AI Guidelines for Business (luật mềm)",
          desc: "Hướng dẫn liên ngành của chính phủ xác định các thực hành quản trị: chính sách AI, rà soát trường hợp sử dụng, đánh giá rủi ro và minh bạch. Đây là các quy định tự nguyện — nhưng là điểm tham chiếu mà cơ quan quản lý và tòa án xem xét.",
        },
        appi: {
          title: "APPI — dữ liệu cá nhân trong AI",
          desc: "Xử lý dữ liệu cá nhân qua AI yêu cầu mục đích hợp pháp, thông báo, biện pháp bảo mật, báo cáo vi phạm cho PPC và quyền yêu cầu công khai/sửa đổi. Khi huấn luyện, ưu tiên dữ liệu ẩn danh hoặc được xử lý giả danh và ghi hồ sơ căn cứ.",
        },
        transparency: {
          title: "Minh bạch mềm cho nội dung AI",
          desc: "Thông báo cho người dùng khi họ tương tác với AI và gắn nhãn nội dung do AI tạo khi khả thi — phù hợp với AI Guidelines for Business.",
        },
      },
      fines: {
        title: "Rủi ro bị thực thi",
        text: "AI Promotion Act không có tiền phạt. APPI thì có: lệnh của PPC, công bố xử phạt và trách nhiệm hình sự đối với trộm cắp hoặc lạm dụng cơ sở dữ liệu. Việc công khai vi phạm tự thân là rủi ro kinh doanh tại Nhật.",
      },
      note: {
        title: "Điều gì thay đổi tiếp theo",
        text: "Chính phủ đang hoàn thiện Kế hoạch AI cơ bản (Basic AI Plan) và cập nhật AI Guidelines for Business. Nhật Bản sẽ tiếp tục ưu tiên đổi mới — xây dựng lớp quản trị có hồ sơ nhẹ nhàng và rà soát khi Kế hoạch được ban hành.",
      },
      steps: [
        "Duy trì danh mục các hệ thống AI và cách sử dụng, kèm người phụ trách.",
        "Cập nhật chính sách quyền riêng tư và thông báo để bao phủ việc xử lý dữ liệu cá nhân bằng AI (APPI).",
        "Áp dụng tự đánh giá theo AI Guidelines for Business và lưu hồ sơ.",
        "Bổ sung công bố AI dạng mềm và gắn nhãn nội dung cho các tính năng tạo sinh.",
        "Theo dõi Kế hoạch AI cơ bản và hướng dẫn của PPC; làm mới chính sách khi có thay đổi.",
      ],
    },
    id: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật PDP Indonesia (Law 27/2022, có hiệu lực từ 17.10.2024), nghị định thực thi GR 33/2026 và quy định đăng ký PSE.",
      verdicts: {
        high: {
          label: "Rủi ro cao (PDP)",
          detail:
            "Bạn xử lý dữ liệu cá nhân và vận hành quyết định tự động hoặc hồ sơ hóa với tác động đáng kể. Chủ thể dữ liệu có thể phản đối quyết định hoàn toàn tự động (Điều 10), và GR 33/2026 bổ sung chi tiết về DPIA, DPO và đánh giá tác động cho công nghệ mới — AI được nêu đích danh.",
        },
        limited: {
          label: "Rủi ro giới hạn",
          detail:
            "Bạn xử lý dữ liệu cá nhân hoặc công bố nội dung do AI tạo. Nghĩa vụ PDP áp dụng đầy đủ: căn cứ hợp pháp, thông báo, bảo mật, thông báo vi phạm trong 72 giờ — và đăng ký PSE nếu bạn vận hành hệ thống điện tử.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố dữ liệu cá nhân hay minh bạch trong câu trả lời của bạn. Vẫn kiểm tra đăng ký PSE cho website hoặc ứng dụng của bạn, và chú ý GR 33/2026 (hiệu lực từ 16.01.2027).",
        },
      },
      obligations: {
        pdp: {
          title: "Nghĩa vụ cốt lõi theo Luật PDP",
          desc: "Hiệu lực từ 17.10.2024: căn cứ xử lý hợp pháp, thông báo quyền riêng tư, quyền của chủ thể dữ liệu (tiếp cận, sửa đổi, xóa, phản đối), biện pháp bảo mật và trách nhiệm giải trình. Có hiệu lực ngoài lãnh thổ — bao gồm xử lý bên ngoài Indonesia với hiệu lực pháp lý tại Indonesia.",
        },
        pse: {
          title: "Đăng ký PSE",
          desc: "Nhà cung cấp hệ thống điện tử phục vụ Indonesia phải đăng ký PSE (theo khung GR 71/2019). Không đăng ký bị thực thi bằng chặn truy cập — kiểm tra tình trạng đăng ký trước tiên.",
        },
        dpiadpo: {
          title: "DPIA và DPO",
          desc: "Với xử lý quy mô lớn hoặc rủi ro cao (GR 33/2026 nêu AI và máy học là 'công nghệ mới'), thực hiện đánh giá tác động bảo vệ dữ liệu và bổ nhiệm DPO khi được yêu cầu.",
        },
        adm: {
          title: "Quyền phản đối quyết định tự động (Điều 10)",
          desc: "Chủ thể dữ liệu có thể từ chối các quyết định được đưa ra hoàn toàn bằng phương tiện tự động, kể cả hồ sơ hóa với hiệu lực pháp lý hoặc tác động đáng kể. Cung cấp lộ trình rà soát của con người và ghi hồ sơ.",
        },
        breach: {
          title: "Thông báo vi phạm trong 72 giờ",
          desc: "Thông báo cho người bị ảnh hưởng và cơ quan quản lý trong 72 giờ kể từ khi xác nhận chắc chắn có vi phạm — ngay cả một người bị ảnh hưởng cũng phải được thông báo. Chuẩn bị biểu mẫu ngay bây giờ.",
        },
        aiEthics: {
          title: "Đạo đức AI (Circular SE 9/2023, tự nguyện)",
          desc: "Indonesia chưa có luật AI ràng buộc; công văn của Komdigi đặt ra các nguyên tắc đạo đức tự nguyện. Tuân theo chúng là bảo vệ uy tín chi phí thấp trong khi chưa có quy định ràng buộc.",
        },
      },
      fines: {
        title: "Rủi ro bị thực thi",
        text: "Tiền phạt hành chính lên đến 2% doanh thu hằng năm (doanh thu gộp theo GR 33/2026), cùng cảnh cáo, đình chỉ và lệnh xóa dữ liệu; trách nhiệm hình sự đối với công bố trái phép và trộm cắp dữ liệu. Thực thi đang chuyển sang cơ quan giám sát mới.",
      },
      note: {
        title: "Lịch thời gian của GR 33/2026",
        text: "Nghị định thực thi được ban hành ngày 16.07.2026 và có hiệu lực từ 16.01.2027 — hãy xây dựng biểu mẫu DPIA, DPO và xử lý vi phạm trước ngày đó để tránh làm lại.",
      },
      steps: [
        "Sơ đồ hóa việc xử lý dữ liệu cá nhân của người tại Indonesia và các căn cứ hợp pháp của bạn.",
        "Xác minh đăng ký PSE cho mọi hệ thống điện tử phục vụ Indonesia.",
        "Bổ sung lộ trình phản đối quyết định tự động (Điều 10) vào quy trình của bạn.",
        "Chuẩn bị biểu mẫu thông báo vi phạm trong 72 giờ và danh sách liên hệ.",
        "Soạn DPIA và bổ nhiệm hoặc rà soát DPO trước khi GR 33/2026 áp dụng.",
      ],
    },
    br: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo LGPD của Brazil (Lei 13.709/2018) và dự luật AI đang chờ PL 2338/2023.",
      verdicts: {
        high: {
          label: "Rủi ro cao (LGPD)",
          detail:
            "Bạn xử lý dữ liệu cá nhân và đưa ra các quyết định tự động ảnh hưởng đến con người. LGPD trao quyền yêu cầu rà soát các quyết định được đưa ra chỉ dựa trên xử lý tự động (Điều 20) — và ANPD đã hạn chế huấn luyện AI trên dữ liệu cá nhân khi không có căn cứ pháp lý hợp lệ.",
        },
        limited: {
          label: "Rủi ro giới hạn",
          detail:
            "Bạn xử lý dữ liệu cá nhân, huấn luyện trên dữ liệu hoặc sử dụng AI trong các lĩnh vực nhạy cảm. Nguyên tắc LGPD, căn cứ pháp lý và thực thi của ANPD áp dụng ngay hôm nay; PL 2338/2023 sẽ bổ sung lớp AI dựa trên rủi ro khi được ban hành.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố dữ liệu cá nhân trong câu trả lời của bạn. Giữ danh mục AI rõ ràng và theo dõi tiến trình PL 2338/2023 tại Hạ viện.",
        },
      },
      obligations: {
        lgpd: {
          title: "Nghĩa vụ cốt lõi theo LGPD",
          desc: "Căn cứ pháp lý cho mọi hoạt động xử lý, thông báo quyền riêng tư, quyền của chủ thể dữ liệu, biện pháp bảo mật và xử lý sự cố, DPO (encarregado) khi được yêu cầu. ANPD thực thi với các chế tài từ 01.08.2021.",
        },
        review: {
          title: "Điều 20 — rà soát quyết định tự động",
          desc: "Mọi người có thể yêu cầu rà soát các quyết định được đưa ra chỉ dựa trên xử lý tự động dữ liệu của họ (tín dụng, chấm điểm, quyền tiếp cận). Cung cấp lộ trình, tiêu chí và người rà soát là con người — và ghi hồ sơ kết quả.",
        },
        train: {
          title: "Căn cứ pháp lý cho huấn luyện AI",
          desc: "ANPD đã hạn chế huấn luyện AI trên dữ liệu cá nhân của người Brazil khi không có căn cứ pháp lý hợp lệ (vụ Meta, 2024). Sơ đồ hóa dữ liệu huấn luyện, chọn căn cứ và lưu hồ sơ.",
        },
        pl2338: {
          title: "Sẵn sàng cho PL 2338/2023",
          desc: "Dự luật AI (được Thượng viện thông qua ngày 10.12.2024) đang ở Hạ viện. Văn bản Thượng viện theo logic rủi ro của EU: lệnh cấm, nghĩa vụ rủi ro cao, đánh giá tác động và hệ thống quốc gia do ANPD phối hợp. Xây một lần — ánh xạ công việc EU AI Act của bạn sang Brazil.",
        },
        anpd: {
          title: "Thực thi của ANPD",
          desc: "Phạt lên đến 2% doanh thu, trần 50 triệu reais mỗi vi phạm, cảnh cáo công khai, chặn truy cập và cấm một phần. Hướng dẫn của ANPD về AI là xu hướng thực thi.",
        },
      },
      fines: {
        title: "Rủi ro bị thực thi",
        text: "Chế tài LGPD đã có hiệu lực: lên đến 2% doanh thu (trần 50 triệu reais) mỗi vi phạm. Dự luật AI đang chờ phản ánh mức độ tương tự cho các vi phạm AI. Hồ sơ tài liệu là phòng thủ chính của bạn.",
      },
      note: {
        title: "Chú ý cuộc bỏ phiếu tại Hạ viện",
        text: "Tính đến cuối năm 2026, PL 2338/2023 đang chờ báo cáo của diễn giả trong ủy ban chuyên trách. Nếu bạn bán hàng cho Brazil, hãy điều chỉnh công việc LGPD theo các lớp rủi ro của dự luật ngay bây giờ — phần trùng lặp với EU AI Act rất lớn.",
      },
      steps: [
        "Sơ đồ hóa căn cứ pháp lý LGPD cho mọi cách sử dụng AI, kể cả dữ liệu huấn luyện.",
        "Triển khai lộ trình rà soát quyết định tự động theo Điều 20 với người rà soát là con người được chỉ định.",
        "Làm mới thông báo quyền riêng tư để bao phủ các tính năng AI và hồ sơ hóa.",
        "Đăng ký hoặc xác nhận encarregado (DPO) và các kênh liên hệ với ANPD.",
        "Chạy phân loại rủi ro theo văn bản Thượng viện cho các cách sử dụng AI của bạn để chuẩn bị sẵn cho PL 2338/2023.",
      ],
    },
    mx: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo LFPDPPP mới của Mexico (công bố trên DOF ngày 20.03.2025, hiệu lực từ 21.03.2025).",
      verdicts: {
        high: {
          label: "Rủi ro cao (LFPDPPP)",
          detail:
            "Bạn xử lý dữ liệu cá nhân và vận hành xử lý tự động với hiệu lực pháp lý hoặc tác động đáng kể. Chủ thể dữ liệu có thể phản đối việc xử lý như vậy (Điều 26) — cung cấp phương án thay thế của con người và ghi hồ sơ. Cơ quan giám sát là Secretaría Anticorrupción y Buen Gobierno (INAI đã giải thể).",
        },
        limited: {
          label: "Rủi ro giới hạn",
          detail:
            "Bạn xử lý dữ liệu cá nhân hoặc sử dụng dữ liệu cá nhân trong AI. Chế độ mới áp dụng: nguyên tắc, thông báo quyền riêng tư, quyền ARCO, biện pháp bảo mật — và huấn luyện AI phải nằm trong các mục đích của thông báo.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố dữ liệu trong câu trả lời của bạn. Giữ danh mục rõ ràng và kiểm tra các quy định thứ cấp của LFPDPPP mới khi được ban hành.",
        },
      },
      obligations: {
        lfpdppp: {
          title: "Nghĩa vụ theo LFPDPPP mới",
          desc: "Hiệu lực từ 21.03.2025: tính hợp pháp, giới hạn mục đích, đồng ý, chất lượng dữ liệu, biện pháp bảo mật và trách nhiệm giải trình. Luật 2010 đã bị bãi bỏ — cập nhật tài liệu của bạn theo văn bản mới.",
        },
        adm: {
          title: "Phản đối xử lý tự động (Điều 26)",
          desc: "Mọi người có thể phản đối xử lý tự động tạo ra hiệu lực pháp lý hoặc ảnh hưởng đáng kể đến lợi ích, quyền hoặc tự do của họ. Cung cấp phương án thủ công thay thế và ghi nhận các yêu cầu phản đối.",
        },
        ainotice: {
          title: "Huấn luyện AI trong phạm vi mục đích của thông báo",
          desc: "Sử dụng dữ liệu cá nhân để huấn luyện hoặc triển khai AI phải phù hợp với các mục đích nêu trong thông báo quyền riêng tư; mục đích khác yêu cầu đồng ý mới. Cập nhật thông báo cho các tính năng AI.",
        },
        arco: {
          title: "Quyền ARCO + đầu mối được chỉ định",
          desc: "Yêu cầu tiếp cận, sửa đổi, hủy bỏ và phản đối phải được trả lời trong thời hạn pháp định; bổ nhiệm người hoặc bộ phận xử lý các yêu cầu này.",
        },
        regime: {
          title: "Chế tài theo chế độ mới",
          desc: "Secretaría Anticorrupción y Buen Gobierno thực thi: phạt hành chính lên đến 320.000 UMA (khoảng 36 triệu peso Mexico), gấp đôi đối với dữ liệu nhạy cảm, cùng cảnh cáo công khai.",
        },
      },
      fines: {
        title: "Rủi ro bị thực thi",
        text: "Tiền phạt được tính theo UMA (lên đến 320.000 UMA; vi phạm dữ liệu nhạy cảm gấp đôi), kèm khiển trách công khai. Mexico chưa có luật riêng về AI — quy định dữ liệu là con đường thực thi.",
      },
      note: {
        title: "Chưa có luật AI — hiện tại",
        text: "Mexico chưa có đạo luật về AI; LFPDPPP không định nghĩa AI. Nhưng quyền phản đối xử lý tự động và giới hạn mục đích khiến bảo vệ dữ liệu trở thành lớp tuân thủ AI thực tế. Theo dõi các quy định thứ cấp của luật và hướng dẫn của Bộ.",
      },
      steps: [
        "Làm mới aviso de privacidad để bao phủ việc sử dụng AI và văn bản của luật mới.",
        "Bổ sung lộ trình phản đối theo Điều 26 cho xử lý tự động kèm phương án thủ công thay thế.",
        "Ánh xạ dữ liệu huấn luyện AI với các mục đích của thông báo; xin đồng ý mới khi mục đích khác nhau.",
        "Chỉ định người xử lý yêu cầu ARCO và kiểm tra thời hạn phản hồi theo pháp định.",
        "Đăng ký nhận cập nhật về hướng dẫn của Secretaría và các quy định thứ cấp.",
      ],
    },
  },
};
