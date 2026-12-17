#!/usr/bin/env node
// Mide el presupuesto de rendimiento de index.html en un navegador real (Playwright + Chromium).
// Presupuesto versionado en budgets.json: LCP, CLS, peso inicial local y nodos DOM.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { ROOT, startServer, launchBrowser } from "./serve.mjs";

const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const { server, url } = await startServer(ROOT);
const browser = await launchBrowser(chromium);
let data;
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0 };
    try {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) window.__perf.lcp = Math.max(window.__perf.lcp, e.startTime);
      }).observe({ type: "largest-contentful-paint", buffered: true });
    } catch (e) { /* API no disponible */ }
    try {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    } catch (e) { /* API no disponible */ }
  });
  await page.goto(`${url}/index.html`, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  data = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0] || {};
    const paints = Object.fromEntries(performance.getEntriesByType("paint").map(p => [p.name, p.startTime]));
    const resources = performance.getEntriesByType("resource").map(r => ({ name: r.name, initiatorType: r.initiatorType }));
    return {
      ttfb: Math.round(nav.responseStart || 0),
      dcl: Math.round(nav.domContentLoadedEventEnd || 0),
      load: Math.round(nav.loadEventEnd || 0),
      fcp: Math.round(paints["first-contentful-paint"] || 0),
      lcp: Math.round(window.__perf.lcp || paints["first-contentful-paint"] || 0),
      cls: Math.round((window.__perf.cls || 0) * 10000) / 10000,
      domNodes: document.getElementsByTagName("*").length,
      resources
    };
  });
  await ctx.close();
} finally {
  await browser.close();
  server.close();
}

const htmlBytes = fs.statSync(path.join(ROOT, "index.html")).size;
const localResources = data.resources.filter(r => r.name.startsWith(url));
let localResourceBytes = 0;
for (const r of localResources) {
  try {
    const pathname = decodeURIComponent(new URL(r.name).pathname);
    const filePath = path.join(ROOT, pathname);
    if (filePath.startsWith(ROOT) && fs.existsSync(filePath)) localResourceBytes += fs.statSync(filePath).size;
  } catch (_) { /* recurso no local */ }
}
const payloadKb = Math.round(((htmlBytes + localResourceBytes) / 1024) * 10) / 10;
const checks = [
  { name: "LCP", value: data.lcp, unit: "ms", budget: budgets.lcp_ms, ok: data.lcp <= budgets.lcp_ms },
  { name: "CLS", value: data.cls, unit: "", budget: budgets.cls, ok: data.cls <= budgets.cls },
  { name: "Peso inicial local", value: payloadKb, unit: "KB", budget: budgets.initial_payload_kb, ok: payloadKb <= budgets.initial_payload_kb },
  { name: "Nodos DOM", value: data.domNodes, unit: "", budget: budgets.dom_nodes_max, ok: data.domNodes <= budgets.dom_nodes_max }
];

const report = {
  generatedAt: new Date().toISOString(),
  metrics: { ttfb_ms: data.ttfb, dcl_ms: data.dcl, load_ms: data.load, fcp_ms: data.fcp, lcp_ms: data.lcp, cls: data.cls, html_kb: Math.round((htmlBytes / 1024) * 10) / 10, local_resources_kb: Math.round((localResourceBytes / 1024) * 10) / 10, payload_kb: payloadKb, dom_nodes: data.domNodes },
  checks
};

console.log("\n=== Presupuesto de rendimiento (index.html, navegador real) ===");
console.log(`TTFB ${data.ttfb} ms · DCL ${data.dcl} ms · FCP ${data.fcp} ms · LCP ${data.lcp} ms · CLS ${data.cls}`);
console.log(`HTML ${report.metrics.html_kb} KB + recursos locales ${report.metrics.local_resources_kb} KB = ${payloadKb} KB · DOM ${data.domNodes} nodos`);
for (const c of checks) console.log(`${c.ok ? "OK  " : "FAIL"} ${c.name}: ${c.value}${c.unit} (presupuesto ≤ ${c.budget}${c.unit})`);
const failed = checks.filter(c => !c.ok);
fs.mkdirSync(path.join(ROOT, "artifacts"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "artifacts", "perf-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log("Reporte guardado en artifacts/perf-report.json");
if (failed.length) {
  console.error(`FALLO: ${failed.map(f => f.name).join(", ")} fuera de presupuesto.`);
  process.exit(1);
}
console.log("OK: rendimiento dentro del presupuesto.");
