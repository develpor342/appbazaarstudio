const fs = require('fs');
const path = require('path');
function wc(h) {
  return h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
}
const blog = path.join(__dirname, '..', 'blog');
for (const d of fs.readdirSync(blog)) {
  const f = path.join(blog, d, 'index.html');
  if (!fs.existsSync(f)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const m = html.match(/<div class="blog-prose">([\s\S]*?)<section class="blog-related"/);
  console.log(d, m ? wc(m[1]) : 'n/a');
}
