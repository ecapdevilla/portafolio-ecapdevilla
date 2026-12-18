#!/usr/bin/env node
// Auditoría de accesibilidad con axe-core + Playwright sobre index.html y cv.html.
// Verifica además interacciones clave, errores de consola y desbordes en móvil (390 px).
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { ROOT, startServer, launchBrowser } from "./serve.mjs";

const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, "budgets.json"), "utf8"));
const axeSource = fs.readFileSync(path.join(ROOT, "node_modules", "axe-core", "axe.min.js"), "utf8");
const allowed = budgets.axe_violations_allowed ?? 0;

const { server, url } = await startServer(ROOT);
const browser = await launchBrowser(chromium);
const report = { generatedAt: new Date().toISOString(), url, pages: {}, interactions: null, mobile: null };
let failed = false;

try {
  for (const pageName of ["index.html", "cv.html", "privacidad.html"]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
    page.on("pageerror", err => errors.push(String(err)));
    await page.goto(`${url}/${pageName}`, { waitUntil: "load" });
    await page.waitForTimeout(900);
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ["violations", "incomplete"] });
      return {
        violations: r.violations.map(v => ({
          id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
          targets: v.nodes.slice(0, 3).map(n => n.target.join(" "))
        })),
        incomplete: r.incomplete.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
        passes: r.passes.length
      };
    });
    report.pages[pageName] = { violations: result.violations, incomplete: result.incomplete, passes: result.passes, consoleErrors: errors };
    console.log(`\n[${pageName}] axe-core: ${result.violations.length} violación(es) · ${result.passes} pases · ${result.incomplete.length} incompleto(s) · ${errors.length} error(es) de consola`);
    for (const v of result.violations) console.log(`  - ${v.impact}: ${v.id} — ${v.help} → ${v.targets.join(", ")}`);
    if (errors.length) for (const e of errors) console.log("  consola: " + e.slice(0, 200));
    if (result.violations.length > allowed || errors.length) failed = true;

    if (pageName === "index.html") {
      await page.click('[data-filter="reservas"]');
      const reservasCount = await page.locator("#projectsGrid .project").count();
      const pressedReservas = await page.getAttribute('[data-filter="reservas"]', "aria-pressed");
      await page.click('[data-filter="all"]');
      const allCount = await page.locator("#projectsGrid .project").count();
      const visibleInitial = await page.locator("#projectsGrid .project:visible").count();
      const moreBefore = await page.getAttribute("#projectsMore", "aria-expanded");
      await page.click("#projectsMore");
      const visibleExpanded = await page.locator("#projectsGrid .project:visible").count();
      const moreAfter = await page.getAttribute("#projectsMore", "aria-expanded");
      await page.fill("#projectSearch", "PowerGym");
      const searchVisible = await page.locator("#projectsGrid .project:visible").count();
      const searchTitle = (await page.locator("#projectsGrid .project:visible .thumb-title").first().textContent()) || "";
      await page.click("#searchClear");
      const visibleAfterClear = await page.locator("#projectsGrid .project:visible").count();
      const searchCleared = await page.inputValue("#projectSearch");
      report.interactions = { reservasCount, pressedReservas, allCount, visibleInitial, moreBefore, visibleExpanded, moreAfter, searchVisible, searchTitle, visibleAfterClear, searchCleared };
      const interactiveOk = reservasCount === 2 && pressedReservas === "true" && allCount === 19 &&
        visibleInitial === 6 && moreBefore === "false" && visibleExpanded === 19 && moreAfter === "true" &&
        searchVisible === 1 && /PowerGym/.test(searchTitle) && visibleAfterClear === 6 && searchCleared === "";
      console.log(`[index.html] filtros: reservas=${reservasCount} (aria-pressed=${pressedReservas}) · todos=${allCount}; ver más: ${visibleInitial}→${visibleExpanded}; búsqueda "PowerGym": ${searchVisible} → limpiar: ${visibleAfterClear} → ${interactiveOk ? "OK" : "FALLO"}`);

      // Formulario de contacto: validación y composición local del mensaje (sin salir a la red)
      await page.locator("#contacto").scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await page.evaluate(() => {
        window.__lastExternal = null;
        const orig = HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click = function () {
          if (this.target === "_blank" && /^https:\/\/wa\.me\//.test(this.href)) { window.__lastExternal = this.href; return; }
          return orig.call(this);
        };
      });
      await page.click('#leadForm button[type="submit"]');
      const leadError = (await page.textContent("#leadStatus")) || "";
      await page.fill("#leadName", "Barbería Demo");
      await page.selectOption("#leadNeed", { label: "Sistema de gestión a medida" });
      await page.fill("#leadDetail", "Control de citas y ventas");
      await page.click('#leadForm button[type="submit"]');
      const leadExternal = await page.evaluate(() => window.__lastExternal);
      const leadStatus = (await page.textContent("#leadStatus")) || "";
      const leadDecoded = leadExternal ? decodeURIComponent(leadExternal) : "";
      const leadOk = /Escribe tu nombre/.test(leadError) &&
        typeof leadExternal === "string" && leadExternal.startsWith("https://wa.me/573023233326?text=") &&
        /Barbería Demo/.test(leadDecoded) && /Sistema de gestión a medida/.test(leadDecoded) && /Control de citas y ventas/.test(leadDecoded) &&
        /Abriendo WhatsApp/.test(leadStatus);
      report.interactions.leadForm = { leadError, leadStatus, leadUrlOk: typeof leadExternal === "string" && leadExternal.startsWith("https://wa.me/573023233326?text=") };
      console.log(`[index.html] formulario de contacto: validación=${/Escribe tu nombre/.test(leadError) ? "OK" : "FALLO"} · mensaje WhatsApp=${leadOk ? "OK" : "FALLO"}`);
      if (!interactiveOk || !leadOk || errors.length) failed = true;
    }
    await ctx.close();
  }

  // Vista móvil: sin desbordes horizontales ni errores de página
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mpage = await mctx.newPage();
  const merrors = [];
  mpage.on("pageerror", e => merrors.push(String(e)));
  await mpage.goto(`${url}/index.html`, { waitUntil: "load" });
  await mpage.waitForTimeout(800);
  const overflow = await mpage.evaluate(() => ({ innerWidth: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  report.mobile = { ...overflow, consoleErrors: merrors.length };
  const mobileOk = overflow.scrollWidth <= overflow.innerWidth + 1 && merrors.length === 0;
  console.log(`[móvil 390 px] scrollWidth=${overflow.scrollWidth} · innerWidth=${overflow.innerWidth} → ${mobileOk ? "OK" : "FALLO"}`);
  if (!mobileOk) failed = true;
  await mctx.close();
} finally {
  await browser.close();
  server.close();
}

fs.mkdirSync(path.join(ROOT, "artifacts"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "artifacts", "a11y-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log("\nReporte guardado en artifacts/a11y-report.json");
if (failed) {
  console.error("FALLO: revisa los hallazgos de accesibilidad, consola o interacciones.");
  process.exit(1);
}
console.log("OK: accesibilidad, consola, interacciones y móvil sin hallazgos.");
