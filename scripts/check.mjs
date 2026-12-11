#!/usr/bin/env node
// Safety check before any push: no secrets and no client data in files that go to GitHub.
// Local only, no network. Run: npm run check
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const files = execSync('git ls-files -co --exclude-standard', { encoding: 'utf8' })
  .split('\n').filter(f => f && !/\.(png|jpg|jpeg|webp|ico|woff2?|ttf|otf|zip|pdf)$/i.test(f) && existsSync(f));

const secretRules = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Anthropic key', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}/],
  ['Cloudflare token-like value', /\b(CF_API_TOKEN|CLOUDFLARE_API_TOKEN)\s*[=:]\s*['"]?[A-Za-z0-9_-]{30,}/],
  ['Access client secret', /CF_ACCESS_CLIENT_SECRET\s*[=:]\s*['"]?[A-Za-z0-9]{30,}/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['AWS key', /\bAKIA[0-9A-Z]{16}\b/],
  ['password in text', /\bpassword\s*[=:]\s*['"][^'"\s]{6,}['"]/i],
];
const phone = /(?<![\d#])(?:\+?1[-. ]?)?\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?!\d)/;
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const okEmail = /@(memsmadeco\.com|x\.com|example\.(com|org)|local)$|^memsmadeco@gmail\.com$|^noreply@anthropic\.com$/i;

// Client names, phones and emails from the local, git-ignored seed export (if present).
const clientValues = new Set();
if (existsSync('seed/seed.sql')) {
  const s = readFileSync('seed/seed.sql', 'utf8');
  for (const m of s.matchAll(/\('clients','[^']*','(\{.*?\})','import'\)/g)) {
    try {
      const d = JSON.parse(m[1].replace(/''/g, "'"));
      for (const k of ['name', 'phone', 'email']) {
        const v = String(d[k] || '').trim();
        if (!v) continue;
        if (k === 'name') v.split(/[\s—\-&,/()]+/).filter(w => w.length > 3 && /^[A-Z]/.test(w)).forEach(w => clientValues.add(w));
        else clientValues.add(v);
      }
    } catch (_) {}
  }
}
// Words that are also ordinary words or places, not client data.
const ignore = new Set(['Wedding','Birthday','Party','Conference','Shower','Baby','Event','Fall','Fest','Corporate','Graduation',
  'Iftar','Booth','Mems','Made','With','Family','Heirloom','Marquee','Keepsake','Studio','Ramadan','Anniversary','Community',
  'Social','Night','Gala','School','Center','Mosque','Masjid','Engagement','Bridal','Dinner','Holiday','Club','Church','Book',
  'Business','Opening','Grand','Dallas','Plano','Frisco','Irving','Richardson','Allen','Garland','Arlington','Texas','Rim','Nafisa','Khadeeja']);

const problems = [];
for (const f of files) {
  if (f.startsWith('seed/') || f === 'scripts/check.mjs' || /OFL-.*\.txt$/.test(f)) continue;
  const text = readFileSync(f, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const [name, re] of secretRules) if (re.test(line)) problems.push(`${f}:${i + 1}  possible ${name}`);
    if (phone.test(line) && !/\d{4}-\d{2}-\d{2}/.test(line)) problems.push(`${f}:${i + 1}  phone number`);
    for (const e of line.match(email) || []) if (!okEmail.test(e)) problems.push(`${f}:${i + 1}  email ${e}`);
    for (const v of clientValues) {
      if (ignore.has(v)) continue;
      const re = new RegExp(`(?<![\\w])${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w])`);
      if (re.test(line)) problems.push(`${f}:${i + 1}  client data "${v}"`);
    }
  });
}
if (problems.length) {
  console.error(`Found ${problems.length} thing(s) that must not go to GitHub:\n` + problems.map(p => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`Safety check passed: ${files.length} files, no secrets or client data${clientValues.size ? ` (checked ${clientValues.size} client values)` : ''}.`);
