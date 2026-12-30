import type { Metadata } from "next";
import { GEO } from "@/content/project-i18n";
import { clusterLangsProject } from "@/content/project-urls";
import type { Lang } from "@/types";
import ProjectsCards from "./ProjectsCards";

/**
 * Dedicated project page: GEO Journal — one of the three regkits.com
 * projects. The live journal runs on geo.regkits.com (published in Russian).
 * Rendered for every language: /geo/ is the Russian home URL, /{lang}/geo/ —
 * the other seven.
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
.rk-p .rk-kicker{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#0d9488;background:#ecfdf5;border:1px solid #ccfbf1;border-radius:999px;padding:6px 14px}
.rk-p h1{font-size:38px;line-height:1.15;letter-spacing:-.02em;margin:20px 0 12px}
.rk-p .rk-sub{font-size:17px;color:#64748b;max-width:620px;line-height:1.6}
.rk-p .rk-cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0 6px}
.rk-p .rk-cta a{display:inline-block;text-decoration:none;font-size:15px;font-weight:600;border-radius:12px;padding:13px 22px}
.rk-p .rk-cta .rk-btn1{background:#0d9488;color:#fff}
.rk-p .rk-cta .rk-btn1:hover{background:#0f766e}
.rk-p .rk-cta .rk-btn2{background:#fff;color:#0f172a;border:1px solid #e2e8f0}
.rk-p .rk-cta .rk-btn2:hover{border-color:#99f6e4}
.rk-p h2{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#64748b;padding:34px 0 14px}
.rk-p .rk-list{display:grid;gap:10px}
.rk-p .rk-item{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px 20px;text-decoration:none;display:block}
.rk-p .rk-item:hover{border-color:#99f6e4}
.rk-p .rk-item b{font-size:15.5px;line-height:1.4;color:#0f172a;display:block}
.rk-p .rk-item span{font-size:13px;color:#64748b;margin-top:4px;display:block}
.rk-p .rk-note{font-size:13.5px;color:#64748b;line-height:1.6;padding:18px 0 0;max-width:640px}
.rk-p .rk-note code{font-size:12.5px;background:#eef1f5;border-radius:6px;padding:2px 7px}
.rk-p .rk-footer{margin-top:auto;padding:30px 0 40px}
.rk-p .rk-footer .rk-wrap{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}
.rk-p .rk-footer span,.rk-p .rk-footer a{font-size:13px;color:#64748b;text-decoration:none}
.rk-p .rk-footer a:hover{color:#1d4ed8}
`;

export function geoPageMetadata(lang: Lang): Metadata {
  const c = GEO[lang];
  const canonical = lang === "ru" ? "/geo/" : `/${lang}/geo/`;
  return {
    title: c.metaTitle,
    description: c.metaDesc,
    alternates: {
      canonical,
      languages: clusterLangsProject("geo"),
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

export default function GeoProjectPage({ lang }: { lang: Lang }) {
  const c = GEO[lang];
  // Russian original lives on geo.regkits.com; the other seven languages are
  // served from this site under /journal/{lang}/ (same articles, translated).
  const ru = lang === "ru";
  const journalBase = `https://geo.regkits.com/`;
  const base = ru ? journalBase : `/journal/${lang}/`;
  const links = {
    home: base,
    a1url: ru ? "https://geo.regkits.com/chto-takoe-geo.html" : `/journal/${lang}/what-is-geo.html`,
    a2url: ru
      ? "https://geo.regkits.com/kak-popast-v-otvety-chatgpt.html"
      : `/journal/${lang}/get-into-chatgpt-answers.html`,
    a3url: ru ? "https://geo.regkits.com/geo-vs-seo.html" : `/journal/${lang}/geo-vs-seo.html`,
  };
  return (
    <div className="rk-p">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* Large cross-project cards at the very top (moved up + enlarged). */}
      <ProjectsCards lang={lang} current="geo" variant="large" />
      <header className="rk-header rk-wrap">
        <span className="rk-kicker">GEO Journal</span>
        <h1>{c.h1}</h1>
        <p className="rk-sub">{c.sub}</p>
        <div className="rk-cta">
          <a className="rk-btn1" href={links.home}>
            {ru ? "geo.regkits.com →" : `/journal/${lang}/ →`}
          </a>
          <a className="rk-btn2" href={links.a1url}>
            {c.startCta}
          </a>
        </div>
      </header>
      <main className="rk-wrap">
        <h2>{c.articlesHeading}</h2>
        <div className="rk-list">
          <a className="rk-item" href={links.a1url}>
            <b>{c.a1}</b>
            <span>{links.a1url}</span>
          </a>
          <a className="rk-item" href={links.a2url}>
            <b>{c.a2}</b>
            <span>{links.a2url}</span>
          </a>
          <a className="rk-item" href={links.a3url}>
            <b>{c.a3}</b>
            <span>{links.a3url}</span>
          </a>
        </div>
        <p className="rk-note">
          {c.notePre}
          <a href="/store/" style={{ color: "#0d9488" }}>
            Agent Store
          </a>
          {c.notePost}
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
