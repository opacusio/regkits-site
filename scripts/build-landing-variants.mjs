#!/usr/bin/env node
/**
 * Builds per-language landing variants from the master public/landing/index.html.
 *
 * Master page  : /landing/            (all languages, JS switcher — legacy anchors
 *                                      like /landing#pricing-en keep working)
 * Variants     : /landing/ru/  /landing/en/  /landing/vi/
 *              — single-language pages, own canonical + hreflang cluster,
 *                language buttons become links between the variants.
 *
 * The generator only does deterministic string surgery on the master file, so
 * the master stays the single source of truth for content and CONFIG.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MASTER = join(ROOT, "public", "landing", "index.html");
const OUT_DIR = join(ROOT, "public", "landing");

const SITE = "https://regkits.com";

const MASTER_TITLE =
  "RegKit — комплаенс-киты: 243-ФЗ и EU AI Act за один вечер";
const MASTER_DESC =
  "Готовые комплаенс-киты для малых команд: «243-ФЗ Старт» — маркировка ИИ-контента: обязанность площадок с 01.03.2027, реестр ИИ-систем и политика (9 900 руб.), EU AI Act Kit Core — прозрачность по ст. 50 (149 USD). Шаблоны + инструкции, без юристов.";

const META = {
  ru: {
    title: MASTER_TITLE,
    desc: MASTER_DESC,
    canonical: `${SITE}/landing/ru/`,
    ogUrl: `${SITE}/landing/ru/`,
  },
  en: {
    title: "RegKit — AI compliance kits: 243-FZ and EU AI Act in one evening",
    desc: "Ready-made compliance kits for small teams: 243-FZ Starter — AI-content marking by 01.03.2027, AI systems register and policy (9 900 ₽); EU AI Act Kit Core — Article 50 transparency ($149). Templates + instructions, no lawyers.",
    canonical: `${SITE}/landing/en/`,
    ogUrl: `${SITE}/landing/en/`,
  },
  vi: {
    title: "RegKit — bộ kit tuân thủ: 243-FZ và EU AI Act trong một buổi tối",
    desc: "Bộ kit tuân thủ sẵn cho nhóm nhỏ: 243-FZ Starter — gắn nhãn nội dung AI trước 01.03.2027, sổ đăng ký hệ thống AI và chính sách (9 900 ₽); EU AI Act Kit Core — minh bạch Điều 50 (149 USD). Mẫu + hướng dẫn, không cần luật sư.",
    canonical: `${SITE}/landing/vi/`,
    ogUrl: `${SITE}/landing/vi/`,
  },
};

const HREFLANG = [
  `<link rel="alternate" hreflang="ru" href="${SITE}/landing/ru/">`,
  `<link rel="alternate" hreflang="en" href="${SITE}/landing/en/">`,
  `<link rel="alternate" hreflang="vi" href="${SITE}/landing/vi/">`,
  `<link rel="alternate" hreflang="x-default" href="${SITE}/landing/">`,
].join("\n");

function esc(s) {
  return s.replace(/"/g, "&quot;");
}

/** Canonical + hreflang + OG (+ forced-lang flag for variants). */
function seoBlock(lang, canonical, ogUrl) {
  const m = META[lang];
  const lines = [`<link rel="canonical" href="${canonical}">`, HREFLANG];
  lines.push(`<meta property="og:title" content="${esc(m.title)}">`);
  lines.push(`<meta property="og:description" content="${esc(m.desc)}">`);
  lines.push(`<meta property="og:url" content="${ogUrl}">`);
  lines.push(`<meta property="og:image" content="${SITE}/og/og-default.png">`);
  lines.push(`<script>window.__FORCE_LANG='${lang}';</script>`);
  return lines.join("\n");
}

/** Insert the SEO block right after the description meta tag. */
function patchHead(html, lang, canonical, ogUrl) {
  const descRe = /<meta name="description" content="[^"]*">/;
  if (!descRe.test(html)) throw new Error("description meta not found");
  return html.replace(descRe, (match) => `${match}\n${seoBlock(lang, canonical, ogUrl)}`);
}

/** Language buttons become plain links between the variant pages (relative). */
function patchLangButtons(html, current) {
  return html
    .replace(
      /<button id="btn-ru"[^>]*>RU<\/button>/,
      `<a href="/landing/ru/" class="${current === "ru" ? "on" : ""}">RU</a>`,
    )
    .replace(
      /<button id="btn-en"[^>]*>EN<\/button>/,
      `<a href="/landing/en/" class="${current === "en" ? "on" : ""}">EN</a>`,
    )
    .replace(
      /<button id="btn-vi"[^>]*>VN<\/button>/,
      `<a href="/landing/vi/" class="${current === "vi" ? "on" : ""}">VN</a>`,
    );
}

