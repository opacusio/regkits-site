import type { Metadata } from "next";

/**
 * Project hub — the root of regkits.com is a pointer page to all projects
 * running under the regkits.com umbrella. The AI Compliance Checker that
 * used to live here is preserved at /kits/ (see src/app/kits/page.tsx).
 */

export const metadata: Metadata = {
  title: "regkits.com — project hub",
  description:
    "All regkits.com projects in one place: AI compliance kits, digital products store, GEO journal, expat tools and invoicing.",
  alternates: {
    canonical: "/",
  },
};

const HUB_CSS = `
.rk-hub{background:#f7f8fa;min-height:100vh;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;display:flex;flex-direction:column}
.rk-hub *{box-sizing:border-box;margin:0;padding:0}
.rk-hub .rk-wrap{width:100%;max-width:880px;margin:0 auto;padding:0 24px}
.rk-hub .rk-header{padding:72px 0 8px}
.rk-hub .rk-kicker{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#1d4ed8;background:#eff4ff;border:1px solid #dbe6ff;border-radius:999px;padding:6px 14px}
.rk-hub h1{font-size:40px;line-height:1.15;letter-spacing:-.02em;margin:20px 0 12px}
.rk-hub .rk-sub{font-size:17px;color:#64748b;max-width:560px;line-height:1.6}
.rk-hub .rk-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:36px 0 24px}
@media(max-width:640px){.rk-hub .rk-grid{grid-template-columns:1fr}.rk-hub h1{font-size:32px}}
.rk-hub a.rk-card{display:block;text-decoration:none;color:inherit;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:22px 24px;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}
.rk-hub a.rk-card:hover{transform:translateY(-2px);border-color:#c7d6f7;box-shadow:0 10px 28px rgba(15,23,42,.08)}
.rk-hub .rk-row{display:flex;align-items:center;gap:12px}
.rk-hub .rk-dot{width:38px;height:38px;border-radius:10px;flex:0 0 38px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;color:#fff}
.rk-hub h2{font-size:18px;font-weight:650;letter-spacing:-.01em}
.rk-hub .rk-host{font-size:13px;color:#64748b;margin-top:2px}
.rk-hub .rk-desc{font-size:14.5px;line-height:1.55;color:#64748b;margin-top:14px}
.rk-hub .rk-tag{margin-left:auto;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#64748b;border:1px solid #e2e8f0;border-radius:999px;padding:3px 9px;white-space:nowrap}
.rk-hub .rk-footer{margin-top:auto;padding:28px 0 40px}
.rk-hub .rk-footer .rk-wrap{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
.rk-hub .rk-footer span{font-size:13px;color:#64748b}
.rk-hub .rk-footer a{color:#64748b;text-decoration:none;font-size:13px}
.rk-hub .rk-footer a:hover{color:#1d4ed8}
`;

type Project = {
  href: string;
  letter: string;
  color: string;
  title: string;
  host: string;
  tag: string;
  desc: string;
};

const PROJECTS: Project[] = [
  {
    href: "/kits/",
    letter: "R",
    color: "#0f172a",
    title: "RegKit — AI Compliance",
    host: "regkits.com/kits",
    tag: "Compliance",
    desc: "AI Compliance Checker and ready-made compliance kits: EU AI Act, US state laws, Korea, Japan, Vietnam, Brazil, Mexico, Russia (243-FZ). Eight languages.",
  },
  {
    href: "https://store.regkits.com/",
    letter: "S",
    color: "#7c3aed",
    title: "Agent Store",
    host: "store.regkits.com",
    tag: "RU",
    desc: "Лендинг магазина Newagentstore: цифровые продукты эпохи ИИ-агентов — пакеты скиллов, шаблоны и чек-листы. Оплата криптовалютой.",
  },
  {
    href: "https://geo.regkits.com/",
    letter: "G",
    color: "#0d9488",
    title: "GEO Journal",
    host: "geo.regkits.com",
    tag: "RU",
    desc: "Журнал о GEO (Generative Engine Optimization) и ИИ-поиске: как попадать в ответы ChatGPT, Perplexity и Google AI Overviews.",
  },
  {
    href: "https://expat.regkits.com/",
    letter: "E",
    color: "#d97706",
    title: "Expat Hub",
    host: "expat.regkits.com",
    tag: "Separate",
    desc: "Tools and guides for expats, maintained as a separate project.",
  },
  {
    href: "https://invoice.regkits.com/",
    letter: "I",
    color: "#dc2626",
    title: "InvoiceWing",
    host: "invoice.regkits.com",
    tag: "Separate",
    desc: "Invoicing for freelancers and small businesses, maintained as a separate project.",
  },
];

export default function Hub() {
  return (
    <div className="rk-hub">
      <style dangerouslySetInnerHTML={{ __html: HUB_CSS }} />
      <header className="rk-header rk-wrap">
        <span className="rk-kicker">regkits.com</span>
        <h1>Project hub</h1>
        <p className="rk-sub">
          All projects running under the regkits.com umbrella — one page, one link each.
        </p>
      </header>
      <main className="rk-wrap rk-grid">
        {PROJECTS.map((p) => (
          <a className="rk-card" href={p.href} key={p.host}>
            <div className="rk-row">
              <div className="rk-dot" style={{ background: p.color }}>
                {p.letter}
              </div>
              <div>
                <h2>{p.title}</h2>
                <div className="rk-host">{p.host}</div>
              </div>
              <span className="rk-tag">{p.tag}</span>
            </div>
            <p className="rk-desc">{p.desc}</p>
          </a>
        ))}
      </main>
      <footer className="rk-footer">
        <div className="rk-wrap">
          <span>© 2026 regkits.com</span>
          <a href="https://regkit.gumroad.com/">regkit.gumroad.com</a>
        </div>
      </footer>
    </div>
  );
}
