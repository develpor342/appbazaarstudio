const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const broken = [];

function existsTarget(fromFile, href) {
  if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return true;
  }
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const base = path.dirname(fromFile);
  const target = path.normalize(path.join(base, clean));
  if (fs.existsSync(target)) {
    const st = fs.statSync(target);
    if (st.isDirectory()) return fs.existsSync(path.join(target, 'index.html'));
    return true;
  }
  if (fs.existsSync(target + '.html')) return true;
  if (fs.existsSync(path.join(target, 'index.html'))) return true;
  return false;
}

function scan(file) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    if (!existsTarget(file, m[1])) broken.push(`${path.relative(root, file)} -> ${m[1]}`);
  }
  for (const m of html.matchAll(/src="([^"]+)"/g)) {
    const src = m[1];
    if (src.startsWith('http') || src.startsWith('data:')) continue;
    if (!existsTarget(file, src)) broken.push(`${path.relative(root, file)} src-> ${src}`);
  }
}

scan(path.join(root, 'blog', 'index.html'));
for (const d of fs.readdirSync(path.join(root, 'blog'))) {
  const f = path.join(root, 'blog', d, 'index.html');
  if (fs.existsSync(f)) scan(f);
}
scan(path.join(root, 'index.html'));

console.log('broken_count', broken.length);
broken.forEach((b) => console.log(b));
