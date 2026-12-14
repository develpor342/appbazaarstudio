const fs = require('fs');
const path = require('path');

/** Extra depth for articles still under ~1,200 words — unique section ids. */
const more = {
  'android-app-development-process': `
<h2 id="architecture-notes">Architecture decisions that age well</h2>
<p>Separate UI state from durable business data early. Whether you use a local database, a sync queue, or a simple REST API, decide how offline edits resolve when connectivity returns. Ambiguity here becomes data-loss bugs after launch. Prefer clear module boundaries: networking, persistence, domain rules, and presentation. That structure makes testing and hiring easier than a single “god activity.”</p>
<p>Write down non-goals for v1. Explicitly deferring multi-currency, multi-warehouse, or social login prevents scope creep from quietly eating the schedule. Revisit deferred items after real users confirm what matters.</p>
<h2 id="qa-culture">Quality as a habit, not a phase</h2>
<p>Schedule exploratory testing on physical devices before each release candidate. Automate only stable smoke paths. Keep a short “known issues” list with severity so founders and support share the same picture. Crash-free sessions and ANR rates after launch are part of the process metrics—not someone else’s problem.</p>
<p>When a production incident occurs, patch quickly, then add a regression check. The development process is mature when the same class of bug cannot ship twice unnoticed.</p>
`,
  'custom-vs-ready-made-software': `
<h2 id="tco">Total cost of ownership beyond the license quote</h2>
<p>Add training time, data migration, downtime during cutover, ongoing subscription or hosting, and the cost of workarounds staff invent when the tool does not fit. Ready-made software looks cheaper until those line items appear; custom software looks expensive until you count years of fighting a mismatched package.</p>
<p>Ask for a year-one and year-three estimate in the same currency and the same assumptions. If a vendor cannot discuss year-three costs, treat the quote as incomplete.</p>
<h2 id="risk">Risk profiles compared</h2>
<p>Ready-made risk concentrates in vendor roadmap and pricing changes. Custom risk concentrates in delivery quality, bus factor, and incomplete documentation. Neither risk is zero. Mitigate ready-made risk with export rights and contract clarity; mitigate custom risk with milestones, acceptance tests, and credential ownership.</p>
<p>Choose the risk profile your business can manage, not the option that sounds more modern in a pitch meeting.</p>
`,
  'publish-android-app-google-play': `
<h2 id="listing-assets">Store listing assets that reduce rejection friction</h2>
<p>Use screenshots that show real primary flows, not only marketing gradients. Include short captions where the Console allows them. Keep the feature graphic optional but on-brand if you use one. Ensure the app icon is distinctive at small sizes. Align the short description with what the binary actually does on first launch.</p>
<p>If your app requires login, provide demo credentials in the Console where appropriate so reviewers can exercise core features. Incomplete review access is a common, avoidable delay—verify current Console fields rather than assuming older tutorials still apply.</p>
<h2 id="after-publish">After you publish: monitoring and honest updates</h2>
<p>Watch Play vitals, reviews, and crash clusters in the first week. Reply to actionable reviews without arguing. When you ship updates, use clear version notes users can understand. Prefer smaller, frequent quality releases over rare megapatches that mix fixes with risky refactors.</p>
<p>Keep signing keys and Play App Signing recovery materials secure and documented for the studio—not only on one laptop. Publishing success includes the ability to ship the next build months later.</p>
`,
  'business-management-app-features': `
<h2 id="reporting-action">Reports that drive action</h2>
<p>Useful reports answer decisions: what to reorder, who owes money, which items move, and which days underperform. Vanity charts that nobody opens weekly do not belong in v1. Default to a short list: daily sales summary, stock below reorder level, receivables aging, and top items—then expand when the team asks for a specific cut.</p>
<p>Export matters. Owners often need CSV or PDF for accountants. If export is missing, the app becomes a silo. Design print/share paths for invoices early; they are part of “billing,” not a later nice-to-have.</p>
`,
  'test-android-apps-different-devices': `
<h2 id="network-lab">Network and locale conditions worth rehearsing</h2>
<p>Test on slow 3G-like throttling, flaky Wi-Fi, and captive portals when your app assumes always-on APIs. Switch locale and font scale to catch truncated labels and RTL issues if you serve multilingual markets. Change system dark mode and verify contrast on list rows and forms.</p>
<p>Permission revocation after grant is a real user path—open the app after denying storage or notifications and confirm you degrade gracefully instead of crashing or looping dialogs.</p>
`,
  'digital-tools-small-business': `
<h2 id="data-hygiene">Data hygiene keeps digital tools valuable</h2>
<p>Duplicate customers, vague item names, and missing units destroy report quality. Agree naming conventions on day one. Periodically merge duplicates. Archive inactive items instead of deleting history if your system allows. Digital tools amplify both good and bad record-keeping—discipline is a feature of the business, not only of the software.</p>
<p>Schedule a monthly 30-minute hygiene pass: backups verified, inactive users disabled, and one report reviewed for nonsense numbers. Small rituals prevent large cleanups.</p>
`,
  'flutter-vs-native-android': `
<h2 id="interop">Interop, plugins, and platform channels</h2>
<p>Flutter apps often rely on plugins for camera, billing, or background work. Evaluate plugin maintenance and platform-channel complexity before promising a feature. Native Android can call platform APIs directly, which is simpler for deep system integration—but you maintain more platform-specific code if you later need iOS or desktop.</p>
<p>Prototype the riskiest integration early in either stack. Architecture diagrams rarely reveal plugin gaps; a two-day spike does.</p>
`,
  'choose-right-software-small-business': `
<h2 id="vendor-questions">Questions to ask every vendor before you pay</h2>
<p>Where is data stored, and can you export it without calling support? What happens if you cancel—retention and deletion timelines? How are backups tested? Who can reset admin access if a phone is lost? What is included in support versus billable customization? Write answers down; memory favors the salesperson.</p>
<p>If answers are vague on security or export, treat that as a product risk equal to a missing feature.</p>
`,
};

function wordCount(html) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.split(/\s+/).length : 0;
}

for (const slug of Object.keys(more)) {
  const file = path.join(__dirname, '..', 'blog', slug, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  const firstId = more[slug].match(/id="([^"]+)"/)[1];
  if (html.includes(`id="${firstId}"`)) {
    console.log('skip', slug);
    continue;
  }
  if (!html.includes('<aside class="blog-callout">')) {
    console.log('no-callout', slug);
    continue;
  }
  html = html.replace('<aside class="blog-callout">', `${more[slug]}\n          <aside class="blog-callout">`);
  fs.writeFileSync(file, html);
  const prose = html.match(/<div class="blog-prose">([\s\S]*?)<section class="blog-related"/);
  console.log(slug, prose ? wordCount(prose[1]) : 'n/a');
}
