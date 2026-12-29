import type { Metadata } from "next";

/**
 * Dedicated project page: GEO Journal — one of the three regkits.com
 * projects. The live journal runs on geo.regkits.com.
 */

export const metadata: Metadata = {
  title: "GEO Journal — Generative Engine Optimization | regkits.com",
  description:
    "Журнал о GEO (Generative Engine Optimization) и ИИ-поиске: как попасть в ответы ChatGPT, Perplexity и Google AI Overviews. Практика цитируемости в ИИ-движках.",
  alternates: {
    canonical: "/geo/",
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
.rk-p .rk-kicker{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#0d9488;background:#effcf9;border:1px solid #cbf1ea;border-radius:999px;padding:6px 14px}
.rk-p h1{font-size:38px;line-height:1.15;letter-spacing:-.02em;margin:20px 0 12px}
.rk-p .rk-sub{font-size:17px;color:#64748b;max-width:620px;line-height:1.6}
.rk-p .rk-cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0 6px}
.rk-p .rk-cta a{display:inline-block;text-decoration:none;font-size:15px;font-weight:600;border-radius:12px;padding:13px 22px}
.rk-p .rk-cta .rk-btn1{background:#0d9488;color:#fff}
.rk-p .rk-cta .rk-btn1:hover{background:#0f766e}
.rk-p .rk-cta .rk-btn2{background:#fff;color:#0f172a;border:1px solid #e2e8f0}
.rk-p .rk-cta .rk-btn2:hover{border-color:#99f6e4}
.rk-p h2{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#64748b;padding:34px 0 14px}
.rk-p .rk-list{display:flex;flex-direction:column;gap:12px}
.rk-p .rk-item{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px 20px;display:block;text-decoration:none;color:inherit;transition:border-color .15s ease}
.rk-p .rk-item:hover{border-color:#5eead4}
.rk-p .rk-item b{font-size:15.5px;line-height:1.4;display:block}
.rk-p .rk-item span{font-size:13px;color:#64748b;display:block;margin-top:5px}
.rk-p .rk-note{font-size:13.5px;color:#64748b;line-height:1.6;padding:18px 0 0;max-width:640px}
.rk-p .rk-note code{font-size:12.5px;background:#eef1f5;border-radius:6px;padding:2px 7px}
.rk-p .rk-footer{margin-top:auto;padding:30px 0 40px}
.rk-p .rk-footer .rk-wrap{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
.rk-p .rk-footer span,.rk-p .rk-footer a{font-size:13px;color:#64748b;text-decoration:none}
.rk-p .rk-footer a:hover{color:#1d4ed8}
`;

export default function GeoProject() {
  return (
    <div className="rk-p">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="rk-top rk-wrap">
        <span style={{ fontSize: 13.5, color: "#64748b" }}>regkits.com · projects</span>
        <nav>
          <a href="/">Laws</a>
          <a href="/store/">Agent Store</a>
          <a href="/geo/" className="on">GEO Journal</a>
        </nav>
      </div>
      <header className="rk-header rk-wrap">
        <span className="rk-kicker">GEO Journal</span>
        <h1>Журнал о GEO и ИИ-поиске</h1>
        <p className="rk-sub">
          ИИ-поиск забрал клики. GEO (Generative Engine Optimization) — о том,
          как попадать в ответы ChatGPT, Perplexity и Google AI Overviews:
          практика цитируемости вместо позиций в выдаче.
        </p>
        <div className="rk-cta">
          <a className="rk-btn1" href="https://geo.regkits.com/">
            geo.regkits.com →
          </a>
          <a className="rk-btn2" href="https://geo.regkits.com/chto-takoe-geo.html">
            Начать с «Что такое GEO»
          </a>
        </div>
      </header>
      <main className="rk-wrap">
        <h2>Статьи</h2>
        <div className="rk-list">
          <a className="rk-item" href="https://geo.regkits.com/chto-takoe-geo.html">
            <b>Что такое GEO (Generative Engine Optimization) простыми словами — 2026</b>
            <span>geo.regkits.com/chto-takoe-geo.html</span>
          </a>
          <a className="rk-item" href="https://geo.regkits.com/kak-popast-v-otvety-chatgpt.html">
            <b>Как попасть в ответы ChatGPT и Perplexity: 8 факторов цитируемости</b>
            <span>geo.regkits.com/kak-popast-v-otvety-chatgpt.html</span>
          </a>
          <a className="rk-item" href="https://geo.regkits.com/geo-vs-seo.html">
            <b>GEO vs SEO: отличия в таблице и стратегия на 2026 год</b>
            <span>geo.regkits.com/geo-vs-seo.html</span>
          </a>
        </div>
        <p className="rk-note">
          Журнал ведётся на русском языке, адрес — <code>geo.regkits.com</code>.
          Связанные инструменты: GEO Auditor в{" "}
          <a href="/store/" style={{ color: "#0d9488" }}>
            Agent Store
          </a>{" "}
          и бесплатный Answer-Checklist.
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
