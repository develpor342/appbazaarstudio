const fs = require('fs');
const path = require('path');

const extras = {
  'choose-right-software-small-business': `
<h2 id="trial">How to run a useful software trial</h2>
<p>A trial without a script wastes time. Prepare three real tasks, a sample customer list, and ten products or services. Ask two people to complete the tasks while you watch silently for the first pass. Note where they hesitate, invent workarounds, or ask for help. Those moments predict training cost better than any feature matrix.</p>
<p>Also test the exit: export data on day one of the trial, not day thirty. If export is painful early, it will be painful later when you are more locked in. Confirm that printed invoices, PDFs, or share flows match what your customers expect to receive.</p>
<p>Finally, check support quality with a real question. Response tone and clarity matter when the counter is busy and something breaks mid-day.</p>
<h2 id="stakeholders">Involve the people who will live in the tool</h2>
<p>Owners often buy software; staff operate it. Include at least one daily user in shortlisting. Their veto on unusable UI is a gift, not resistance. When staff feel heard, adoption rises and shadow spreadsheets shrink.</p>
<p>Document a simple responsibility map for the tool: who configures items, who can edit prices, who reviews reports, and who owns backups. Ambiguity here creates silent data corruption over time.</p>
<h2 id="migrate">Migration without drama</h2>
<p>Move data in layers—customers, then items, then opening balances—validating totals after each layer. Keep the old system read-only for a short overlap. Announce a cutover date so staff are not entering the same sale twice indefinitely.</p>
`,
  'android-app-development-process': `
<h2 id="milestones">Suggested delivery milestones</h2>
<p>A practical milestone set for many Android apps looks like this: clickable prototype of the core loop; alpha with local data; beta with crash reporting and a closed test track; release candidate with store assets and privacy declarations; production with staged rollout. Each milestone should include a demo to stakeholders and a short written decision log.</p>
<p>Protect time for glue work: analytics events that match real questions, empty states, and accessibility passes. These are not optional polish—they are what make a build feel finished to users.</p>
<h2 id="risks">Common delivery risks</h2>
<p>Scope creep disguised as tiny additions, late discovery of account deletion requirements, and untested update migrations are frequent causes of delay. Another risk is designing only for the happy path while permissions, offline mode, and first-launch failures remain undefined. Schedule those paths explicitly in the backlog and demo them, not only the marketing screens.</p>
<h2 id="handoff">Handoff and documentation</h2>
<p>Even a small app needs a living README for build steps, environment keys, and release commands. Record architectural decisions briefly so future maintainers do not reverse them by accident. If contractors are involved, agree where source, design files, and store access live before launch week.</p>
`,
  'flutter-vs-native-android': `
<h2 id="team">Team shape examples</h2>
<p>A three-person product team with strong design skills and a need for Android plus Windows UI may lean Flutter to keep one visual system. A team of Kotlin specialists shipping an Android-only utility with deep OS integration may lean native. A mixed team without Flutter experience should budget learning time honestly—framework novelty is not free velocity.</p>
<p>Also consider hiring markets in your region. The best architecture on paper fails if you cannot staff maintenance. Prefer the stack your organization can support for years, not only the stack that wins social media arguments.</p>
<h2 id="prototype">Prove the hard part first</h2>
<p>Before committing, prototype the riskiest integration: background sync, complex offline conflicts, camera pipelines, or unusual OEM behavior. Two days of evidence beats two months of assumptions. Keep the prototype throwaway unless it clearly deserves to become the foundation.</p>
<h2 id="quality">Quality bars are stack-agnostic</h2>
<p>Crash-free core flows, accessible typography, honest permissions, and recoverable data matter on both Flutter and native. Choosing a stack does not excuse skipping QA on real devices or shipping vague privacy disclosures. Hold both approaches to the same product bar.</p>
`,
  'publish-android-app-google-play': `
<h2 id="preflight">Preflight checklist before you click submit</h2>
<ul>
<li>Release notes drafted for users and an internal changelog for the team</li>
<li>Privacy policy URL loads over HTTPS and matches Data safety answers</li>
<li>Screenshots taken from the same build you upload</li>
<li>Target API level meets Play’s current requirements—verify in official docs each release</li>
<li>Closed test group has installed successfully on at least two physical devices</li>
</ul>
<p>When something fails review, resist the urge to argue from memory. Capture the Console message, map it to the exact policy section Google cites, and fix the product behavior or the declaration—whichever is wrong. Re-read your Data safety form after every SDK addition; dependencies can change your answers without an obvious UI change.</p>
<h2 id="comms">Communication around launch</h2>
<p>Tell support-facing teammates what changed, what might break, and where feedback should go. If you have existing users on sideloaded builds, explain how Play updates will replace them. Clear internal communication prevents conflicting instructions to customers on launch day.</p>
`,
  'business-management-app-features': `
<h2 id="audit">Audit trails and trust</h2>
<p>Small businesses still need accountability. Prefer systems that record who changed a price, deleted a bill, or adjusted stock. Even a simple last-edited trail reduces disputes between partners and staff. If the app allows destructive edits, require confirmation and keep recovery options.</p>
<p>Reporting should reconcile: today’s sales total should equal the sum of invoices in that range. When reports disagree with transaction lists, users stop believing both and return to notebooks.</p>
<h2 id="uxcounter">Counter UX details that matter</h2>
<p>Large tap targets, fast item search, and minimal typing help during peak hours. Default payment methods, recent items, and customer search by phone number often matter more than exotic modules. Design for interruption—customers ask questions mid-bill—and for glare on inexpensive phones outdoors.</p>
<h2 id="growth">Growing without rewriting</h2>
<p>As volume grows, you may need better filters, bulk actions, and stronger permissions—not a completely different philosophy. Choose foundations that keep the ledger trustworthy when the catalog expands from dozens of items to thousands.</p>
`,
  'custom-vs-ready-made-software': `
<h2 id="hybrid">Hybrid approaches</h2>
<p>Many successful teams combine a ready-made core with lightweight custom pieces: a packaged accounting tool plus a small custom order form, or a standard auth provider plus a custom workflow app. Hybrids reduce reinventing commodity features while still encoding unique process advantage.</p>
<p>Be explicit about boundaries. If the packaged tool becomes the system of record, custom apps should not silently maintain a second conflicting ledger. Integration contracts—what is source of truth—prevent expensive cleanup later.</p>
<h2 id="questions">Questions to ask a custom studio</h2>
<ul>
<li>Who owns the source code and design files at the end of the engagement?</li>
<li>How are change requests priced after launch?</li>
<li>What is the plan for Android and OS updates?</li>
<li>How do we export data if we part ways?</li>
</ul>
<p>Good answers are specific. Vague ownership language is a future dispute waiting to happen.</p>
`,
  'test-android-apps-different-devices': `
<h2 id="lab">Building a small device lab on a budget</h2>
<p>You do not need twenty phones. Aim for coverage axes: OS version, screen size, RAM class, and at least one aggressive OEM skin. Buy used mid-range devices, keep them charged, and label them with API level stickers. Reset devices between major test cycles when accounts or storage clutter pollute results.</p>
<p>Remote device farms help for breadth; local devices help for confidence. Use both when budget allows, but never skip a physical install of your release candidate.</p>
<h2 id="release">Release-candidate ritual</h2>
<p>Freeze features, run the smoke suite on the matrix, install the exact artifact you will upload, and only then promote. If a late bugfix lands, re-run smoke on the riskiest device. Rituals feel slow until the first prevented production incident.</p>
<h2 id="users">Invite messy testers</h2>
<p>Internal testers who already know the happy path miss issues. Invite one person who will tap randomly, rotate the device, deny permissions, and install over an old version. Their chaos is valuable QA.</p>
`,
  'digital-tools-small-business': `
<h2 id="culture">Tools and team culture</h2>
<p>Software cannot fix unclear ownership. If nobody is responsible for updating stock, the best inventory screen will drift. Pair every tool with a named owner and a weekly fifteen-minute hygiene habit: review exceptions, confirm backups, and clear duplicate customer records.</p>
<p>Celebrate process wins publicly—faster invoicing, fewer stock surprises—so the team associates the tool with relief rather than surveillance.</p>
<h2 id="metrics">Metrics that matter early</h2>
<p>Track a few operational metrics: time to create an invoice, percentage of sales with complete item lines, backup age, and number of spreadsheet workarounds still in use. If workarounds rise after adoption, the tool is losing. Adjust configuration or training before buying another product.</p>
<h2 id="vendors">Choosing vendors calmly</h2>
<p>Prefer clear pricing, exportable data, and humans who answer support questions. Be skeptical of guarantees about revenue growth. Tools amplify discipline; they do not invent it. Read privacy policies for any cloud service that will hold customer information.</p>
`,
};

function wordCount(html) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.split(/\s+/).length : 0;
}

for (const slug of Object.keys(extras)) {
  const file = path.join(__dirname, '..', 'blog', slug, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('id="trial"') || html.includes('id="milestones"') || html.includes('id="team"') || html.includes('id="preflight"') || html.includes('id="audit"') || html.includes('id="hybrid"') || html.includes('id="lab"') || html.includes('id="culture"')) {
    console.log('skip existing', slug);
    continue;
  }
  html = html.replace('<aside class="blog-callout">', `${extras[slug]}\n          <aside class="blog-callout">`);
  fs.writeFileSync(file, html);
  const prose = html.match(/<div class="blog-prose">([\s\S]*?)<section class="blog-related"/);
  console.log(slug, prose ? wordCount(prose[1]) : 'n/a');
}
