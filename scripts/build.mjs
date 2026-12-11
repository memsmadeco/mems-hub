// Builds public/index.html from src/index.html (the same page that runs inside Claude),
// adding the phone-app tags and the adapter that points it at this site's own database.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
let html = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const head = `
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#431214">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="icon" href="/icons/icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Mems Hub">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script src="/hub-shim.js"></script>
<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'))</script>
`;
if (!html.includes('</head>')) throw new Error('no </head>');
html = html.replace('</head>', head + '</head>');
writeFileSync(new URL('../public/index.html', import.meta.url), html);

// Security headers. The page's own inline scripts are allowed by their exact fingerprint (hash),
// so any script an attacker manages to inject will not run.
const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
const csp = [
  "default-src 'self'",
  `script-src 'self' ${hashes.join(' ')}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');
const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: same-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
/sw.js
  Cache-Control: no-cache
/api/*
  Cache-Control: no-store
`;
writeFileSync(new URL('../public/_headers', import.meta.url), headers);
console.log(`built public/index.html and public/_headers (${hashes.length} inline scripts pinned)`);
