#!/usr/bin/env node
// Escaneo básico de secretos en archivos del repositorio (sin dependencias externas).
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./serve.mjs";

const SKIP_DIRS = new Set([".git", "node_modules", "artifacts", "playwright-report", "test-results", ".vercel"]);
const MAX_BYTES = 1024 * 1024;
const SELF = path.resolve(process.argv[1]);

const RULES = [
  { id: "private-key", label: "Clave privada", re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/ },
  { id: "aws-key", label: "AWS Access Key ID", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "github-token", label: "Token de GitHub", re: /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/ },
  { id: "openai-key", label: "Clave tipo OpenAI", re: /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/ },
  { id: "google-api-key", label: "Clave API de Google", re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { id: "slack-token", label: "Token de Slack", re: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/ },
  { id: "generic-assignment", label: "Asignación de secreto", re: /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token)\b\s*[:=]\s*["'][^"'\s]{8,}["']/i }
];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name), out);
    } else if (entry.isFile()) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

const files = walk(ROOT);
const findings = [];
let scanned = 0;
for (const file of files) {
  if (path.resolve(file) === SELF) continue; // el propio escáner contiene los patrones
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (rel === "package-lock.json") continue; // contiene hashes de integridad, no secretos
  const stat = fs.statSync(file);
  if (stat.size > MAX_BYTES) continue;
  const buf = fs.readFileSync(file);
  if (buf.includes(0)) continue; // binario
  const text = buf.toString("utf8");
  scanned++;
  const lines = text.split(/\r?\n/);
  for (const rule of RULES) {
    lines.forEach((line, idx) => {
      if (rule.re.test(line)) {
        // Evitar falsos positivos obvios de documentación/plantillas
        if (/example|placeholder|tu[-_]|your[-_]|xxx|\[REDACTED\]|process\.env/i.test(line)) return;
        findings.push({ file: rel, line: idx + 1, rule: rule.id, label: rule.label });
      }
    });
  }
}

console.log(`\n=== Escaneo de secretos (${scanned} archivos de texto revisados) ===`);
if (findings.length) {
  for (const f of findings) console.error(`POSIBLE SECRETO [${f.label}] ${f.file}:${f.line}`);
  console.error(`\nSe encontraron ${findings.length} coincidencias. Retira el secreto antes de continuar.`);
  process.exit(1);
}
console.log("OK: sin secretos detectados.");
