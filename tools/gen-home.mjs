// One-off generator for index.html and security/index.html (re-runnable).
import { writeFileSync } from 'node:fs';
import { APPS, SITE, icon, statusPill, esc } from './site.mjs';

const shell = (title, desc, meta, body, extraHead = '') => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta name="kindo-page" content="${meta}">
<!-- chrome:head -->
<!-- /chrome:head -->${extraHead}
</head>
<body>
<!-- chrome:header -->
<!-- /chrome:header -->
${body}
<!-- chrome:footer -->
<!-- /chrome:footer -->
</body>
</html>
`;

const appCards = APPS.map((a) => `
      <article class="card app-card">
        <div class="app-card__body">
          <div class="app-card__top">
            <img class="app-logo" src="assets/logos/${a.id}.png" alt="${a.name} logo" width="48" height="48" loading="lazy">
            ${statusPill(a)}
          </div>
          <div>
            <h3><a href="${a.dir}/" style="color:inherit;text-decoration:none">${a.name}</a></h3>
            <span class="app-card__key">${a.alt ? a.alt + ' · ' : ''}${a.key} project · ${a.agents.length} agents</span>
          </div>
          <p>${esc(a.blurb)}</p>
          <div class="chip-row" aria-label="Agents">${a.agents.map((g) => `<span class="chip">${g}</span>`).join('')}</div>
        </div>
        <nav class="app-card__links" aria-label="${a.name}">
          <a href="${a.dir}/">Setup</a><a href="${a.dir}/guide.html">User Guide</a><a href="${a.dir}/security-policy.html">Security</a>
        </nav>
      </article>`).join('');

// Ecosystem diagram: GOV hub with the six apps around it.
const cx = 280, cy = 205, rx = 200, ry = 150;
const nodes = APPS.map((a, i) => {
  const ang = (-90 + i * 60) * Math.PI / 180;
  return { a, x: Math.round(cx + rx * Math.cos(ang)), y: Math.round(cy + ry * Math.sin(ang)) };
});
const spokes = nodes.map((n, i) => `<line class="spoke" x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}"/>
    <circle class="pulse" r="3.5"><animateMotion dur="${3 + (i % 3)}s" repeatCount="indefinite" path="M${n.x},${n.y} L${cx},${cy}"/></circle>`).join('\n    ');
const nodeEls = nodes.map((n) => `<g class="node"><rect x="${n.x - 66}" y="${n.y - 24}" width="132" height="48" rx="10"/>
      <text x="${n.x}" y="${n.y - 2}" text-anchor="middle">${n.a.short}</text>
      <text class="k" x="${n.x}" y="${n.y + 14}" text-anchor="middle">${n.a.key}</text></g>`).join('\n    ');
const svg = `<svg class="eco-svg" viewBox="0 0 560 410" role="img" aria-labelledby="eco-title eco-desc">
    <title id="eco-title">How Kindo apps connect</title>
    <desc id="eco-desc">The six Kindo apps — Change, Governance, Mentor, HR, Compliance and Legal — each connect to the shared GOV project, where they post and receive events.</desc>
    <ellipse class="ring" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>
    ${spokes}
    <circle class="hub" cx="${cx}" cy="${cy}" r="50"/>
    <text class="hub-text" x="${cx}" y="${cy + 2}" text-anchor="middle">GOV</text>
    <text class="hub-sub" x="${cx}" y="${cy + 18}" text-anchor="middle">shared project</text>
    ${nodeEls}
  </svg>`;

const examples = [
  ['employee_departure', 'HR', 'Change, Compliance, Governance, Legal, Mentor'],
  ['change_rejected', 'Change', 'Compliance, Governance, Legal'],
  ['litigation_hold_issued', 'Legal', 'Change'],
  ['training_completed', 'Mentor', 'HR, Compliance'],
];

const home = shell(`${SITE.name}`, 'Setup guides, user guides and security documentation for the Kindo apps for Jira and Rovo: Change, Governance, Mentor, HR, Compliance and Legal.', 'nav:home', `<main id="main">
  <section class="hero--home">
    <div class="container">
      <span class="placard">Help Center</span>
      <h1>Set up and run the Kindo apps for Jira</h1>
      <p class="lede">Six apps that bring change, governance, training, HR, compliance and legal work into Jira, each run by Rovo agents. Find setup steps, full user guides and security documentation here.</p>
      <div class="finder" role="search">
        <label class="finder__box">${icon('search')}<span class="sr-only" style="position:absolute;left:-9999px">Search the help center</span>
          <input type="search" placeholder="Search the guides" autocomplete="off" aria-expanded="false" aria-controls="finder-results">
          <kbd>/</kbd>
        </label>
        <ul class="finder-results" id="finder-results" role="listbox"></ul>
      </div>
      <p class="quick-links"><span>Popular:</span>
        <a href="change-setup/guide.html#approval-matrix">Approval matrix</a>
        <a href="hr-setup/guide.html#the-policy-gate">HR policy gate</a>
        <a href="compliance-setup/guide.html#frameworks">Activating frameworks</a>
        <a href="security/index.html">Security &amp; trust</a>
      </p>
    </div>
  </section>

  <section class="band" id="apps">
    <div class="container">
      <div class="section-head">
        <div><span class="placard">The apps</span><h2>Choose your app</h2>
        <p>Every app has three pages: setup with video walkthroughs, a complete user guide, and its security policy.</p></div>
      </div>
      <div class="card-grid">${appCards}
      </div>
    </div>
  </section>

  <section class="band band--alt" id="ecosystem">
    <div class="container eco">
      <div>
        <span class="placard">Ecosystem</span>
        <h2>Each app works alone. Together, they talk.</h2>
        <p class="text-steel">Install one Kindo app or all six. When more than one is on your site, they share a Jira project called GOV and keep each other informed.</p>
        <ol class="eco__points">
          <li><span class="n">1</span><div><strong>One shared project</strong><span>Kindo Governance creates GOV. Every Kindo app registers there, so you can see what's installed.</span></div></li>
          <li><span class="n">2</span><div><strong>Events, posted as Jira issues</strong><span>When something happens that other teams need to know — a departure, a rejected change, a litigation hold — the app posts an event to GOV.</span></div></li>
          <li><span class="n">3</span><div><strong>Each app reacts in its own project</strong><span>The apps that care about an event pick it up and act on it, and every step stays on the Jira record.</span></div></li>
        </ol>
      </div>
      <figure class="eco-figure">
        ${svg}
        <figcaption>
          <div class="table-wrap" style="margin:6px 0 0"><table class="table" style="min-width:0">
            <thead><tr><th>Example event</th><th>From</th><th>Picked up by</th></tr></thead>
            <tbody>${examples.map(([e, f, t]) => `<tr><td><code>${e}</code></td><td>${f}</td><td>${t}</td></tr>`).join('')}</tbody>
          </table></div>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="band" id="support">
    <div class="container">
      <div class="section-head"><div><span class="placard">Support</span><h2>Need a hand?</h2>
        <p>Start with your app's user guide — each one ends with a troubleshooting section. If you're still stuck, we're a message away.</p></div></div>
      <div class="card-grid">
        <a class="card" href="support/index.html"><span class="mono-label mono-label--amber">${icon('mail', 'inline-ico')} Get support</span><h3>Raise a ticket or email us</h3><p>Tell us the app, the agent, what you asked and the reply you got.</p></a>
        <a class="card" href="change-setup/guide.html#troubleshooting"><span class="mono-label mono-label--amber">Troubleshooting</span><h3>Common fixes</h3><p>Every guide ends with the errors people hit most and how to clear them.</p></a>
        <a class="card" href="security/vulnerability-disclosure-policy.html"><span class="mono-label mono-label--amber">Security</span><h3>Report a vulnerability</h3><p>Found a security issue? Our disclosure policy explains how to report it and what happens next.</p></a>
      </div>
    </div>
  </section>

  <section class="band trust" id="trust">
    <div class="container">
      <div class="section-head"><div><span class="placard">Trust &amp; security</span><h2>Your data stays in your Atlassian site</h2>
        <p>Every Kindo app is built on Atlassian Forge and stores its data in Forge storage and your own Jira projects.</p></div>
        <a class="button button--amber" href="security/index.html">Security &amp; trust center ${icon('arrow')}</a></div>
      <div class="trust-facts">
        <div><b>Built on Forge</b><span>Hosted and run by Atlassian</span></div>
        <div><b>No external servers</b><span>No Forge Remote, no outbound calls</span></div>
        <div><b>Encrypted</b><span>AES-256 at rest, TLS 1.2+ in transit</span></div>
        <div><b>Audit trail in Jira</b><span>Every agent action is a Jira comment</span></div>
      </div>
      <div class="card-grid">
        <div class="card"><span class="mono-label">App security policies</span>
          <ul class="trust-list">${APPS.map((a) => `<li><a href="${a.dir}/security-policy.html">${a.name}</a><span>${icon('arrow', 'inline-ico')}</span></li>`).join('')}</ul></div>
        <div class="card"><span class="mono-label">Shared policies</span>
          <ul class="trust-list">
            <li><a href="security/vulnerability-disclosure-policy.html">Vulnerability disclosure policy</a></li>
            <li><a href="security/incident-response-plan.html">Incident response plan</a></li>
            <li><a href="security/customer-vulnerability-notification-template.html">Customer notification template</a></li>
            <li><a href="${SITE.privacy}" rel="noopener">Privacy policy</a></li>
          </ul></div>
        <div class="card"><span class="mono-label">Contact</span>
          <ul class="trust-list">
            <li><span>Security reports</span><a href="mailto:${SITE.security}">${SITE.security}</a></li>
            <li><span>Support</span><a href="support/index.html">Get support</a></li>
            <li><span>Vendor</span><a href="${SITE.vendor}" rel="noopener">kindo.ai</a></li>
          </ul></div>
      </div>
    </div>
  </section>
