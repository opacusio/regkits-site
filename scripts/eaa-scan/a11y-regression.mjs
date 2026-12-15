/**
 * a11y-regression.mjs — compare a fresh scan summary.json against the committed
 * baseline and fail the CI job when NEW serious/critical violations appear or a
 * page breaks (non-200 / scan error).
 *
 * Usage:
 *   node a11y-regression.mjs <summary.json> <baseline.json> [--report out.md]
 *
 * Baseline format (baseline-desktop.json):
 *   { "pages": { "<url>": { "critical": n, "serious": n, "total": n, "error": null } } }
 */
import { readFileSync, writeFileSync } from "fs";

const [summaryPath, basePath] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const reportIdx = process.argv.indexOf("--report");
const reportPath = reportIdx >= 0 ? process.argv[reportIdx + 1] : null;

if (!summaryPath || !basePath) {
  console.error("Usage: node a11y-regression.mjs <summary.json> <baseline.json> [--report out.md]");
  process.exit(2);
}

const summary = JSON.parse(readFileSync(summaryPath, "utf8"));
const baseline = JSON.parse(readFileSync(basePath, "utf8")).pages || {};

const countCS = (r) => {
  let critical = 0;
  let serious = 0;
  let total = 0;
  for (const v of r.violations || []) {
    if (v.impact === "critical") critical++;
    if (v.impact === "serious") serious++;
    total++;
  }
  return { critical, serious, total };
};

const rows = [];
let failed = false;

for (const r of summary) {
  const c = countCS(r);
  const b = baseline[r.url] || { critical: 0, serious: 0, total: 0 };
  const problems = [];
  if (r.error) problems.push(`scan error: ${r.error}`);
  else if (r.status !== 200) problems.push(`HTTP status ${r.status}`);
  if (c.critical > b.critical) problems.push(`critical ${b.critical} → ${c.critical}`);
  if (c.serious > b.serious) problems.push(`serious ${b.serious} → ${c.serious}`);
  if (problems.length) failed = true;
  rows.push({ url: r.url, ...c, baseline: b, problems, ok: problems.length === 0 });
}

let md = `# A11y regression check — ${new Date().toISOString()}\n\n`;
md += `Pages: ${rows.length} · rules: WCAG 2.1 A/AA · baseline: ${basePath}\n\n`;
md += `| Page | crit | serious | rules | baseline (c/s) | Status |\n|---|---|---|---|---|---|\n`;
for (const r of rows) {
  md += `| ${r.url} | ${r.critical} | ${r.serious} | ${r.total} | ${r.baseline.critical}/${r.baseline.serious} | ${r.ok ? "OK" : "REGRESSION: " + r.problems.join("; ")} |\n`;
}
md += `\n**Result: ${failed ? "FAIL — new serious/critical issues found" : "PASS — no new serious/critical issues"}**\n`;

console.log(md);
if (reportPath) writeFileSync(reportPath, md, "utf8");
process.exit(failed ? 1 : 0);
