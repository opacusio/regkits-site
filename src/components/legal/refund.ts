/**
 * Refund / return policy for regkits.com (digital goods) — three locales.
 * The policy itself is the seller's choice; statutory anchors (RU distance-selling
 * rules, EU consumer rules for digital content) are referenced generically and
 * must be confirmed by a lawyer. No invented legal citations.
 */

import type { LegalDoc, LegalLang } from "./types";
import { DOCS_KO } from "./docs/ko";
import { DOCS_JA } from "./docs/ja";
import { DOCS_ID } from "./docs/id";
import { DOCS_ES } from "./docs/es";
import { DOCS_PT } from "./docs/pt";


const REFUND_BASE: Record<"en" | "ru" | "vi", LegalDoc> = {
  en: {
    title: "Refund policy",
    updated: "Draft v1.0 · December 2026",
    intro:
      "RegKit products are digital files delivered by e-mail. This page fixes when money is returned. The policy is the seller's choice, drafted to stay compatible with mandatory distance-selling and consumer rules; have it checked by a lawyer before relying on it.",
    sections: [
      {
        h: "1. Refund window",
        p: [
          "7 days from delivery: if you have not downloaded the files, e-mail hello@regkits.com and we refund the full amount through the same rail you paid with (СБП / VietQR / bank invoice).",
          "After the files are downloaded, the sale is final — the product cannot be \"returned\" — but the cases below always apply.",
        ],
      },
      {
        h: "2. Cases always refunded or fixed free",
        p: [],
        list: [
          "Files did not arrive or arrived corrupted — we resend within one business day or refund.",
          "You ordered the wrong kit by mistake and have not downloaded it — we swap it for the right kit or refund the difference.",
          "Duplicate payment — the extra amount is refunded in full.",
        ],
      },
      {
        h: "3. How to request",
        p: [
          "E-mail hello@regkits.com with the product name, payment date and the payment reference (or screenshot). We reply within 2 business days and, for approved refunds, send the money back within 7 business days through the original payment rail.",
          "Under mandatory consumer law you may additionally have statutory withdrawal or guarantee rights; nothing in this policy limits those rights.",
        ],
      },
      {
        h: "4. Promo purchases",
        p: [
          "Refunds on FIRST10 orders are calculated on the amount actually paid (the discounted price).",
        ],
      },
    ],
    note: "English version: /legal/refund/ · Русская версия: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Contact: hello@regkits.com · Telegram @regkits.",
  },
  ru: {
    title: "Политика возврата",
    updated: "Проект v1.0 · Декабрь 2026",
    intro:
      "Продукты RegKit — цифровые файлы, которые доставляются по e-mail. На этой странице зафиксировано, когда деньги возвращаются. Политика — выбор продавца, составленный так, чтобы не противоречить обязательным правилам дистанционной продажи и защиты прав потребителей; перед применением покажите её юристу.",
    sections: [
      {
        h: "1. Срок возврата",
        p: [
          "7 дней с момента доставки: если вы не скачивали файлы, напишите на hello@regkits.com — мы вернём всю сумму тем же способом, которым вы платили (СБП / VietQR / счёт).",
          "После скачивания файлов покупка считается завершённой — цифровой товар «не возвращается», но случаи из раздела 2 применяются всегда.",
        ],
      },
      {
        h: "2. Всегда возвращаем или исправляем бесплатно",
        p: [],
        list: [
          "Файлы не пришли или пришли повреждёнными — повторно отправляем в течение одного рабочего дня или возвращаем деньги.",
          "Вы случайно оплатили не тот комплект и не скачивали файлы — заменим на нужный или вернём разницу.",
          "Двойная оплата — лишняя сумма возвращается полностью.",
        ],
      },
      {
        h: "3. Как запросить возврат",
        p: [
          "Напишите на hello@regkits.com: название продукта, дата оплаты, платёжная ссылка или скриншот. Отвечаем в течение 2 рабочих дней; по одобренным возвратам деньги уходят в течение 7 рабочих дней тем же способом.",
          "Помимо этой политики, за вами сохраняются права, предусмотренные обязательными нормами закона о защите прав потребителей; политика их не ограничивает.",
        ],
      },
      {
        h: "4. Покупки по промокоду",
        p: [
          "Возврат по заказам с FIRST10 рассчитывается от фактически уплаченной суммы (цена со скидкой).",
        ],
      },
    ],
    note: "English version: /legal/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Tiếng Việt: /legal/vi/refund/ · Контакты: hello@regkits.com · Telegram @regkits.",
  },
  vi: {
    title: "Chính sách hoàn tiền",
    updated: "Bản dự thảo v1.0 · Tháng 12/2026",
    intro:
      "Sản phẩm RegKit là tệp số được gửi qua e-mail. Trang này ghi rõ trường hợp nào được hoàn tiền. Chính sách là lựa chọn của bên bán, soạn để không mâu thuẫn với quy định bắt buộc về bán hàng từ xa và bảo vệ người tiêu dùng; nên nhờ luật sư rà soát trước khi áp dụng.",
    sections: [
      {
        h: "1. Thời hạn hoàn tiền",
        p: [
          "7 ngày kể từ khi bàn giao: nếu bạn chưa tải tệp, hãy e-mail hello@regkits.com — chúng tôi hoàn toàn bộ số tiền qua cùng kênh bạn đã thanh toán (СБП / VietQR / hóa đơn ngân hàng).",
          "Sau khi tệp đã được tải, giao dịch hoàn tất — sản phẩm số không \"trả lại\" được — nhưng các trường hợp ở mục 2 luôn được áp dụng.",
        ],
      },
      {
        h: "2. Luôn được hoàn tiền hoặc xử lý miễn phí",
        p: [],
        list: [
          "Tệp không đến hoặc bị hỏng — chúng tôi gửi lại trong một ngày làm việc hoặc hoàn tiền.",
          "Bạn đặt nhầm bộ kit và chưa tải tệp — đổi sang bộ phù hợp hoặc hoàn phần chênh lệch.",
          "Thanh toán trùng — số tiền thừa được hoàn lại toàn bộ.",
        ],
      },
      {
        h: "3. Cách yêu cầu",
        p: [
          "E-mail hello@regkits.com với tên sản phẩm, ngày thanh toán và tham chiếu giao dịch (hoặc ảnh chụp). Chúng tôi trả lời trong 2 ngày làm việc; với yêu cầu hoàn tiền được duyệt, tiền được gửi lại trong 7 ngày làm việc qua kênh thanh toán gốc.",
          "Theo luật bảo vệ người tiêu dùng bắt buộc, bạn có thể có thêm quyền hủy hoặc bảo hành theo pháp luật; chính sách này không giới hạn các quyền đó.",
        ],
      },
      {
        h: "4. Đơn hàng khuyến mãi",
        p: [
          "Hoàn tiền cho đơn hàng FIRST10 được tính trên số tiền thực đã trả (giá đã giảm).",
        ],
      },
    ],
    note: "English version: /legal/refund/ · Русская версия: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Liên hệ: hello@regkits.com · Telegram @regkits.",
  },
};

/** Full eight-language refund record (en/ru/vi inline + translated bundles). */
export const REFUND: Record<LegalLang, LegalDoc> = {
  ...REFUND_BASE,
  ko: DOCS_KO.refund,
  ja: DOCS_JA.refund,
  id: DOCS_ID.refund,
  es: DOCS_ES.refund,
  pt: DOCS_PT.refund,
};
