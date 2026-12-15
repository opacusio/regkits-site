/**
 * RegKit EAA scan pipeline (week 1 of the EAA audit flow).
 *
 * Usage:
 *   node scan.mjs                                     # mini-scan: 5 default URLs of regkits.com
 *   node scan.mjs --urls "https://a,https://b"        # explicit URL list
 *   node scan.mjs --sitemap https://regkits.com/sitemap.xml --limit 30   # full pass
 *   node scan.mjs --mobile                            # 390x844 viewport pass
 *
 * Output (default: <project>/download/eaa-scan/<date>-<mode>/):
 *   summary.json   - per-URL violations, impact counts, axe meta
 *   report.md      - auto-triage: top issues by impact + affected pages
 *   <slug>.png     - viewport screenshot of every scanned page
 *   console.log    - page console/pageerror entries (JS errors are EAA findings too)
 *
 * Rules: WCAG 2.1 Level A+AA tags (EAA / EN 301 549 aligns on these for web;
 * the 2.2 delta audit starts only after EN 301 549 v4.1.1 is cited in the OJEU).
 */
import { chromium } from "playwright";
import { createRequire } from "module";
import { mkdirSync, writeFileSync, readFileSync } from "fs";
import { join } from "path";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const has = (name) => args.includes(name);

const MINI_URLS = [
  "https://regkits.com/",
  "https://regkits.com/ru",
  "https://regkits.com/eu-ai-act",
  "https://regkits.com/us-ai-laws",
  "https://regkits.com/pay/en",
];

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const IMPACT_ORDER = { critical: 0, serious: 1, moderate: 2, minor: 3, null: 4 };

let urls = flag("--urls") ? flag("--urls").split(",").map((s) => s.trim()).filter(Boolean) : null;
const sitemap = flag("--sitemap");
const limit = Number(flag("--limit") || 30);
const mobile = has("--mobile");

if (!urls && sitemap) {
  const xml = await (await fetch(sitemap)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
urls = (urls || MINI_URLS).slice(0, limit);

const stamp = new Date().toISOString().slice(0, 10);
const outDir = join(
  process.cwd(),
  "..", "..", "download", "eaa-scan", `${stamp}-${mobile ? "mobile" : "desktop"}`
);
mkdirSync(outDir, { recursive: true });

const viewport = mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 };
const browser = await chromium.launch();
const context = await browser.newContext({ viewport });
const results = [];
const consoleLines = [];

for (const url of urls) {
  const slug = url.replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/gi, "_").slice(0, 60) || "root";
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (["error", "warning"].includes(msg.type()))
      consoleLines.push(`${new Date().toISOString()} [console.${msg.type()}] ${url}: ${msg.text().slice(0, 200)}`);
  });
  page.on("pageerror", (err) =>
    consoleLines.push(`${new Date().toISOString()} [pageerror] ${url}: ${String(err).slice(0, 200)}`)
  );
  const rec = { url, viewport: mobile ? "mobile-390" : "desktop-1280", status: null, violations: [], passes: 0, incomplete: 0, error: null };
  try {
    const resp = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    rec.status = resp ? resp.status() : null;
    await page.addScriptTag({ content: axeSource });
    const axe = await page.evaluate((tags) => axe.run(document, { runOnly: { type: "tag", value: tags } }), TAGS);
    rec.passes = axe.passes.length;
    rec.incomplete = axe.incomplete.length;
    rec.violations = axe.violations
      .map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        wcag: v.tags.filter((t) => t.startsWith("wcag")),
        nodes: v.nodes.length,
        sample: v.nodes.slice(0, 3).map((n) => ({
          target: n.target.join(" "),
          snippet: (n.html || "").slice(0, 160),
        })),
        helpUrl: v.helpUrl,
      }))
      .sort((a, b) => (IMPACT_ORDER[a.impact] ?? 4) - (IMPACT_ORDER[b.impact] ?? 4));
    await page.screenshot({ path: join(outDir, `${slug}.png`), fullPage: false });
  } catch (e) {
    rec.error = String(e).slice(0, 300);
  }
  results.push(rec);
  await page.close();
  console.log(`${rec.error ? "ERR" : rec.status}  ${rec.violations.length} violations  ${url}`);
}

await browser.close();
if (consoleLines.length) writeFileSync(join(outDir, "console.log"), consoleLines.join("\n"), "utf8");
writeFileSync(join(outDir, "summary.json"), JSON.stringify(results, null, 2), "utf8");

// ---- auto-triage report
const byId = {};
for (const r of results)
  for (const v of r.violations) {
    byId[v.id] ||= { id: v.id, impact: v.impact, help: v.help, wcag: v.wcag.join(", "), helpUrl: v.helpUrl, pages: [], nodes: 0 };
    byId[v.id].pages.push(`${r.url} (${v.nodes})`);
    byId[v.id].nodes += v.nodes;
  }
const ranked = Object.values(byId).sort(
  (a, b) => (IMPACT_ORDER[a.impact] ?? 4) - (IMPACT_ORDER[b.impact] ?? 4) || b.nodes - a.nodes
);

let md = `# EAA scan — ${stamp} (${mobile ? "mobile 390px" : "desktop 1280px"})\n\n`;
md += `Scanned: ${results.length} pages of regkits.com · rules: WCAG 2.1 A/AA · axe-core 4.x\n\n`;
for (const r of results) {
  const crit = r.violations.filter((v) => v.impact === "critical").length;
  const ser = r.violations.filter((v) => v.impact === "serious").length;
  md += `- ${r.error ? "ERROR" : r.status} · ${r.url} — ${r.violations.length} rule(s), ${crit} critical / ${ser} serious\n`;
}
md += `\n## Issue ranking (fix top-down)\n\n`;
for (const v of ranked) {
  md += `### [${v.impact}] ${v.id} — ${v.help}\n\n`;
  md += `WCAG: ${v.wcag} · ${v.nodes} element(s) on ${v.pages.length} page(s)\n\n`;
  for (const p of v.pages) md += `- ${p}\n`;
  md += `\nHow to fix: ${v.helpUrl}\n\n`;
}
writeFileSync(join(outDir, "report.md"), md, "utf8");
console.log(`\nDone → ${outDir}`);
