const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MARKER = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6028790632438494';
const SKIP = new Set(['admin', '_live_sync', '_pre_adsense_backup', 'node_modules', 'tools', '.git']);

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
}

const files = [];
walk(ROOT, files);
const anomalies = [];
for (const file of files) {
  const rel = path.relative(ROOT, file);
  if (rel === 'google60a49a0dbc70e312.html' || rel === 'asanakarobar.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  const count = html.split(MARKER).length - 1;
  const inHead = /<head>[\s\S]*?pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-6028790632438494[\s\S]*?<\/head>/i.test(html);
  if (count !== 1 || !inHead) anomalies.push({ rel, count, inHead });
}

const privacy = fs.readFileSync(path.join(ROOT, 'privacy-policy.html'), 'utf8');
console.log(JSON.stringify({
  pagesChecked: files.length,
  anomalies,
  privacyDisclosesAdSenseScript: privacy.includes('adsbygoogle.js'),
  privacyNoLongerSaysNotActive: !privacy.includes('not currently active'),
  publisherId: 'ca-pub-6028790632438494',
}, null, 2));
