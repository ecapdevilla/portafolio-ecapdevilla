#!/usr/bin/env node
// Chequeo de disponibilidad e integridad del sitio publicado (uptime + regresiones de privacidad).
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { ROOT } from "./serve.mjs";

const BASE = (process.env.PROD_BASE_URL || "https://ecapdevilla.github.io/portafolio-ecapdevilla/").replace(/\/?$/, "/");
const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const timeout = budgets.external_links_timeout_ms || 20000;
const retries = budgets.external_links_retries || 3;

async function fetchWithRetry(url, acceptStatuses) {
  let last = "";
  for (let attempt = 1; attempt <= retries; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(url, { redirect: "follow", signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; PortafolioUptime/1.0)", "Cache-Control": "no-cache" } });
      clearTimeout(timer);
      const status = res.status;
      if (acceptStatuses.includes(status)) {
        const buf = Buffer.from(await res.arrayBuffer());
        return { ok: true, status, type: res.headers.get("content-type") || "", size: buf.length, buf };
      }
      last = `HTTP ${status}`;
      if (status >= 400 && status < 500 && status !== 429) break;
    } catch (err) {
      clearTimeout(timer);
      last = err.name === "AbortError" ? `timeout ${timeout} ms` : (err.cause?.code || err.message || "error de red");
    }
    if (attempt < retries) await new Promise(r => setTimeout(r, 1000 * attempt));
  }
  return { ok: false, status: last, type: "", size: 0, buf: Buffer.alloc(0) };
}

const checks = [
  { name: "Home publicada", url: BASE, statuses: [200], verify: r => r.buf.toString("utf8").includes("Capdevilla Pacheco") && r.buf.toString("utf8").includes("hero-socials") },
  { name: "Hoja de vida web", url: BASE + "cv.html", statuses: [200], verify: r => r.buf.toString("utf8").includes("Hoja de Vida") },
  { name: "Privacidad", url: BASE + "privacidad.html", statuses: [200], verify: r => r.buf.toString("utf8").includes("Política de privacidad") },
  { name: "Hoja de vida PDF", url: BASE + "HV_Estiben_Capdevilla.pdf", statuses: [200], verify: r => r.buf.subarray(0, 4).toString() === "%PDF" && r.size > 50000 },
  { name: "Foto de perfil", url: BASE + "foto-perfil.jpg", statuses: [200], verify: r => r.size > 10000 },
  { name: "Fuente Inter", url: BASE + "fonts/inter-latin-var.woff2", statuses: [200], verify: r => r.size > 10000 },
  { name: "Fuente Sora", url: BASE + "fonts/sora-latin-var.woff2", statuses: [200], verify: r => r.size > 10000 },
  { name: "repos_list.json NO público (regresión de privacidad)", url: BASE + "repos_list.json", statuses: [404], verify: () => true },
  { name: "HTML gzip razonable (< 100 KB)", url: BASE + "index.html", statuses: [200], metric: r => gzipSync(r.buf).length, verify: r => gzipSync(r.buf).length < 100 * 1024 }
];

const results = [];
for (const c of checks) {
  const r = await fetchWithRetry(c.url, c.statuses);
  let ok = r.ok;
  if (ok && c.verify) {
    try { ok = Boolean(c.verify(r)); } catch (_) { ok = false; }
  }
  const size = r.ok && c.metric ? c.metric(r) : r.size;
  results.push({ name: c.name, url: c.url, ok, status: r.status, size });
}

console.log(`\n=== Chequeo de producción (${BASE}) ===`);
for (const r of results) console.log(`${r.ok ? "OK  " : "FAIL"} ${String(r.status).padEnd(14)} ${r.name} (${r.size} bytes)`);
const failed = results.filter(r => !r.ok);
console.log(`\nResumen producción: ${results.length - failed.length}/${results.length} OK · ${failed.length} fallo(s).`);
if (failed.length) {
  console.error("FALLOS: " + failed.map(f => f.name).join(", "));
  process.exit(1);
}
