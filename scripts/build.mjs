// Builds public/index.html from src/index.html (the same page that runs inside Claude),
// adding the phone-app tags and the adapter that points it at this site's own database.
import { readFileSync, writeFileSync } from 'node:fs';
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
console.log('built public/index.html');