</main>`, '\n<script src="assets/search-index.js" defer></script>');
writeFileSync(new URL('../index.html', import.meta.url), home);

const secCards = APPS.map((a) => `<a class="card" href="../${a.dir}/security-policy.html"><img class="app-logo app-logo--sm" src="../assets/logos/${a.id}.png" alt="" width="36" height="36" loading="lazy" style="margin-bottom:12px"><span class="mono-label" style="display:block">${a.name}</span><h3>${a.short} security policy</h3><p>Data inventory, access model, encryption and Forge permissions for ${a.name}.</p></a>`).join('\n      ');
const sec = shell(`Security & Trust — ${SITE.name}`, 'Security and trust documentation for the Kindo apps: app security policies, vulnerability disclosure, incident response and privacy.', 'nav:security', `<main id="main">
  <div class="page-intro"><div class="container">
    <ul class="breadcrumbs"><li><a href="../index.html">Help Center</a></li><li>Security &amp; trust</li></ul>
    <span class="placard">Trust center</span>
    <h1>Security &amp; trust</h1>
    <p>How the Kindo apps protect your data, and what to do if you find a security issue. Every app runs on Atlassian Forge with no external servers, and its data stays in your Atlassian site.</p>
  </div></div>
  <section class="band band--tight"><div class="container">
    <div class="trust-facts" style="--band-2:var(--panel);--band-line:var(--line);--band-text:var(--ink);--band-muted:var(--muted)">
      <div><b>Built on Forge</b><span>Hosted and run by Atlassian</span></div>
      <div><b>No external servers</b><span>No Forge Remote, no outbound calls</span></div>
      <div><b>Encrypted</b><span>AES-256 at rest, TLS 1.2+ in transit</span></div>
      <div><b>Audit trail in Jira</b><span>Every agent action is a Jira comment</span></div>
    </div>
    <h2>Shared policies</h2>
    <div class="card-grid" style="margin-bottom:48px">
      <a class="card card--accent" href="vulnerability-disclosure-policy.html"><span class="mono-label mono-label--amber">Disclosure</span><h3>Vulnerability disclosure policy</h3><p>How to report a security vulnerability, our response timelines and safe harbor.</p></a>
      <a class="card card--accent" href="incident-response-plan.html"><span class="mono-label mono-label--amber">Response</span><h3>Incident response plan</h3><p>How we detect, respond to and recover from security incidents, with severity levels and timelines.</p></a>
      <a class="card card--accent" href="customer-vulnerability-notification-template.html"><span class="mono-label mono-label--amber">Notification</span><h3>Customer notification template</h3><p>The format we use to tell customers about a vulnerability and its fix.</p></a>
    </div>
    <h2>App security policies</h2>
    <div class="card-grid" style="margin-bottom:48px">
      ${secCards}
    </div>
    <div class="help-box">
      <p><strong>Found a security issue?</strong> Email <a href="mailto:${SITE.security}">${SITE.security}</a>. Please don't post it publicly. See also our <a href="${SITE.privacy}" rel="noopener">privacy policy</a>.</p>
      <a class="button button--primary button--small" href="vulnerability-disclosure-policy.html">How to report</a>
    </div>
  </div></section>
