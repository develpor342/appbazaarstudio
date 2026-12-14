const fs = require('fs');
const path = require('path');

/** Final depth push toward ~1,200+ where topics support it — practical, non-filler. */
const more = {
  'custom-vs-ready-made-software': `
<h2 id="decision-workshop">A one-hour decision workshop you can run internally</h2>
<p>Gather the owner, the daily operator, and whoever pays for IT. Spend fifteen minutes listing must-have workflows on a whiteboard. Spend fifteen minutes scoring two ready-made options and a rough custom estimate against those workflows. Spend fifteen minutes on year-one cost and exit/export. Spend the last fifteen minutes choosing: buy, build, or trial for two more weeks. Write the decision and the review date.</p>
<p>If the room cannot agree on must-haves, you are not ready to buy or build. Software selection fails when stakeholders argue about tools instead of agreeing on work.</p>
<h2 id="when-custom-wins">When custom software is the rational choice</h2>
<p>Custom wins when your process is the product differentiator, when packaged tools force expensive workarounds every day, or when integrations and offline constraints are unusual. It also wins when you need ownership of the codebase for regulatory or continuity reasons and you can fund competent delivery.</p>
<p>Custom loses when you are recreating standard invoicing, CRM, or inventory without a unique twist. In those cases, ready-made plus light configuration usually compounds value faster.</p>
`,
  'publish-android-app-google-play': `
<h2 id="versioning-discipline">Versioning discipline that keeps Console and users aligned</h2>
<p>Increment versionCode for every upload that could reach users. Keep versionName human-readable and consistent with your release notes. Never reuse a versionCode. If a build fails review, fix and upload a new code—do not assume you can quietly replace binaries outside Play’s rules.</p>
<p>Maintain an internal changelog mapped to versionCodes so support can answer “which build has the fix?” without guessing. Align Git tags with Play versions when practical.</p>
<h2 id="data-safety-care">Data safety answers need engineering input</h2>
<p>Data safety forms are not marketing copy. Engineers should confirm what is collected, whether data is encrypted in transit, and whether users can request deletion. If you add an analytics SDK later, update declarations in the same release cycle. Mismatches between the binary and the form create policy risk.</p>
<p>Re-read declarations whenever permissions change. A newly added contact or location permission without a matching disclosure is a preventable problem.</p>
`,
  'android-app-development-process': `
<h2 id="mvp-scope">Defining an MVP that still feels complete</h2>
<p>An MVP should complete one valuable job end-to-end without apology screens for the core path. Cut secondary themes, social features, and edge-case admin tools first. Keep empty states helpful. Users forgive missing extras; they do not forgive a broken primary flow.</p>
<p>Write acceptance criteria as observable outcomes: “owner can create an item and see it on a second device after sync,” not “sync module implemented.” That language keeps design, engineering, and QA aligned through launch.</p>
`,
  'digital-tools-small-business': `
<h2 id="training">Training that sticks in a busy shop</h2>
<p>Do not train with fake data only. Use a quiet hour with real products and a supervised first sale or purchase in the live system. Provide a one-page cheat sheet: open app, find customer, take payment, check stock. Record a two-minute phone video of the happy path for new hires.</p>
<p>Follow up after three days: ask what felt slow. Fix labels or defaults before buying another tool. Adoption is a training and design problem as much as a software problem.</p>
`,
  'test-android-apps-different-devices': `
<h2 id="upgrade-path">Upgrade and migration testing</h2>
<p>Install the previous store build, create data, then upgrade to the candidate build. Confirm migrations, preferences, and login sessions survive. Fresh install alone misses the path most existing users take. If you change database schemas, test upgrade from two prior versions when feasible.</p>
<p>Uninstall/reinstall should be tested separately for apps with local-only data so you understand what users lose—and disclose that clearly in-product when relevant.</p>
`,
  'business-management-app-features': `
<h2 id="asan-note">Using Asan Karobar as a concrete reference</h2>
<p>App Bazaar Studio’s Asan Karobar is an example of a business management product aimed at day-to-day shop operations. When this article mentions sales, inventory, or reporting, treat Asan Karobar as one real-world reference point—not as a claim that every listed feature appears in every edition or platform build. Always verify current capabilities on the product page and in the app you actually install.</p>
<p>The broader lesson remains: prioritize features that keep daily records accurate and recoverable. Fancy modules that staff avoid will not manage the business.</p>
`,
  'flutter-vs-native-android': `
<h2 id="decision-card">A compact decision card</h2>
<p><strong>Lean native Android</strong> when you ship Android-only, need deep platform APIs, and your team’s strength is Kotlin/Jetpack. <strong>Lean Flutter</strong> when shared UI across platforms is a near-term requirement and you can staff Flutter sustainably. <strong>Revisit</strong> if a prototype reveals plugin gaps, performance cliffs on low-end devices, or hiring bottlenecks.</p>
<p>Write the choice down with the date and the assumptions. Technology debates restart when assumptions are forgotten.</p>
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
