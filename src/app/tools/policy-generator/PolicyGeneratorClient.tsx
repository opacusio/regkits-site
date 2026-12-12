"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { track } from "@/analytics";
import ToolShell from "@/components/ToolShell";

const DISCLAIMER =
  "Генератор формирует черновик политики на основе типовых требований Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и не заменяет юридическую консультацию. Перед публикацией проверьте текст под ваши реальные процессы; для спецкатегорий данных, биометрии и трансграничной передачи обратитесь к юристу.";

const KIT_CTA_TEXT =
  "Черновик — это только первый шаг. Полный комплект «152-ФЗ Сайт»: готовая политика (Word/PDF), формы согласий, чек-лист страницы и таблица полей для уведомления Роскомнадзора — заполнение за один вечер.";

interface DataKind {
  key: string;
  label: string;
  hint: string;
  items: string;
  purposes: string;
}

const DATA_KINDS: DataKind[] = [
  {
    key: "forms",
    label: "Формы обратной связи",
    hint: "контакты, заявки, комментарии",
    items: "имя, адрес электронной почты и содержание сообщения, которые вы добровольно указываете в формах на сайте",
    purposes: "обработка и ответ на ваше обращение, подготовка коммерческого предложения",
  },
  {
    key: "cookies",
    label: "Cookie и веб-аналитика",
    hint: "данные о посещении сайта",
    items: "cookie-файлы, IP-адрес, данные об устройстве и браузере, обезличенные сведения о действиях на сайте (системы веб-аналитики)",
    purposes: "корректная работа сайта, анализ аудитории и улучшение работы сервиса",
  },
  {
    key: "orders",
    label: "Заказы и оплата",
    hint: "e-mail, телефон, адрес доставки",
    items: "имя, адрес электронной почты, номер телефона, адрес доставки и состав заказа, необходимые для исполнения договора",
    purposes: "заключение и исполнение договора купли-продажи или оказания услуг, доставка и поддержка",
  },
  {
    key: "newsletter",
    label: "E-mail-рассылка",
    hint: "подписка на дайджест",
    items: "адрес электронной почты, который вы оставляете при подписке",
    purposes: "информационная рассылка об изменениях законодательства и обновлениях сервиса (вы можете отписаться в любой момент)",
  },
];

