#!/usr/bin/env node
// Verificación de enlaces internos, anclas, recursos locales y (con --external) demos publicados.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./serve.mjs";

const args = new Set(process.argv.slice(2));
const external = args.has("--external");
const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const failures = [];
const warnings = [];
const checks = [];

const pages = ["index.html", "cv.html", "privacidad.html"];

function getAttr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? m[1] : null;
}

for (const page of pages) {
  const raw = fs.readFileSync(path.join(ROOT, page), "utf8");
  // Se excluyen bloques de script/estilo para no interpretar plantillas JS como HTML.
  const html = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(m => m[0]);
  const hrefs = anchors.map(a => getAttr(a, "href")).filter(Boolean);

  // 1) Anclas internas (#id) con destino existente
  for (const href of hrefs.filter(h => h.startsWith("#") && h.length > 1)) {
    checks.push({ page, type: "ancla", target: href, ok: ids.has(href.slice(1)) });
    if (!ids.has(href.slice(1))) failures.push(`${page}: ancla sin destino ${href}`);
  }

  // 2) Recursos locales referenciados (href/src y url() dentro de estilos)
  const refs = new Set();
  for (const m of html.matchAll(/<(?:a|link|script|img|source)\b[^>]*(?:href|src)="([^"]+)"/gi)) {
    const value = m[1];
    if (!value || value.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(value)) continue;
    refs.add(value.split("#")[0].split("?")[0]);
  }
  for (const m of raw.matchAll(/url\(['"]?([^'")]+)['"]?\)/gi)) {
    const value = m[1].trim();
    if (!value || /^(https?:|data:|#)/i.test(value)) continue;
    refs.add(value.split("#")[0].split("?")[0]);
  }
  for (const ref of refs) {
    const ok = fs.existsSync(path.join(ROOT, ref));
    checks.push({ page, type: "archivo local", target: ref, ok });
    if (!ok) failures.push(`${page}: recurso local inexistente ${ref}`);
  }

  // 3) Enlaces externos: protocolo seguro y target=_blank con noopener
  for (const a of anchors.filter(x => /\btarget="_blank"/i.test(x))) {
    const rel = (getAttr(a, "rel") || "").toLowerCase();
    if (!rel.includes("noopener")) failures.push(`${page}: target=_blank sin rel=noopener (${getAttr(a, "href")})`);
  }
  for (const href of hrefs.filter(h => /^http:\/\//i.test(h))) {
    failures.push(`${page}: enlace inseguro http:// ${href}`);
  }
  for (const href of hrefs.filter(h => /^https?:\/\//i.test(h))) {
    let parsed;
    try { parsed = new URL(href); } catch (_) { failures.push(`${page}: URL inválida ${href}`); continue; }
    if (parsed.protocol !== "https:") failures.push(`${page}: URL sin HTTPS ${href}`);
  }
  for (const href of hrefs.filter(h => h.startsWith("mailto:"))) {
    if (!/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+/i.test(href)) failures.push(`${page}: mailto inválido ${href}`);
  }
  for (const href of hrefs.filter(h => h.startsWith("https://wa.me/"))) {
    if (!/^https:\/\/wa\.me\/\d{10,15}(\?sphere=[^&]+)?([?&]text=.*)?$/.test(href)) warnings.push(`${page}: formato WhatsApp a revisar ${href}`);
  }
}

// 4) URLs de proyectos (arreglo PROJECTS dentro de index.html)
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const projectSection = indexHtml.slice(indexHtml.indexOf("const PROJECTS = ["), indexHtml.indexOf("/* ===== RENDER ===== */"));
const projectUrls = [...projectSection.matchAll(/url:\s*"([^"]+)"/g)].map(m => m[1]);
checks.push({ page: "index.html", type: "proyectos", target: `${projectUrls.length} URLs`, ok: projectUrls.length >= 18 });
if (projectUrls.length < 18) failures.push(`index.html: se esperaban al menos 18 proyectos y se encontraron ${projectUrls.length}`);
for (const u of projectUrls) {
  if (!/^https:\/\//.test(u)) failures.push(`index.html: URL de proyecto sin HTTPS ${u}`);
}

// 5) Salida de chequeo interno
console.log(`\n=== Chequeo de enlaces internos y recursos (${pages.join(", ")}) ===`);
for (const c of checks) console.log(`${c.ok ? "OK  " : "FAIL"} [${c.type}] ${c.page} → ${c.target}`);
for (const w of warnings) console.log(`WARN ${w}`);
if (failures.length) {
  console.error("\nFallos:");
  for (const f of failures) console.error(" - " + f);
}
console.log(`\nResumen interno: ${checks.filter(c => c.ok).length}/${checks.length} OK · ${failures.length} fallo(s) · ${warnings.length} aviso(s).`);

if (!external) {
  process.exit(failures.length ? 1 : 0);
}

// 6) Chequeo externo (demos, perfiles) con reintentos y timeout
const externalUrls = new Set([...projectUrls, "https://github.com/ecapdevilla"]);
const linkedin = [...indexHtml.matchAll(/https:\/\/www\.linkedin\.com\/in\/[A-Za-z0-9-]+/g)].map(m => m[0]);
for (const l of linkedin) externalUrls.add(l);
const list = [...externalUrls];
const timeout = budgets.external_links_timeout_ms || 20000;
const retries = budgets.external_links_retries || 3;

async function checkOne(url) {
  let lastError = "";
  for (let attempt = 1; attempt <= retries; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(url, {
        redirect: "follow",
        signal: ctrl.signal,
        headers: { "User-Agent": "Mozilla/5.0 (compatible; PortafolioLinkChecker/1.0)" }
      });
      clearTimeout(timer);
      const status = res.status;
      // 401/403/429/999: protección anti-bots de algunos perfiles (LinkedIn devuelve 999), no es enlace roto
      if (status >= 200 && status < 400) return { url, status, level: "ok" };
      if ([401, 403, 429, 999].includes(status)) return { url, status, level: "warn" };
      lastError = `HTTP ${status}`;
      if (status >= 400 && status < 500 && status !== 429) break; // 404/410 no mejora reintentando
    } catch (err) {
      clearTimeout(timer);
      lastError = err.name === "AbortError" ? `timeout ${timeout} ms` : (err.cause?.code || err.message || "error de red");
    }
    if (attempt < retries) await new Promise(r => setTimeout(r, 1200 * attempt));
  }
  return { url, status: lastError, level: "fail" };
}

const results = [];
const queue = [...list];
const workers = Array.from({ length: Math.min(6, queue.length) }, async () => {
  while (queue.length) {
    const url = queue.shift();
    results.push(await checkOne(url));
  }
});
await Promise.all(workers);
results.sort((a, b) => a.url.localeCompare(b.url));

console.log(`\n=== Chequeo de enlaces externos (${results.length} URLs, timeout ${timeout} ms, reintentos ${retries}) ===`);
for (const r of results) console.log(`${r.level === "ok" ? "OK  " : r.level === "warn" ? "WARN" : "FAIL"} ${String(r.status).padEnd(14)} ${r.url}`);
const extFails = results.filter(r => r.level === "fail");
const extWarn = results.filter(r => r.level === "warn");
console.log(`\nResumen externo: ${results.filter(r => r.level === "ok").length} OK · ${extWarn.length} aviso(s) · ${extFails.length} caído(s).`);
process.exit((failures.length || extFails.length) ? 1 : 0);
