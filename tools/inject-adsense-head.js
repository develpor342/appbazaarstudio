/**
 * Inject Google AdSense verification script once into each public page <head>.
 * Skips admin, backups, sync mirrors, and Google verification stub.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CLIENT = 'ca-pub-6028790632438494';
const MARKER = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=';
const SNIPPET = `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}"
     crossorigin="anonymous"></script>\n`;

const SKIP_DIRS = new Set([
  'admin',
  '_live_sync',
  '_pre_adsense_backup',
  'node_modules',
  'tools',
  '.git',
  'assets',
  'data',
  'docs',
  'downloads',
]);

const SKIP_FILES = new Set([
  'google60a49a0dbc70e312.html',
  'asanakarobar.html', // redirect stub
]);

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (name.endsWith('.html') && !SKIP_FILES.has(name)) out.push(full);
  }
}

const files = [];
walk(ROOT, files);

let added = 0;
let skipped = 0;
let missingHead = 0;

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  const count = (html.match(new RegExp(MARKER.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  if (count > 0) {
    skipped += 1;
    if (count > 1) console.warn('DUPLICATE', path.relative(ROOT, file), count);
    continue;
  }
  if (!/<\/head>/i.test(html)) {
    missingHead += 1;
    console.warn('NO_HEAD', path.relative(ROOT, file));
    continue;
  }
  html = html.replace(/<\/head>/i, `${SNIPPET}</head>`);
  fs.writeFileSync(file, html);
  added += 1;
  console.log('added', path.relative(ROOT, file));
}

console.log(JSON.stringify({ added, skipped, missingHead, total: files.length, client: CLIENT }, null, 2));
