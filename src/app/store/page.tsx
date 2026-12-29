import type { Metadata } from "next";

/**
 * Dedicated project page: Agent Store (Newagentstore) — one of the three
 * regkits.com projects. The live store runs on store.regkits.com with the
 * Telegram catalog bot @Newagentstorebot.
 */

export const metadata: Metadata = {
  title: "Agent Store — Newagentstore | regkits.com",
  description:
    "Newagentstore — цифровые продукты для эпохи ИИ-агентов: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Оплата криптой, доставка мгновенно. Каталог в Telegram-боте @Newagentstorebot.",
  alternates: {
    canonical: "/store/",
  },
};

const CSS = `
.rk-p{background:#f7f8fa;min-height:100vh;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;display:flex;flex-direction:column}
.rk-p *{box-sizing:border-box;margin:0;padding:0}
.rk-p .rk-wrap{width:100%;max-width:880px;margin:0 auto;padding:0 24px}
.rk-p .rk-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:26px 0 0}
.rk-p .rk-top nav{display:flex;gap:14px;flex-wrap:wrap}
.rk-p .rk-top a{font-size:13.5px;color:#64748b;text-decoration:none}
.rk-p .rk-top a:hover{color:#1d4ed8}
.rk-p .rk-top a.on{color:#0f172a;font-weight:600}
.rk-p .rk-header{padding:40px 0 8px}
.rk-p .rk-kicker{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#7c3aed;background:#f5f0ff;border:1px solid #e6d9ff;border-radius:999px;padding:6px 14px}
.rk-p h1{font-size:38px;line-height:1.15;letter-spacing:-.02em;margin:20px 0 12px}
.rk-p .rk-sub{font-size:17px;color:#64748b;max-width:620px;line-height:1.6}
.rk-p .rk-cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0 6px}
.rk-p .rk-cta a{display:inline-block;text-decoration:none;font-size:15px;font-weight:600;border-radius:12px;padding:13px 22px}
.rk-p .rk-cta .rk-btn1{background:#7c3aed;color:#fff}
.rk-p .rk-cta .rk-btn1:hover{background:#6d28d9}
.rk-p .rk-cta .rk-btn2{background:#fff;color:#0f172a;border:1px solid #e2e8f0}
.rk-p .rk-cta .rk-btn2:hover{border-color:#c4b5fd}
.rk-p h2{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#64748b;padding:34px 0 14px}
.rk-p .rk-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:640px){.rk-p .rk-grid{grid-template-columns:1fr}.rk-p h1{font-size:30px}}
.rk-p .rk-item{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px 20px;display:flex;gap:14px;align-items:flex-start}
.rk-p .rk-item b{font-size:15.5px;line-height:1.4;display:block}
.rk-p .rk-item p{font-size:14px;color:#64748b;line-height:1.55;margin-top:6px}
.rk-p .rk-price{margin-left:auto;flex:0 0 auto;font-size:14px;font-weight:700;color:#7c3aed;background:#f5f0ff;border-radius:999px;padding:4px 12px;white-space:nowrap}
.rk-p .rk-note{font-size:13.5px;color:#64748b;line-height:1.6;padding:18px 0 0;max-width:640px}
.rk-p .rk-note code{font-size:12.5px;background:#eef1f5;border-radius:6px;padding:2px 7px}
.rk-p .rk-footer{margin-top:auto;padding:30px 0 40px}
.rk-p .rk-footer .rk-wrap{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
.rk-p .rk-footer span,.rk-p .rk-footer a{font-size:13px;color:#64748b;text-decoration:none}
.rk-p .rk-footer a:hover{color:#1d4ed8}
`;

export default function StoreProject() {
  return (
    <div className="rk-p">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="rk-top rk-wrap">
        <span style={{ fontSize: 13.5, color: "#64748b" }}>regkits.com · projects</span>
        <nav>
          <a href="/">Laws</a>
          <a href="/store/" className="on">Agent Store</a>
          <a href="/geo/">GEO Journal</a>
        </nav>
      </div>
      <header className="rk-header rk-wrap">
        <span className="rk-kicker">Agent Store</span>
        <h1>Newagentstore</h1>
        <p className="rk-sub">
          Цифровые продукты для эпохи ИИ-агентов. Оплата криптой, доставка
          мгновенно: купил — применил за 5 минут.
        </p>
        <div className="rk-cta">
          <a className="rk-btn1" href="https://store.regkits.com/">
            store.regkits.com →
          </a>
          <a className="rk-btn2" href="https://t.me/Newagentstorebot">
            Каталог в Telegram: @Newagentstorebot
          </a>
        </div>
      </header>
      <main className="rk-wrap">
        <h2>Каталог — 5 продуктов</h2>
        <div className="rk-grid">
          <div className="rk-item">
            <div>
              <b>GEO Auditor — аудит цитируемости в ИИ-движках</b>
              <p>
                Навык для Claude: оценивает статью по 8 факторам цитируемости
                (ChatGPT, Perplexity, AI Overviews), ставит балл из 80 и
                переписывает слабые места.
              </p>
            </div>
            <span className="rk-price">$19</span>
          </div>
          <div className="rk-item">
            <div>
              <b>Vibe-Code Reviewer — аудит ИИ-собранных приложений</b>
              <p>
                Находит уязвимости в проектах, собранных Lovable/Bolt/v0:
                утечки ключей, дыры в auth, отсутствие RLS — со сниппетами
                исправлений.
              </p>
            </div>
            <span className="rk-price">$29</span>
          </div>
          <div className="rk-item">
            <div>
              <b>Landing Compliance Checker — аудит лендинга на юр-риски</b>
              <p>
                Навык для Claude: проверяет лендинг и рекламные тексты по 10
                блокам (согласия у форм, cookie, дисклеймеры, earnings claims,
                автопродление), ставит балл риска из 100 и даёт готовые
                формулировки для вставки. Партнёр навыка AI Compliance Checker
                с regkits.com.
              </p>
            </div>
            <span className="rk-price">$19</span>
          </div>
          <div className="rk-item">
            <div>
              <b>SaaS Landing Starter Kit</b>
              <p>
                Готовый тёмный лендинг без зависимостей (чистый HTML/CSS) +
                мастер-промпт для пересборки в Lovable/Bolt + инструкция по
                подключению крипто-оплаты.
              </p>
            </div>
            <span className="rk-price">$15</span>
          </div>
          <div className="rk-item">
            <div>
              <b>Answer-Checklist — 10 пунктов перед публикацией</b>
              <p>
                Бесплатный навык: чек-лист, который делает статью цитируемой
                для ChatGPT, Perplexity и Google AI Overviews. Забирайте и
                делитесь.
              </p>
            </div>
            <span className="rk-price">$0</span>
          </div>
        </div>
        <p className="rk-note">
          Покупка и выдача файлов — через Telegram-бота{" "}
          <a href="https://t.me/Newagentstorebot" style={{ color: "#7c3aed" }}>
            @Newagentstorebot
          </a>
          : каталог, оплата в криптовалюте, файлы приходят в чат сразу после
          оплаты. Лендинг магазина — <code>store.regkits.com</code> (поддомен
          настраивается); пока он открывается по адресу{" "}
          <a href="/shop/" style={{ color: "#7c3aed" }}>
            regkits.com/shop
          </a>
          .
        </p>
      </main>
      <footer className="rk-footer">
        <div className="rk-wrap">
          <span>© 2026 regkits.com</span>
          <a href="/">← regkits.com</a>
        </div>
      </footer>
    </div>
  );
}
