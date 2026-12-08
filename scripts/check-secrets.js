'use strict';

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
let files;
try {
  files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
    .split('\0').filter(Boolean);
} catch (_) { files = []; }

const patterns = [
  { name: 'private key', regex: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { name: 'Supabase secret key', regex: /\bsb_secret_[A-Za-z0-9_-]+/ },
  { name: 'Supabase service role key assignment', regex: /SUPABASE_(?:SERVICE_ROLE|SECRET)(?:_KEY)?\s*=\s*(?!$|your_|seu_|<|replace|placeholder)\S+/i },
  { name: 'service role JWT/key assignment', regex: /service_role(?:_key)?\s*[:=]\s*["']?[A-Za-z0-9_-]{20,}/i },
  { name: 'OpenAI-style secret', regex: /\bsk-[A-Za-z0-9_-]{20,}/ },
  { name: 'GitHub token', regex: /\bgh[pousr]_[A-Za-z0-9_]{30,}/ },
  { name: 'AWS access key', regex: /\bAKIA[0-9A-Z]{16}\b/ }
];

let failures = 0;
for (const relative of files) {
  const fullPath = path.join(root, relative);
  let stat;
  try { stat = fs.statSync(fullPath); } catch (_) { continue; }
  if (!stat.isFile() || stat.size > 2_000_000) continue;
  if (/\.(webp|jpe?g|png|gif|ico|woff2?|ttf|otf|pdf|zip|dump)$/i.test(relative)) continue;
  let content;
  try { content = fs.readFileSync(fullPath, 'utf8'); } catch (_) { continue; }
  if (content.includes('\0')) continue;
  for (const pattern of patterns) {
    if (pattern.regex.test(content)) {
      console.error(`${relative}: ${pattern.name}`);
      failures++;
    }
  }
}

if (failures) {
  console.error(`\n${failures} possível(is) secret(s) encontrado(s). Remova e revogue qualquer credencial exposta.`);
  process.exitCode = 1;
} else console.log('Nenhum secret conhecido encontrado.');