/** Style the button CSS so it also covers the replacement <a> elements. */
function patchCss(html) {
  return html
    .replace(".lang-btns button{", ".lang-btns button,.lang-btns a{")
    .replace(".lang-btns button.on{", ".lang-btns button.on,.lang-btns a.on{")
    .replace("</style>", ".lang-btns a{text-decoration:none;display:block}\n  </style>");
}

const IIFE_START = "// если пришли по якорю с языком";
const IIFE_END = "})();";

/** Variants: force the language statically and keep the anchor-scroll behaviour. */
function patchTailScript(html) {
  const start = html.indexOf(IIFE_START);
  if (start === -1) throw new Error("lang-detection IIFE not found");
  const end = html.indexOf(IIFE_END, start);
  if (end === -1) throw new Error("IIFE end not found");
  const replacement = `// вариант-страница: язык задан статически (__FORCE_LANG), якорь — только скролл
(function(){
  if (!window.__FORCE_LANG) return;
  setLang(window.__FORCE_LANG);
  var h = location.hash || '';
  var el = h ? document.querySelector(h) : null;
  if (el) setTimeout(function(){ el.scrollIntoView({behavior:'smooth', block:'start'}); }, 80);
})();`;
  return html.slice(0, start) + replacement + html.slice(end + IIFE_END.length);
}

/** setLang guards — other-language wrappers/buttons may not exist on variants. */
function guardSetLang(html) {
  return html
    .replace(
      "document.getElementById('lang-'+code).style.display = (l===code) ? '' : 'none';",
      "var w=document.getElementById('lang-'+code); if(w) w.style.display=(l===code)?'':'none';",
    )
    .replace(
      "document.getElementById('btn-'+code).classList.toggle('on', l===code);",
      "var b=document.getElementById('btn-'+code); if(b) b.classList.toggle('on', l===code);",
    );
}

/** Remove any previously generated SEO block — makes reruns idempotent. */
function stripSeo(html) {
  return html
    .replace(/<link rel="canonical"[^>]*>\n?/g, "")
    .replace(/<link rel="alternate" hreflang="[^"]*"[^>]*>\n?/g, "")
    .replace(/<meta property="og:(?:title|description|url|image)"[^>]*>\n?/g, "")
    .replace(/<script>window\.__FORCE_LANG='[^']*';<\/script>\n?/g, "");
}

function splitMaster(html) {
  const ru = html.indexOf('<div id="lang-ru">');
  const en = html.indexOf('<div id="lang-en"');
  const vi = html.indexOf('<div id="lang-vi"');
  const digest = html.indexOf('<section id="digest"');
  if (ru === -1 || en === -1 || vi === -1 || digest === -1) {
    throw new Error("language wrappers or digest section not found");
  }
  return {
    pre: html.slice(0, ru),
    ru: html.slice(ru, en),
    en: html.slice(en, vi),
    vi: html.slice(vi, digest),
    tail: html.slice(digest),
  };
}

const master = readFileSync(MASTER, "utf8");

// 1) Master page: canonical consolidated to the RU variant + hreflang cluster.
const alreadyPatched = /<link rel="canonical"/.test(master);
const patchedMaster = alreadyPatched ? master : patchHead(master, "ru", META.ru.canonical, `${SITE}/landing/`);
if (!alreadyPatched) {
  writeFileSync(MASTER, patchedMaster);
  console.log("master /landing/ patched (canonical + hreflang + OG)");
} else {
  console.log("master /landing/ already patched — keeping as is");
}

// 2) Variants.
const parts = splitMaster(patchedMaster);
for (const lang of ["ru", "en", "vi"]) {
  const m = META[lang];
  let html = stripSeo(parts.pre + parts[lang] + parts.tail);
  if (lang !== "ru") {
    // show the wanted wrapper (master keeps others display:none by default)
    html = html.replace(
      `<div id="lang-${lang}" style="display:none">`,
      `<div id="lang-${lang}">`,
    );
  }
  html = html.replace('<html lang="ru">', `<html lang="${lang}">`);
  if (m.title) html = html.replace(/<title>[^<]*<\/title>/, `<title>${m.title}</title>`);
  if (m.desc) {
    html = html.replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${esc(m.desc)}">`,
    );
  }
  html = patchHead(html, lang, m.canonical, m.ogUrl);
  html = patchLangButtons(html, lang);
  html = patchCss(html);
  html = guardSetLang(html);
  html = patchTailScript(html);

  const out = join(OUT_DIR, lang, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`variant /landing/${lang}/ written (${(html.length / 1024).toFixed(1)} KB)`);
}
console.log("done");
