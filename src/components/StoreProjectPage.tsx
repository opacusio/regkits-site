import type { Metadata } from "next";
import { STORE } from "@/content/project-i18n";
import { clusterLangsProject } from "@/content/project-urls";
import type { Lang } from "@/types";

/**
 * Dedicated project page: Agent Store (Newagentstore) — one of the three
 * regkits.com projects. The live store runs on store.regkits.com with the
 * Telegram catalog bot @Newagentstorebot. Rendered for every language:
 * /store/ is the Russian home URL, /{lang}/store/ — the other seven.
 */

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

export function storePageMetadata(lang: Lang): Metadata {
  const c = STORE[lang];
  const canonical = lang === "ru" ? "/store/" : `/${lang}/store/`;
  return {
    title: c.metaTitle,
    description: c.metaDesc,
    alternates: {
      canonical,
      languages: clusterLangsProject("store"),
    },
    openGraph: {
      type: "website",
      siteName: "regkits.com",
      title: c.metaTitle,
      description: c.metaDesc,
      url: `https://regkits.com${canonical}`,
      locale: lang === "en" ? "en_US" : lang === "ru" ? "ru_RU" : lang === "pt" ? "pt_PT" : lang === "es" ? "es_ES" : lang === "vi" ? "vi_VN" : lang === "ko" ? "ko_KR" : lang === "ja" ? "ja_JP" : "id_ID",
    },
  };
}

export default function StoreProjectPage({ lang }: { lang: Lang }) {
  const c = STORE[lang];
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
        <p className="rk-sub">{c.sub}</p>
        <div className="rk-cta">
          <a className="rk-btn1" href="https://store.regkits.com/">
            store.regkits.com →
          </a>
          <a
            className="rk-btn2"
            href="https://t.me/Newagentstorebot?start=src_site_store"
          >
            {c.catalogBtn}
          </a>
        </div>
      </header>
      <main className="rk-wrap">
        <h2>{c.catalogHeading}</h2>
        <div className="rk-grid">
          <div className="rk-item">
            <div>
              <b>{c.p1t}</b>
              <p>{c.p1d}</p>
            </div>
            <span className="rk-price">$19</span>
          </div>
          <div className="rk-item">
            <div>
              <b>{c.p2t}</b>
              <p>{c.p2d}</p>
            </div>
            <span className="rk-price">$29</span>
          </div>
          <div className="rk-item">
            <div>
              <b>{c.p3t}</b>
              <p>{c.p3d}</p>
            </div>
            <span className="rk-price">$19</span>
          </div>
          <div className="rk-item">
            <div>
              <b>{c.p4t}</b>
              <p>{c.p4d}</p>
            </div>
            <span className="rk-price">$15</span>
          </div>
          <div className="rk-item">
            <div>
              <b>{c.p5t}</b>
              <p>{c.p5d}</p>
            </div>
            <span className="rk-price">$0</span>
          </div>
        </div>
        <p className="rk-note">
          {c.notePre}
          <a
            href="https://t.me/Newagentstorebot?start=src_site_store"
            style={{ color: "#7c3aed" }}
          >
            @Newagentstorebot
          </a>
          {c.notePost}
          <a href="https://store.regkits.com/" style={{ color: "#7c3aed" }}>
            store.regkits.com
          </a>
          {c.noteDot}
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
