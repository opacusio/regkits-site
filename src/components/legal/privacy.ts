/**
 * Privacy policy for regkits.com — three payment locales.
 * Facts used (verified against the codebase, no inventions):
 *  - the checker runs entirely in the browser, answers never leave it;
 *  - e-mail capture uses formsubmit.co (FORM_ENDPOINT in src/config.ts);
 *  - analytics/verification IDs are "PENDING" → no tracking scripts rendered;
 *  - the seller (data operator) is ИП Копылов Андрей Петрович, ИНН 870700356425.
 */

import type { LegalDoc, LegalLang } from "./types";
import { DOCS_KO } from "./docs/ko";
import { DOCS_JA } from "./docs/ja";
import { DOCS_ID } from "./docs/id";
import { DOCS_ES } from "./docs/es";
import { DOCS_PT } from "./docs/pt";


const PRIVACY_BASE: Record<"en" | "ru" | "vi", LegalDoc> = {
  en: {
    title: "Privacy policy",
    updated: "Draft v1.0 · December 2026",
    intro:
      "This policy explains what personal data regkits.com processes and why. The site is deliberately minimal: the compliance checker itself collects nothing. Have this template checked by a lawyer before relying on it.",
    sections: [
      {
        h: "1. Data controller",
        p: [
          "Controller: ИП Копылов Андрей Петрович (sole proprietor, Russia), INN 870700356425 — contact hello@regkits.com. As a controller of personal data of individuals, the seller is subject to the Russian personal-data law (152-FZ); for visitors from other countries, the mandatory local rules also apply where applicable.",
        ],
      },
      {
        h: "2. What we collect and why",
        list: [
          "E-mail address — only when you type it yourself: to order a kit, request an invoice, or opt in to the report-and-calendar e-mail. Purpose: delivery, support and, if you opted in, sending the materials you asked for.",
          "Order correspondence — your e-mails with the product name and payment screenshot (if you attach one). Purpose: confirming the payment and delivering the files.",
          "Checker answers — never collected. The questionnaire runs entirely in your browser; results do not leave it unless you print or e-mail them yourself.",
        ],
        p: [
          "The e-mail form is handled by a third-party form service (formsubmit.co) which forwards submissions to the seller's mailbox. The site currently renders no analytics, no cookies and no tracking scripts.",
        ],
      },
      {
        h: "3. Storage and security",
        p: [
          "Order e-mails are kept in the seller's mailbox only as long as needed to deliver the products and handle support, then deleted on request or after 12 months of inactivity. No databases, no CRM exports, no advertising profiles.",
          "You can request deletion of your e-mail from our correspondence at any time: write to hello@regkits.com — we confirm and delete.",
        ],
      },
      {
        h: "4. Your rights",
        list: [
          "Request a copy of the personal data we hold about you (your e-mails).",
          "Request correction or deletion.",
          "Withdraw consent to further mailings at any time.",
          "For requests related to Russian law, you may also contact Roskomnadzor; details on request.",
        ],
        p: [
          "We answer data-subject requests within 10 working days. Nothing in this policy limits rights granted to you by mandatory local law.",
        ],
      },
      {
        h: "5. Changes",
        p: [
          "If the site later adds analytics or a newsletter service, this policy will be updated before the scripts go live, and the data collected will be listed here explicitly.",
        ],
      },
    ],
    note: "English version: /legal/privacy/ · Русская версия: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Contact: hello@regkits.com.",
  },
  ru: {
    title: "Политика обработки персональных данных",
    updated: "Проект v1.0 · Декабрь 2026",
    intro:
      "Политика объясняет, какие персональные данные обрабатывает сайт regkits.com и зачем. Сайт намеренно минималистичен: сам чекер ничего не собирает. Шаблон перед применением покажите юристу.",
    sections: [
      {
        h: "1. Оператор",
        p: [
          "Оператор: ИП Копылов Андрей Петрович, ИНН 870700356425 — контакт hello@regkits.com. Как оператор персональных данных продавец руководствуется Федеральным законом № 152-ФЗ «О персональных данных»; для посетителей из других стран применяются обязательные нормы их законодательства в той мере, в какой они подлежат применению.",
        ],
      },
      {
        h: "2. Что мы собираем и зачем",
        list: [
          "Адрес e-mail — только если вы сами его вводите: чтобы заказать комплект, получить счёт или подписаться на отчёт с календарём дедлайнов. Цель: доставка, поддержка и отправка запрошенных материалов.",
          "Переписка по заказу — ваши письма с названием продукта и скриншотом оплаты (если вы его приложили). Цель: подтвердить оплату и передать файлы.",
          "Ответы чекера — не собираются вообще. Опрос выполняется целиком в вашем браузере; результаты не покидают его, пока вы сами не сохраните или не отправите их.",
        ],
        p: [
          "Форму подписки обрабатывает сторонний сервис (formsubmit.co), пересылающий заявки на почту продавца. Аналитики, cookie и трекеров на сайте сейчас нет.",
        ],
      },
      {
        h: "3. Хранение и безопасность",
        p: [
          "Письма по заказам хранятся в почтовом ящике продавца только столько, сколько нужно для доставки и поддержки, затем удаляются по запросу или после 12 месяцев без обращения. Баз данных, выгрузок в CRM и рекламных профилей нет.",
          "Вы можете в любой момент попросить удалить ваш e-mail из переписки: напишите на hello@regkits.com — мы подтвердим и удалим.",
        ],
      },
      {
        h: "4. Ваши права",
        list: [
          "Получить копию персональных данных, которые мы храним (ваши письма).",
          "Попросить исправить или удалить данные.",
          "В любой момент отозвать согласие на рассылку.",
          "По вопросам, связанным с 152-ФЗ, вы также можете обратиться в Роскомнадзор; реквизиты — по запросу.",
        ],
        p: [
          "Отвечаем на запросы субъектов в течение 10 рабочих дней. Ничто в этой политике не ограничивает права, предоставленные вам обязательными нормами законодательства.",
        ],
      },
      {
        h: "5. Изменения",
        p: [
          "Если на сайте появятся аналитика или сервис рассылки, эта политика будет обновлена до подключения, а собираемые данные будут явно перечислены здесь.",
        ],
      },
    ],
    note: "English version: /legal/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Tiếng Việt: /legal/vi/privacy/ · Контакт: hello@regkits.com.",
  },
  vi: {
    title: "Chính sách bảo vệ dữ liệu cá nhân",
    updated: "Bản dự thảo v1.0 · Tháng 12/2026",
    intro:
      "Chính sách này giải thích dữ liệu cá nhân nào được regkits.com xử lý và vì mục đích gì. Website được thiết kế tối giản: công cụ kiểm tra không thu thập bất kỳ dữ liệu nào. Nên nhờ luật sư rà soát mẫu này trước khi áp dụng.",
    sections: [
      {
        h: "1. Bên kiểm soát dữ liệu",
        p: [
          "Bên kiểm soát: ИП Копылов Андрей Петрович (hộ kinh doanh cá thể, Nga), mã số thuế INN 870700356425 — liên hệ hello@regkits.com. Với dữ liệu cá nhân của cá nhân, bên bán tuân thủ luật dữ liệu cá nhân của Nga (152-FZ); với khách truy cập từ quốc gia khác, các quy định bắt buộc của quốc gia đó cũng được áp dụng ở mức có liên quan.",
        ],
      },
      {
        h: "2. Chúng tôi thu thập gì và vì sao",
        list: [
          "Địa chỉ e-mail — chỉ khi bạn tự nhập: để đặt bộ kit, yêu cầu hóa đơn hoặc đăng ký nhận báo cáo kèm lịch deadline. Mục đích: bàn giao, hỗ trợ và gửi tài liệu bạn yêu cầu.",
          "Thư trao đổi đơn hàng — e-mail của bạn có tên sản phẩm và ảnh chụp chuyển khoản (nếu bạn gửi kèm). Mục đích: xác nhận thanh toán và gửi tệp.",
          "Câu trả lời trong công cụ kiểm tra — không được thu thập. Bảng câu hỏi chạy hoàn toàn trong trình duyệt của bạn; kết quả không rời khỏi máy bạn trừ khi bạn tự lưu hoặc tự gửi.",
        ],
        p: [
          "Biểu mẫu e-mail được xử lý bởi một dịch vụ biểu mẫu bên thứ ba (formsubmit.co) chuyển tiếp về hộp thư của bên bán. Hiện website không có analytics, không cookie, không mã theo dõi.",
        ],
      },
      {
        h: "3. Lưu trữ và bảo mật",
        p: [
          "Thư đơn hàng được lưu trong hộp thư của bên bán chỉ trong thời gian cần thiết để bàn giao và hỗ trợ, sau đó bị xóa theo yêu cầu hoặc sau 12 tháng không có tương tác. Không có cơ sở dữ liệu, không xuất CRM, không hồ sơ quảng cáo.",
          "Bạn có thể yêu cầu xóa e-mail của mình khỏi thư trao đổi bất kỳ lúc nào: viết đến hello@regkits.com — chúng tôi xác nhận và xóa.",
        ],
      },
      {
        h: "4. Quyền của bạn",
        list: [
          "Yêu cầu bản sao dữ liệu cá nhân chúng tôi đang lưu (các thư của bạn).",
          "Yêu cầu sửa hoặc xóa.",
          "Rút lại sự đồng ý nhận thư bất kỳ lúc nào.",
          "Với yêu cầu liên quan đến luật Nga, bạn cũng có thể liên hệ Roskomnadzor; chi tiết được cung cấp theo yêu cầu.",
        ],
        p: [
          "Chúng tôi trả lời yêu cầu của chủ thể dữ liệu trong vòng 10 ngày làm việc. Chính sách này không giới hạn các quyền mà pháp luật bắt buộc trao cho bạn.",
        ],
      },
      {
        h: "5. Thay đổi",
        p: [
          "Nếu website sau này thêm analytics hoặc dịch vụ gửi thư, chính sách này sẽ được cập nhật trước khi mã được kích hoạt, và dữ liệu thu thập sẽ được liệt kê rõ ràng tại đây.",
        ],
      },
    ],
    note: "English version: /legal/privacy/ · Русская версия: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Liên hệ: hello@regkits.com.",
  },
};

/** Full eight-language privacy record (en/ru/vi inline + translated bundles). */
export const PRIVACY: Record<LegalLang, LegalDoc> = {
  ...PRIVACY_BASE,
  ko: DOCS_KO.privacy,
  ja: DOCS_JA.privacy,
  id: DOCS_ID.privacy,
  es: DOCS_ES.privacy,
  pt: DOCS_PT.privacy,
};