</main>`);
writeFileSync(new URL('../security/index.html', import.meta.url), sec);

// ------------------------------------------------------------------
// Support, Community and Service status pages
// ------------------------------------------------------------------
const ext = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
const LINKS = {
  community: 'https://community.atlassian.com/',
  rovoQA: 'https://community.atlassian.com/forums/categories/rovo-atlassian-intelligence-questions-board',
  forge: 'https://community.developer.atlassian.com/c/forge/45',
  devStatus: 'https://developer.status.atlassian.com/',
  jiraStatus: 'https://jira-software.status.atlassian.com/',
};
const intro = (crumb, placard, h1, p) => `  <div class="page-intro"><div class="container">
    <ul class="breadcrumbs"><li><a href="../index.html">Help Center</a></li><li>${crumb}</li></ul>
    <span class="placard">${placard}</span>
    <h1>${h1}</h1>
    <p>${p}</p>
  </div></div>`;
const guideCards = APPS.map((a) => `<div class="card"><img class="app-logo app-logo--sm" src="../assets/logos/${a.id}.png" alt="" width="36" height="36" loading="lazy" style="margin-bottom:12px"><h3>${a.name}</h3><p><a href="../${a.dir}/">Setup guide</a> &middot; <a href="../${a.dir}/guide.html">User guide</a></p></div>`).join('\n      ');
const write = (file, html) => writeFileSync(new URL(`../${file}`, import.meta.url), html);

write('support/index.html', shell(`Get support — ${SITE.name}`, 'How to get help with the Kindo apps for Jira and Rovo: raise a ticket in the Kindo Support portal or email us.', 'nav:support', `<main id="main">
${intro('Get support', 'Support', 'Get support', "Start with your app's guide: each one ends with a troubleshooting section. If you're still stuck, raise a ticket or email us.")}
  <section class="band band--tight"><div class="container">
    <div class="card-grid" style="margin-bottom:48px">
      <div class="card card--accent"><span class="mono-label mono-label--amber">Raise a ticket</span><h3>Kindo Support portal</h3><p>Opens the Kindo Support portal. You don't need to log in.</p><p><a class="button button--amber button--small" href="${SITE.portal}" rel="noopener">Raise a ticket ${icon('arrow')}</a></p></div>
      <div class="card card--accent"><span class="mono-label mono-label--amber">${icon('mail', 'inline-ico')} Or email</span><h3><a href="mailto:${SITE.support}">${SITE.support}</a></h3><p>Email works just as well as a ticket.</p></div>
      <div class="card card--accent"><span class="mono-label mono-label--amber">Security issues</span><h3><a href="mailto:${SITE.security}">${SITE.security}</a></h3><p>Please don't post security issues publicly. Our <a href="../security/vulnerability-disclosure-policy.html">disclosure policy</a> explains what happens next.</p></div>
    </div>
    <h2>What to include</h2>
    <ul>
      <li>The app name and version. You'll find both in Jira under <strong>Apps &gt; Manage apps</strong>.</li>
      <li>Your Atlassian site address, for example <code>your-company.atlassian.net</code>.</li>
      <li>What you did and what happened: the agent, what you asked and the reply you got.</li>
      <li>A screenshot, if you can.</li>
    </ul>
    <p><strong>Never send passwords or API tokens</strong>, in a ticket or an email.</p>
    <h2 style="margin-top:48px">Setup and user guides</h2>
    <div class="card-grid" style="margin-bottom:48px">
      ${guideCards}
    </div>
    <div class="help-box">
      <p><strong>Something not working for everyone?</strong> Check the <a href="../status/index.html">service status</a>, or ask other Atlassian users in the <a href="../community/index.html">community</a>.</p>
    </div>
  </div></section>
