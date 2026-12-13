/**
 * Terms of sale / public offer (oferta) for regkits.com — three payment locales.
 * DRAFT for the site owner to adapt: plain-language template, not legal advice.
 * Facts used: seller = ИП Копылов Андрей Петрович (ИНН 870700356425), payment
 * rails and prices per src/config.ts and src/components/pay/Sections.tsx.
 */

import type { LegalDoc, LegalLang } from "./types";
import { DOCS_KO } from "./docs/ko";
import { DOCS_JA } from "./docs/ja";
import { DOCS_ID } from "./docs/id";
import { DOCS_ES } from "./docs/es";
import { DOCS_PT } from "./docs/pt";

const TERMS_BASE: Record<"en" | "ru" | "vi", LegalDoc> = {
  en: {
    title: "Terms of sale (public offer)",
    updated: "Draft v1.0 · December 2026",
    intro:
      "These terms govern the sale of digital compliance kits (document sets in PDF/Word/Excel) by the seller below through regkits.com. By paying for an order you accept these terms. This document is a plain-language template for the site owner — have it checked by a lawyer before relying on it.",
    sections: [
      {
        h: "1. Seller",
        p: [
          "Seller: ИП Копылов Андрей Петрович (sole proprietor, Russia), INN 870700356425. Banking details are shown on the payment page you pay through (Sberbank for RUB payments via СБП; BIDV for VND transfers; e-mail invoicing for USD/global orders).",
          "Contact: hello@regkits.com · Telegram @regkits.",
        ],
      },
      {
        h: "2. Products and delivery",
        p: [
          "Products are digital document kits: checklists, registers, policies, notices and training materials. Nothing is shipped physically.",
          "After payment is confirmed, the files and a license note are sent to the e-mail you provide within one business day. If nothing arrives, e-mail us — delivery failures are fixed free of charge.",
        ],
      },
      {
        h: "3. Orders and prices",
        p: [
          "You order by e-mail or Telegram (product name + your e-mail), then pay through one of the routes on the payment pages: RUB via СБП / bank transfer to the seller's account, VND via VietQR BIDV, USD/global via invoice (card checkout is being connected).",
          "Prices are shown on the payment pages and are quoted per product. The promo code FIRST10 gives the first ten buyers 20% off any kit (announcement in our Telegram channel).",
        ],
      },
      {
        h: "4. License",
        p: [
          "One purchase = a license for one company (the buyer's legal entity) to use the documents internally, including adaptation to its own contracts and site.",
          "Reselling, publishing or passing the kits to third parties requires the Agency License. The materials are informational and do not constitute legal advice.",
        ],
      },
      {
        h: "5. Governing law and disputes",
        p: [
          "For purchases invoiced under the Russian offer, Russian law applies, and the mandatory consumer-protection rules of the buyer's jurisdiction apply to the extent they are applicable. For international orders, mandatory consumer rights of the buyer's country remain unaffected.",
          "Please e-mail us first — practical issues (delivery, file format, wrong product) are resolved faster by mail than by formal claims.",
        ],
      },
    ],
    note: "English version: /legal/terms/ · Русская версия: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Governing documents: these terms + the payment pages of regkits.com.",
  },
  ru: {
    title: "Условия продажи (публичная оферта)",
    updated: "Проект v1.0 · Декабрь 2026",
    intro:
      "Настоящие условия регулируют продажу цифровых комплектов документов (наборы в PDF/Word/Excel) через сайт regkits.com. Оплата заказа означает согласие с этими условиями. Это шаблон в понятной формулировке для владельца сайта — перед применением покажите его юристу.",
    sections: [
      {
        h: "1. Продавец",
        p: [
          "Продавец: ИП Копылов Андрей Петрович, ИНН 870700356425. Банковские реквизиты — на странице оплаты, через которую вы платите (Сбербанк для оплаты в рублях через СБП; BIDV для переводов во вьетнамских донгах; счёт по e-mail для заказов в USD).",
          "Контакты: hello@regkits.com · Telegram @regkits.",
        ],
      },
      {
        h: "2. Товар и доставка",
        p: [
          "Товар — цифровые комплекты документов: чек-листы, реестры, политики, шаблоны пометок и учебные материалы. Физической доставки нет.",
          "После подтверждения оплаты файлы и лицензионная памятка отправляются на указанный вами e-mail в течение одного рабочего дня. Если письмо не пришло — напишите нам, проблема доставки решается бесплатно.",
        ],
      },
      {
        h: "3. Заказ и цены",
        p: [
          "Заказ оформляется письмом или сообщением в Telegram (название продукта + ваш e-mail), далее оплата одним из способов со страниц оплаты: рубли — СБП или перевод по реквизитам ИП; донги — VietQR BIDV; USD и остальные страны — счёт по e-mail (оплата картой подключается).",
          "Цены указаны на страницах оплаты, по каждому продукту отдельно. Промокод FIRST10 даёт первым десяти покупателям скидку 20% на любой комплект (объявление — в нашем Telegram-канале).",
        ],
      },
      {
        h: "4. Лицензия",
        p: [
          "Одна покупка = лицензия одной компании (юридического лица покупателя) на использование документов во внутренних целях, включая адаптацию под свои договоры и сайт.",
          "Перепродажа, публикация или передача комплектов третьим лицам возможна только с лицензией Agency License. Материалы носят информационный характер и не являются юридической консультацией.",
        ],
      },
      {
        h: "5. Право и споры",
        p: [
          "К заказам, выставленным по российской оферте, применяется право Российской Федерации; обязательные для покупателя нормы о защите прав потребителей его страны применяются в той мере, в какой они подлежат применению. Для международных заказов обязательные права потребителя страны покупателя сохраняются.",
          "Сначала напишите нам: практические вопросы (доставка, формат файла, ошибочный продукт) решаются по почте быстрее формальной претензии.",
        ],
      },
    ],
    note: "English version: /legal/terms/ · Русская версия: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Регулирующие документы: настоящие условия + страницы оплаты regkits.com.",
  },
  vi: {
    title: "Điều khoản bán hàng (chào hàng công khai)",
    updated: "Bản dự thảo v1.0 · Tháng 12/2026",
    intro:
      "Các điều khoản này điều chỉnh việc bán các bộ hồ sơ tuân thủ dạng số (PDF/Word/Excel) thông qua regkits.com. Việc thanh toán đơn hàng đồng nghĩa với việc chấp nhận các điều khoản này. Đây là mẫu văn bản đơn giản cho chủ website — nên nhờ luật sư rà soát trước khi áp dụng.",
    sections: [
      {
        h: "1. Bên bán",
        p: [
          "Bên bán: ИП Копылов Андрей Петрович (hộ kinh doanh cá thể, Nga), mã số thuế INN 870700356425. Thông tin ngân hàng hiển thị trên trang thanh toán bạn sử dụng (Ngân hàng Sber cho thanh toán RUB qua СБП; BIDV cho chuyển khoản VND; hóa đơn qua e-mail cho đơn hàng USD/toàn cầu).",
          "Liên hệ: hello@regkits.com · Telegram @regkits.",
        ],
      },
      {
        h: "2. Sản phẩm và bàn giao",
        p: [
          "Sản phẩm là các bộ tài liệu dạng số: checklist, danh mục, chính sách, mẫu gắn nhãn và tài liệu đào tạo. Không giao hàng vật lý.",
          "Sau khi xác nhận thanh toán, tệp và ghi chú giấy phép sẽ được gửi đến e-mail bạn cung cấp trong vòng một ngày làm việc. Nếu không nhận được, hãy gửi e-mail cho chúng tôi — sự cố bàn giao được xử lý miễn phí.",
        ],
      },
      {
        h: "3. Đặt hàng và giá",
        p: [
          "Bạn đặt hàng qua e-mail hoặc Telegram (tên sản phẩm + e-mail của bạn), sau đó thanh toán theo một trong các đường dẫn trên trang thanh toán: RUB qua СБП/chuyển khoản theo thông tin bên bán; VND qua VietQR BIDV; USD/toàn cầu qua hóa đơn e-mail (thanh toán thẻ đang được kết nối).",
          "Giá hiển thị trên các trang thanh toán, theo từng sản phẩm. Mã khuyến mãi FIRST10 giảm 20% cho mười khách hàng đầu tiên (thông báo trên kênh Telegram của chúng tôi).",
        ],
      },
      {
        h: "4. Giấy phép",
        p: [
          "Một lần mua = giấy phép cho một công ty (pháp nhân của người mua) sử dụng tài liệu cho hoạt động nội bộ, bao gồm điều chỉnh theo hợp đồng và website của mình.",
          "Việc bán lại, công bố hoặc chuyển bộ kit cho bên thứ ba cần giấy phép Agency License. Tài liệu chỉ mang tính thông tin, không phải tư vấn pháp lý.",
        ],
      },
      {
        h: "5. Luật áp dụng và tranh chấp",
        p: [
          "Với đơn hàng theo chào hàng của Nga, luật Nga áp dụng; các quy định bắt buộc về bảo vệ quyền lợi người tiêu dùng của quốc gia người mua được áp dụng ở mức có liên quan. Với đơn hàng quốc tế, các quyền người tiêu dùng bắt buộc của quốc gia người mua vẫn có hiệu lực.",
          "Hãy e-mail cho chúng tôi trước — các vấn đề thực tế (bàn giao, định dạng tệp, nhầm sản phẩm) được giải quyết nhanh hơn qua thư so với khiếu nại chính thức.",
        ],
      },
    ],
    note: "English version: /legal/terms/ · Русская версия: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Văn bản điều chỉnh: các điều khoản này + các trang thanh toán regkits.com.",
  },
};

/** Full eight-language terms record (en/ru/vi inline + translated bundles). */
export const TERMS: Record<LegalLang, LegalDoc> = {
  ...TERMS_BASE,
  ko: DOCS_KO.terms,
  ja: DOCS_JA.terms,
  id: DOCS_ID.terms,
  es: DOCS_ES.terms,
  pt: DOCS_PT.terms,
};
