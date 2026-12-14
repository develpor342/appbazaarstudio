const fs = require('fs');
const path = require('path');

/** Substantive depth expansions — unique ids so script is idempotent. */
const more = {
  'android-app-development-process': `
<h2 id="handoff">Handoff between design, engineering, and store ops</h2>
<p>Treat launch as a cross-role checklist, not a date on a calendar. Designers should freeze critical screens before release candidates so engineers are not chasing last-minute layout churn. Engineers should publish a short release note describing what changed for testers. Whoever owns the Play Console should receive the AAB, signing status, version code, and Data safety answers in one package—not as scattered chat messages.</p>
<p>Document known limitations honestly in an internal “ship notes” file: unsupported devices, offline gaps, and admin-only features. Support staff and founders will thank you when the first store review or user question arrives. If a feature is unfinished, keep it behind a flag rather than shipping half-wired UI that confuses reviewers and customers.</p>
<h2 id="post-launch">The first 30 days after launch</h2>
<p>Watch crash-free sessions, ANRs, and the top user journeys you care about commercially (signup, create invoice, sync, etc.). Triage crashes by volume and severity, not by how interesting the stack trace looks. Plan a small patch release early rather than waiting for a large feature drop—Play users notice responsiveness more than roadmap slides.</p>
<p>Collect qualitative feedback from a handful of real users without turning every opinion into a commitment. Ask what they tried to do, where they got stuck, and what they still do on paper. That feedback loop is part of the development process, not an optional afterthought.</p>
`,
  'business-management-app-features': `
<h2 id="adoption">Features that get adopted vs features that get ignored</h2>
<p>A business management app earns trust when the daily path is short: open app, find customer or item, complete sale or purchase, see the balance. Features that require weekly rituals—perfect categorization, elaborate dashboards, or rigid approval chains—fail unless someone owns the process. Prefer configurable defaults over mandatory complexity.</p>
<p>When evaluating or building features, ask: who enters the data, how often, and what happens if they skip a day? If the answer is “nobody will notice,” the feature is decoration. If the answer is “we will lose stock accuracy,” it is core. Prioritize core first, then reporting that helps owners act, then convenience automation.</p>
<h2 id="audit">Audit trails without bureaucracy</h2>
<p>Small teams still need to know who changed a price, deleted a bill, or edited stock. Lightweight audit logs (user, timestamp, action, before/after summary) prevent endless “who changed this?” debates. Keep the UI simple: show history on the record, not a separate forensic tool that only IT can open.</p>
<p>Permissions and audit work together. If everyone shares one login, audit trails become fiction. Give each staff member a distinct account even in a three-person shop—it is a feature of trust, not enterprise theater.</p>
`,
  'custom-vs-ready-made-software': `
<h2 id="hybrid">The hybrid path many businesses actually take</h2>
<p>In practice, many teams start with ready-made software for standard workflows, then request modest customization—labels, reports, integrations, or local language—without rebuilding the core. That hybrid path often beats a full custom project and also beats forcing a rigid package to do something it was never designed for.</p>
<p>Ask vendors clearly: what can be configured without code, what requires paid customization, and what is permanently out of scope? Get answers in writing. “We can customize everything” without a scope boundary usually means schedule and budget risk.</p>
<h2 id="exit">Exit strategy before you buy or build</h2>
<p>Whether you buy or build, plan how you leave. Can you export customers, products, invoices, and balances to open formats? How long does export take for a year of data? Who helps if the vendor relationship ends? For custom software, insist on documented deployment steps and credentials ownership from day one.</p>
<p>Exit planning sounds pessimistic; it is actually how you protect continuity. Software choices should serve the business longer than a single contract cycle.</p>
`,
  'publish-android-app-google-play': `
<h2 id="preflight">Preflight checklist the day before you click publish</h2>
<p>Confirm the production track build is the intended AAB (version name and version code). Re-read the store listing for typos and outdated screenshots. Verify the privacy policy URL loads on mobile data, not only on office Wi-Fi. Check that content ratings, target audience, and Data safety answers still match the binary. If you use a closed testing track, make sure feedback from testers was addressed or consciously deferred.</p>
<p>Have a rollback mindset: know how you will push a hotfix build and how you will communicate a critical issue. Publishing is not the end of release work; it is the start of public maintenance.</p>
<h2 id="policies">Policies change—build a review habit</h2>
<p>Google Play requirements evolve. Treat Play Console declarations and policy pages as living documents: schedule a quarterly review for Data safety, permissions justification, and restricted functionality. Do not invent fee amounts or review timelines from memory—check current official documentation when you need exact figures or SLAs.</p>
<p>When a policy warning appears in Console, fix the cause before it becomes a removal. Keep a short internal log of policy-related changes so future releases do not reintroduce the same mistake.</p>
`,
  'test-android-apps-different-devices': `
<h2 id="matrix">Building a practical device matrix on a budget</h2>
<p>You do not need dozens of phones. Start with three physical tiers: a recent mid-range device (your likely customer), an older low-RAM device (stress case), and one tablet or large-screen phone if your layouts stretch. Add one emulator image for a current API level and one for the oldest API you officially support. Rotate devices every few months so your matrix does not freeze on last year’s OEMs.</p>
<p>Record each device’s Android version, screen density, and quirks (aggressive battery savers, gesture navigation). When a bug appears, note the device in the ticket—fragmentation bugs without device context waste everyone’s time.</p>
<h2 id="release-gate">Release gates that prevent “works on my phone”</h2>
<p>Define a minimum gate before every Play upload: clean install, upgrade from previous version, login/core create-read-update path, permission denial path, airplane-mode open, and a 10-minute soak without crash. If any gate fails, do not publish. Expand gates for releases that touch networking, storage, or UI shells.</p>
<p>Make the gate visible to the team—a checklist in the PR or release notes—so shipping pressure cannot silently skip quality. Testing on different devices only helps if failing results can stop a release.</p>
`,
  'digital-tools-small-business': `
<h2 id="roles">Assign digital ownership like you assign shop keys</h2>
<p>Tools fail when “everyone” owns them. Name one person responsible for backups, one for user accounts, and one for deciding which new apps are allowed. In a tiny business those roles may be the same person—but they must be explicit. Otherwise passwords live in personal phones and critical exports never happen.</p>
<p>Review access when staff leave. Disable accounts the same day. Digital tools concentrate trust; treat them with the same seriousness as the cash drawer.</p>
<h2 id="measure">Measure usefulness, not just installation</h2>
<p>After adopting a tool, pick two metrics you already care about: time to close the day, stock mismatch frequency, unpaid invoice aging, or how often you search WhatsApp for an old bill. Check those metrics at 30 and 90 days. If nothing improved and the tool added work, simplify or replace it.</p>
<p>Avoid stacking overlapping apps that all claim to “manage the business.” One coherent system for core records beats five partial systems that disagree. Digital benefit comes from clarity, not from the number of logos on your home screen.</p>
`,
  'flutter-vs-native-android': `
<h2 id="team-skills">Team skills and hiring reality</h2>
<p>Technology choice is also a hiring and training choice. If your team already ships solid Kotlin and Jetpack code, forcing Flutter for a single Android product can slow you down. If you need shared UI across Android and another platform and can invest in Flutter expertise, the shared codebase may pay off. Count onboarding time honestly: libraries, architecture patterns, and debugging habits differ.</p>
<p>For freelancers and small studios, also consider long-term maintainability for the client. Document why you chose the stack so a future maintainer is not guessing. Neither Flutter nor native is “easier” in the abstract—each is easier for the team that practices it weekly.</p>
`,
  'choose-right-software-small-business': `
<h2 id="trial-protocol">A two-day trial protocol that reveals the truth</h2>
<p>Day one: enter real products or services, create two customers, post a normal sale, and reverse a mistake. Day two: run the report you would show an owner, export or backup data, and try the same flows on a second device or user account if multi-user matters. Keep a notepad of friction points timed in minutes, not vague impressions.</p>
<p>Invite the person who will use the software daily—not only the owner who pays for it. Adoption failures often come from workflow mismatch that a demo never shows. If the daily user resists after a fair trial, listen before you buy annual seats.</p>
`,
};

function wordCount(html) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.split(/\s+/).length : 0;
}

const marker = 'id="handoff"'; // first expansion in set — also check per-slug

for (const slug of Object.keys(more)) {
  const file = path.join(__dirname, '..', 'blog', slug, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  const guardIds = [
    'handoff', 'adoption', 'hybrid', 'preflight', 'matrix', 'roles', 'team-skills', 'trial-protocol',
  ];
  if (guardIds.some((id) => html.includes(`id="${id}"`))) {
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