</main>`));

write('community/index.html', shell(`Community — ${SITE.name}`, 'Where to ask questions and share how you use the Kindo apps for Jira and Rovo.', 'nav:support', `<main id="main">
${intro('Community', 'Community', 'Community', 'Ask questions and share how you use the Kindo apps with other Atlassian users.')}
  <section class="band band--tight"><div class="container">
    <div class="card-grid" style="margin-bottom:48px">
      <a class="card card--accent" href="${LINKS.community}" rel="noopener"><span class="mono-label mono-label--amber">Atlassian Community</span><h3>Ask and share</h3><p>Questions and tips about Jira, Rovo and the apps you use with them.</p></a>
      <a class="card card--accent" href="${LINKS.rovoQA}" rel="noopener"><span class="mono-label mono-label--amber">Rovo</span><h3>Rovo questions</h3><p>Questions and answers about Rovo chat and agents, on the Atlassian Community.</p></a>
      <a class="card card--accent" href="${LINKS.forge}" rel="noopener"><span class="mono-label mono-label--amber">Forge</span><h3>Forge developer forum</h3><p>The Atlassian Developer Community's forum for Forge, the platform the Kindo apps run on.</p></a>
    </div>
    <div class="help-box">
      <p><strong>A question about your own site?</strong> Don't post site details in a public forum. <a href="../support/index.html">Raise a ticket or email us</a> instead.</p>
      <a class="button button--outline button--small" href="${SITE.portal}" rel="noopener">Raise a ticket</a>
    </div>
    <h2 style="margin-top:48px">Guides</h2>
    <p>Search all the guides from the <a href="../index.html">Help Center home page</a>, or open an app's guide:</p>
    <div class="card-grid" style="margin-bottom:48px">
      ${guideCards}
    </div>
  </div></section>