export default function PolicyGeneratorClient() {
  const [company, setCompany] = useState("");
  const [site, setSite] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<Record<string, boolean>>({
    forms: true,
    cookies: true,
    orders: false,
    newsletter: false,
  });
  const [thirdParties, setThirdParties] = useState(false);
  const [copied, setCopied] = useState(false);

  const c = (company.trim() || "[наименование компании / ИП]").replace(/\.$/, "");
  const s = site.trim() || "[адрес сайта]";
  const e = email.trim() || "[почта для запросов субъектов ПД]";

  const chosen = DATA_KINDS.filter((k) => selected[k.key]);

  const policy = useMemo(() => {
    const items = chosen.length
      ? chosen.map((k) => `— ${k.items}`).join(";\n")
      : "— [перечислите состав обрабатываемых данных]";
    const purposes = chosen.length
      ? chosen.map((k) => `— ${k.purposes}`).join(";\n")
      : "— [перечислите цели обработки]";
    const third = thirdParties
      ? "Оператор может передавать персональные данные третьим лицам в объёме, необходимом для исполнения обязательств: платёжным сервисам и банкам (обработка платежей), службам доставки (передача заказа), сервисам электронной рассылки (передача сообщений подписчикам). Передача осуществляется на основании договора, содержащего требования к защите персональных данных, или с согласия субъекта.\n\n"
      : "Оператор не передаёт персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством Российской Федерации.\n\n";
    const kindsList = chosen.length
      ? chosen.map((k) => k.label.toLowerCase()).join(", ")
      : "[виды обработки]";

    return `ПОЛИТИКА В ОТНОШЕНИИ ОБРАБОТКИ ПЕРСОНАЛЬНЫХ ДАННЫХ
${c} (сайт ${s})

Настоящая Политика определяет порядок обработки и защиты персональных данных в ${c} (далее — Оператор) в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» (далее — 152-ФЗ).

1. СВЕДЕНИЯ ОБ ОПЕРАТОРЕ
Оператор: ${c}. Сайт: ${s}. Обработка персональных данных ведётся в соответствии с 152-ФЗ; при наличии обязанностей оператора подаётся уведомление в Роскомнадзор (ст. 22 152-ФЗ).

2. СОСТАВ ОБРАБАТЫВАЕМЫХ ДАННЫХ
В зависимости от видов обработки (${kindsList}) Оператор обрабатывает:
${items}.
Данные предоставляются вами добровольно при использовании сайта. Мы не собираем специальные категории персональных данных и биометрические персональные данные.

3. ЦЕЛИ ОБРАБОТКИ
${purposes}.

4. ПРАВОВЫЕ ОСНОВАНИЯ
— ваше согласие на обработку персональных данных, данное в соответствии со ст. 6 ч. 1 п. 1 152-ФЗ;
— заключение и исполнение договора, стороной которого является субъект персональных данных (ст. 6 ч. 1 п. 5 152-ФЗ);
— федеральные законы и обязанности, возложенные на Оператора законодательством РФ.

5. УСЛОВИЯ ОБРАБОТКИ И ПЕРЕДАЧА ТРЕТЬИМ ЛИЦАМ
${third}Персональные данные обрабатываются с использованием средств автоматизации и без них. Данные не публикуются и не передаются третьим лицам в рекламных целях.

6. СРОКИ ОБРАБОТКИ
Персональные данные обрабатываются до достижения целей обработки либо до отзыва согласия. По истечении срока данные удаляются или обезличиваются в установленный законом срок. Данные, необходимые для исполнения договора, хранятся в течение срока, установленного законодательством (в том числе бухгалтерского и налогового).

7. ПРАВА СУБЪЕКТА ПЕРСОНАЛЬНЫХ ДАННЫХ
Вы имеете право: получить информацию об обработке ваших данных; требовать уточнения, блокирования или уничтожения данных, если они неполны, устарели или обрабатываются незаконно; отозвать согласие на обработку; обжаловать действия Оператора в Роскомнадзоре или в суде.
Запрос направляйте на ${e}. Ответ на запрос о предоставлении сведений или об отзыве согласия направляется в течение 10 рабочих дней, при уточнении данных — в течение 7 рабочих дней (ст. 20 152-ФЗ).

8. COOKIE И АНАЛИТИКА
Сайт использует cookie-файлы для корректной работы и сбора обезличенной статистики. Вы можете отключить cookie в настройках браузера — часть функций сайта при этом может работать некорректно.

9. МЕРЫ ЗАЩИТЫ
Оператор принимает правовые, организационные и технические меры для защиты персональных данных от неправомерного доступа, уничтожения, изменения и распространения: разграничение доступа, шифрование каналов передачи (HTTPS), резервное копирование и минимальный объём собираемых данных.

10. ИЗМЕНЕНИЯ ПОЛИТИКИ
Оператор может обновлять Политику; актуальная версия всегда доступна на ${s}. Существенные изменения публикуются на этой странице.

11. КОНТАКТЫ ОПЕРАТОРА
${c} · сайт ${s} · e-mail для запросов субъектов ПД: ${e}.

Черновик сгенерирован на regkits.com — это информационный материал, а не юридическая консультация. Проверьте текст под ваши процессы перед публикацией.`;
  }, [c, s, e, chosen, thirdParties]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(policy);
      setCopied(true);
      track("tool_used", { tool: "policy-generator" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the text is still selectable on the page.
    }
  }

  function download() {
    const blob = new Blob([policy], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "politika-obrabotki-pd-152fz-draft.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    track("tool_used", { tool: "policy-generator", action: "download" });
  }

  function toggle(key: string) {
    setSelected((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <ToolShell
      title="Генератор политики обработки персональных данных (152-ФЗ)"
      subtitle="Ответьте на четыре вопроса — получите черновик политики для сайта: состав данных, цели, правовые основания, права субъектов и контакты оператора. Скопируйте текст или скачайте файл и вычитайте под свои процессы."
      ctaText={KIT_CTA_TEXT}
      ctaPrimaryLabel="Кит «152-ФЗ Сайт» — 4 900 ₽"
      ctaPrimaryHref="/pay/ru/"
      disclaimer={DISCLAIMER}
      seeAlso={[
        { href: "/243-fz", label: "243-ФЗ: что делать сайту (RU)" },
        { href: "/tools/deadline-calculator", label: "Калькулятор дедлайнов" },
        { href: "/tools/ai-label", label: "Генератор этикетки ИИ-контента" },
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure (EN)" },
        { href: "/ru", label: "Бесплатная проверка ИИ" },
      ]}
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy-900">
            Компания / ИП
            <input
              value={company}
              onChange={(ev) => setCompany(ev.target.value)}
              placeholder="ИП Иванов И.И. или ООО «Ромашка»"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
          <label className="text-sm font-semibold text-navy-900">
            Сайт
            <input
              value={site}
              onChange={(ev) => setSite(ev.target.value)}
              placeholder="https://example.ru"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
          <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
            E-mail для запросов субъектов ПД
            <input
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              placeholder="privacy@company.ru"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-navy-900">Что вы обрабатываете на сайте?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {DATA_KINDS.map((k) => (
              <label
                key={k.key}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-4 py-3 text-sm transition-colors ${
                  selected[k.key]
                    ? "border-navy-300 bg-slate-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={!!selected[k.key]}
                  onChange={() => toggle(k.key)}
                  className="mt-0.5 h-4 w-4 accent-navy-900"
                />
                <span>
                  <span className="font-semibold text-slate-800">{k.label}</span>
                  <span className="block text-xs text-slate-500">{k.hint}</span>
                </span>
              </label>
            ))}
            <label
              className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-4 py-3 text-sm transition-colors sm:col-span-2 ${
                thirdParties ? "border-navy-300 bg-slate-50" : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <input
                type="checkbox"
                checked={thirdParties}
                onChange={() => setThirdParties((v) => !v)}
                className="mt-0.5 h-4 w-4 accent-navy-900"
              />
              <span>
                <span className="font-semibold text-slate-800">Передаём данные третьим лицам</span>
                <span className="block text-xs text-slate-500">
                  платёжные сервисы, доставка, рассылка — в политику добавится соответствующий раздел
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Скопировано" : "Скопировать политику"}
          </button>
          <button
            type="button"
            onClick={download}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Скачать черновик (.txt)
          </button>
        </div>

        <textarea
          readOnly
          value={policy}
          rows={16}
          className="mt-6 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700"
          aria-label="Черновик политики обработки персональных данных"
        />
      </div>
    </ToolShell>
  );
}
