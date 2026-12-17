#!/usr/bin/env node
// Servidor estático mínimo para previsualización local y pruebas automáticas.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2"
};

export function startServer(root = ROOT, port = 0) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
        const rel = urlPath === "/" ? "/index.html" : urlPath;
        const filePath = path.normalize(path.join(root, rel));
        if (!filePath.startsWith(root)) {
          res.writeHead(403, { "Content-Type": "text/plain" });
          res.end("Forbidden");
          return;
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Not found");
          return;
        }
        res.writeHead(200, {
          "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream",
          "Cache-Control": "no-store"
        });
        fs.createReadStream(filePath).pipe(res);
      } catch (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal error");
      }
    });
    server.on("error", reject);
    server.listen(port, "127.0.0.1", () => {
      const actualPort = server.address().port;
      resolve({ server, port: actualPort, root, url: `http://127.0.0.1:${actualPort}` });
    });
  });
}

async function launchBrowser(chromium) {
  const opts = { headless: true };
  if (process.env.PW_CHANNEL) {
    return chromium.launch({ ...opts, channel: process.env.PW_CHANNEL });
  }
  try {
    return await chromium.launch(opts);
  } catch (err) {
    for (const channel of ["chrome", "msedge"]) {
      try {
        return await chromium.launch({ ...opts, channel });
      } catch (_) {
        /* intenta el siguiente canal */
      }
    }
    throw new Error("No se encontró un navegador para Playwright. Ejecuta: npx playwright install chromium (o define PW_CHANNEL=chrome).");
  }
}

export { launchBrowser };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 8790;
  const { url } = await startServer(ROOT, port);
  console.log(`Portafolio disponible en ${url}/index.html`);
  console.log("Ctrl+C para detener.");
}