</main>`));

// Known issues: kept by hand. Add { date, text } entries; update STATUS_CHECKED whenever you review it.
const KNOWN_ISSUES = [];
const STATUS_CHECKED = '17 December 2026';
const known = KNOWN_ISSUES.length
  ? `<ul>${KNOWN_ISSUES.map((k) => `<li><strong>${k.date}:</strong> ${k.text}</li>`).join('')}</ul>`
  : '<p>No known issues.</p>';
write('status/index.html', shell(`Service status — ${SITE.name}`, 'Service status for the Kindo apps for Jira and Rovo, which run on Atlassian Forge.', 'nav:support', `<main id="main">
${intro('Service status', 'Status', 'Service status', "The Kindo apps run on Atlassian's Forge platform (Runs on Atlassian), so their availability follows Atlassian's.")}
  <section class="band band--tight"><div class="container">
    <div class="card-grid" style="margin-bottom:48px">
      <a class="card card--accent" href="${LINKS.devStatus}" rel="noopener"><span class="mono-label mono-label--amber">Forge</span><h3>Atlassian Developer status</h3><p>The status of Forge, which runs the Kindo apps and their Rovo agents.</p></a>
      <a class="card card--accent" href="${LINKS.jiraStatus}" rel="noopener"><span class="mono-label mono-label--amber">Jira</span><h3>Jira status</h3><p>The status of Jira, where the Kindo apps keep their work.</p></a>
    </div>
    <h2>Known issues</h2>
    ${known}
    <p class="text-steel">Last checked ${STATUS_CHECKED}.</p>
    <div class="help-box">
      <p><strong>A problem only on your site?</strong> <a href="../support/index.html">Get support</a>.</p>
    </div>
  </div></section>
</main>`));
console.log('home, security index, support, community and status written');
