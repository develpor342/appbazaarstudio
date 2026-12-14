const fs = require('fs');
const path = require('path');

const more = {
  'choose-right-software-small-business': `
<h2 id="scorecard">Example scorecard you can copy</h2>
<p>Create a spreadsheet with rows for must-have workflows and columns for each shortlisted product. Score 0–2 for each cell: 0 means missing, 1 means awkward, 2 means comfortable. Add separate rows for backup clarity, multi-user safety, offline behavior, and total year-one cost. Multiply must-have rows by two so nice-to-haves cannot dominate the total.</p>
<p>After scoring, write a one-paragraph recommendation as if you were advising a colleague. If you cannot explain the choice simply, the evaluation is not finished. Revisit the top two products with a second trial day focused only on the weakest scores.</p>
`,
  'android-app-development-process': `
<h2 id="privacy-eng">Engineering habits that protect privacy</h2>
<p>Keep a data map: what is collected, why, where stored, and when deleted. Review third-party SDKs the same way you review your own code. Disable debug logging in release builds. Prefer platform secure storage for tokens. When requirements change, update the privacy policy and Play Data safety answers in the same pull request mindset—treat declarations as part of the product, not paperwork after the fact.</p>
<p>If you offer account creation, plan account deletion and data export paths early. Retrofitting these under store pressure is more expensive than designing them with the first auth screen.</p>
`,
  'flutter-vs-native-android': `
<h2 id="desktop">When desktop is on the roadmap</h2>
<p>If Windows or another desktop target is likely, Flutter’s multi-platform reach can reduce duplicated UI work—especially for business tools that need a phone at the counter and a desktop in the back office. That advantage only holds if you budget desktop-specific UX: keyboard navigation, denser tables, and window resizing. A mobile layout stretched to desktop is not a desktop product.</p>
<p>Native Android remains excellent when desktop is out of scope. Do not choose Flutter solely because desktop “might” happen someday; choose it when the roadmap makes shared UI economically real.</p>
`,
  'publish-android-app-google-play': `
<h2 id="integrity">Integrity of store listing claims</h2>
<p>Every claim in your listing should be demonstrable in the uploaded build. If a feature is coming soon, say so—or omit it. Inflated claims create user distrust and policy risk. Match screenshots to the current UI theme and language. If you support multiple languages, make sure the listing language and in-app language story are coherent.</p>
<p>Keep a folder of listing source files (text, screenshots, icon SVG/PNG) in version control or a shared drive so updates are repeatable. Launch day is a bad time to hunt for the original icon file.</p>
`,
  'business-management-app-features': `
<figure class="blog-inline-shot">
  <img src="../../assets/products/asan-karobar-desktop.webp" width="800" height="450" alt="Asan Karobar Windows desktop dashboard showing business summary widgets" loading="lazy" decoding="async" />
  <figcaption class="blog-caption">Genuine Asan Karobar desktop screenshot from App Bazaar Studio’s product assets—illustrates a business dashboard layout, not a guarantee of identical widgets in every release.</figcaption>
</figure>
<h2 id="desktop-mobile">Why mobile plus desktop still matters</h2>
<p>Phone-first billing captures the counter moment; desktop review helps owners inspect longer histories and wider tables. Features should feel like one product family. Labels, item codes, and customer identities must match exactly across surfaces or staff will invent parallel records.</p>
`,
  'custom-vs-ready-made-software': `
<h2 id="timeline">Timeline realism</h2>
<p>Ready-made tools can often be piloted in days. Custom tools need discovery workshops, prototypes, and iterative releases—frequently weeks to months depending on scope. If you need relief next week for a standard process, packaged software is usually the rational first move. If you are encoding a differentiating process that competitors cannot buy off the shelf, custom time may be justified.</p>
<p>Beware false urgency. Launching the wrong system quickly can cost more than waiting two weeks to trial the right packaged option.</p>
`,
  'test-android-apps-different-devices': `
<h2 id="automation">Where automation helps—and where it does not</h2>
<p>UI automation is excellent for stable smoke paths: login, open core screen, create a record, log out. It is weak at judging visual polish and OEM-specific battery behavior. Use automation to guard regressions; use humans for judgment. Keep selectors resilient and avoid brittle tests tied to exact pixel layouts.</p>
<p>When a test fails only on CI emulators, reproduce on a physical device before rewriting production code. Emulator-only failures sometimes indicate test environment drift rather than user-facing bugs.</p>
`,
  'digital-tools-small-business': `
<figure class="blog-inline-shot">
  <img src="../../assets/products/asan-karobar-desktop.webp" width="800" height="450" alt="Asan Karobar desktop application screenshot used as an example of focused business software" loading="lazy" decoding="async" />
  <figcaption class="blog-caption">Example of focused business software from App Bazaar Studio (Asan Karobar desktop). Use product pages for current feature details.</figcaption>
</figure>
<h2 id="roadmap">A 90-day digital adoption roadmap</h2>
<p><strong>Days 1–30:</strong> digitize one workflow end-to-end and train the team. <strong>Days 31–60:</strong> add inventory or receivables visibility if the first workflow is stable. <strong>Days 61–90:</strong> tighten permissions, automate one report, and retire one redundant spreadsheet. Review costs and backup success at day 90 before expanding further.</p>
`,
};

function wordCount(html) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.split(/\s+/).length : 0;
}

for (const slug of Object.keys(more)) {
  const file = path.join(__dirname, '..', 'blog', slug, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('id="scorecard"') || html.includes('id="privacy-eng"') || html.includes('id="desktop"') || html.includes('id="integrity"') || html.includes('blog-inline-shot') || html.includes('id="timeline"') || html.includes('id="automation"') || html.includes('id="roadmap"')) {
    console.log('skip', slug);
    continue;
  }
  html = html.replace('<aside class="blog-callout">', `${more[slug]}\n          <aside class="blog-callout">`);
  fs.writeFileSync(file, html);
  const prose = html.match(/<div class="blog-prose">([\s\S]*?)<section class="blog-related"/);
  console.log(slug, prose ? wordCount(prose[1]) : 'n/a');
}
