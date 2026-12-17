// Shared site data and page chrome for the Kindo Apps Help Center.
// Edit APPS / NAV here, then run `node tools/build.mjs` to update every page.

export const SITE = {
  name: 'Kindo Apps Help Center',
  short: 'Kindo Apps',
  support: 'support@kindo.ai',
  portal: 'https://kindoapphelp.atlassian.net/servicedesk/customer/portals',
  security: 'security@kindo.ai',
  privacy: 'https://www.kindo.ai/legal/privacy-policy',
  vendor: 'https://www.kindo.ai',
  year: 2026,
  updated: 'December 2026',
};

// Order = order on the home page.
export const APPS = [
  {
    id: 'change', name: 'Kindo/Change', short: 'Change', dir: 'change-setup', key: 'KCM', status: 'live',
    agents: ['MARSHAL', 'BLAST', 'QUORUM', 'REWIND', 'KNOT'], icon: 'change',
    blurb: 'ITIL change management in Jira: intake, impact analysis, CAB approval and post-implementation review.',
  },
  {
    id: 'governance', name: 'Kindo/Governance', alt: 'WALDO', short: 'Governance', dir: 'governance-setup', key: 'GOV', status: 'live',
    agents: ['CENSUS', 'EMBER', 'DECREE', 'VISTA', 'WALDO'], icon: 'shield',
    blurb: 'AI and application governance: a component registry, risk tiers, trust scoring, policies and access rules.',
  },
  {
    id: 'mentor', name: 'Kindo/Mentor', short: 'Mentor', dir: 'mentor-setup', key: 'MENTOR', status: 'live',
    agents: ['MENTOR', 'VERIFIER', 'SENSEI', 'COACH', 'KNOT'], icon: 'cap',
    blurb: 'Workforce training with the Feynman method: programs, one-to-one teaching, assessment and certification.',
  },
  {
    id: 'hr', name: 'Kindo/HR', short: 'HR', dir: 'hr-setup', key: 'KHR', status: 'live',
    agents: ['HARPER', 'ONYX', 'PULSE', 'KNOT'], icon: 'users',
    blurb: 'HR operations: employee records, onboarding and offboarding plans, employee-relations cases and workforce analytics.',
  },
  {
    id: 'compliance', name: 'Kindo/Compliance', short: 'Compliance', dir: 'compliance-setup', key: 'KCC', status: 'live',
    agents: ['CANON', 'VIGIL', 'RELIC', 'GAUGE', 'KNOT'], icon: 'clipboard',
    blurb: 'Compliance frameworks, evidence, control testing, audits, findings and corrective actions.',
  },
  {
    id: 'legal', name: 'Kindo/Legal', short: 'Legal', dir: 'legal-setup', key: 'KLG', status: 'live',
    agents: ['ATTICUS', 'CLAUSE', 'SENTINEL', 'LEDGER', 'BENCH'], icon: 'scale',
    blurb: 'Legal operations: matters, contract reviews, litigation holds, regulatory filings and outside counsel spend.',
  },
];

export const STATUS = {
  live: { label: 'Published', cls: 'pill--live' },
  review: { label: 'In Review', cls: 'pill--review' },
};

export const NAV = [
  { id: 'apps', label: 'Apps', href: 'index.html#apps' },
  { id: 'ecosystem', label: 'Ecosystem', href: 'index.html#ecosystem' },
  { id: 'security', label: 'Security', href: 'security/index.html' },
  { id: 'support', label: 'Support', href: 'support/index.html' },
];

const P = {
  change: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9v12"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3.5 3.5 0 0 0 6 0z"/><path d="m19 7-3 7a3.5 3.5 0 0 0 6 0z"/><path d="M8 21h8"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  bug: '<rect x="8" y="6" width="8" height="14" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',
};
export const icon = (name, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const appById = (id) => APPS.find((a) => a.id === id);
export const statusPill = (app) => `<span class="pill ${STATUS[app.status].cls}">${STATUS[app.status].label}</span>`;

const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2314212B'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='monospace' font-size='17' fill='%23F0A92B'%3EK%3C/text%3E%3C/svg%3E";

// <head> block. `root` is the relative path to the site root ('' or '../').
export function headChrome(root, description) {
  return [
    description ? `<meta name="description" content="${esc(description)}">` : '',
    `<link rel="icon" href="${FAVICON}">`,
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${root}styles/main.css">`,
    // Apply the saved theme before first paint to avoid a flash.
    '<script>try{var t=localStorage.getItem("kindo-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>',
  ].filter(Boolean).join('\n');
}

export function headerChrome(root, active) {
  const links = NAV.map((n) =>
    `<li><a href="${root}${n.href}"${n.id === active ? ' class="active" aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container">
    <a class="site-header__logo" href="${root}index.html"><span class="logo-mark">K</span>Kindo Apps <span class="logo-sub">Help Center</span></a>
    <nav aria-label="Main"><ul class="site-nav" id="site-nav">${links}</ul></nav>
    <div class="header-actions">
      <button class="icon-btn theme-toggle" type="button" aria-label="Switch between light and dark theme" title="Switch theme">${icon('moon', 'icon-moon')}${icon('sun', 'icon-sun')}</button>
      <button class="icon-btn nav-toggle" type="button" aria-label="Open menu" aria-controls="site-nav" aria-expanded="false">${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

export const TABS = [
  { id: 'setup', label: 'Setup &amp; Videos', file: '', icon: 'play' },
  { id: 'guide', label: 'User Guide', file: 'guide.html', icon: 'book' },
  { id: 'security', label: 'Security Policy', file: 'security-policy.html', icon: 'lock' },
];

// App tab bar. Pages live inside the app's folder, so tab links are relative to it.
export function appBar(app, activeTab, root) {
  const tabs = TABS.map((t) =>
    `<li><a href="${t.file || './'}"${t.id === activeTab ? ' class="active" aria-current="page"' : ''}>${icon(t.icon)}${t.label}</a></li>`).join('');
  return `<div class="app-bar">
  <div class="container">
    <div class="app-bar__top">
      <a class="app-bar__crumb" href="${root}index.html#apps">All apps /</a>
      <img class="app-logo app-logo--sm" src="${root}assets/logos/${app.id}.png" alt="" width="36" height="36"><p class="app-bar__name">${app.name}${app.alt ? ` <span class="text-steel" style="font-weight:600">(${app.alt})</span>` : ''}</p>
      <div class="app-bar__meta">${statusPill(app)}<span class="app-bar__agents">${app.agents.length} agents · ${app.key} project</span></div>
    </div>
    <ul class="app-tabs">${tabs}</ul>
  </div>
</div>`;
}

export function footerChrome(root) {
  const apps = APPS.map((a) => `<li><a href="${root}${a.dir}/">${a.name}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div>
        <div class="site-footer__logo"><span class="logo-mark">K</span>Kindo Apps Help Center</div>
        <p>Setup guides, user guides and security documentation for Kindo's apps for Jira and Rovo on the Atlassian Marketplace.</p>
      </div>
      <div><h4>Apps</h4><ul>${apps}</ul></div>
      <div><h4>Trust</h4><ul>
        <li><a href="${root}security/index.html">Security &amp; trust</a></li>
        <li><a href="${root}security/vulnerability-disclosure-policy.html">Report a vulnerability</a></li>
        <li><a href="${root}security/incident-response-plan.html">Incident response</a></li>
        <li><a href="${SITE.privacy}" rel="noopener">Privacy policy</a></li>
      </ul></div>
      <div><h4>Support</h4><ul>
        <li><a href="${root}support/index.html">Get support</a></li>
        <li><a href="${root}community/index.html">Community</a></li>
        <li><a href="${root}status/index.html">Service status</a></li>
        <li><a href="mailto:${SITE.security}">${SITE.security}</a></li>
        <li><a href="${SITE.vendor}" rel="noopener">kindo.ai</a></li>
      </ul></div>
    </div>
    <div class="site-footer__bottom">
      <span>&copy; ${SITE.year} Kindo. All rights reserved.</span>
      <span>Atlassian, Jira and Rovo are trademarks of Atlassian.</span>
    </div>
  </div>
</footer>
<script src="${root}assets/site.js" defer></script>`;
}

// ------------------------------------------------------------------
// App videos, hosted in assets/videos/ and played from GitHub Pages.
// Add an entry here, then put <!-- video:NAME --><!-- /video:NAME -->
// in a page, or a line {{video:NAME}} in a guide. The build fills them in.
// ------------------------------------------------------------------
export const VIDEOS = {
  'change-hero': { caption: 'Kindo/Change in 60 seconds: request, risk, approval, freeze' },
  'compliance-hero': { caption: 'Kindo/Compliance in about a minute: gap analysis, evidence with an expiry date, an audit finding and its corrective action, risk score' },
  'legal-hero': { caption: 'Kindo/Legal in about a minute: matter intake, outside counsel, NDA terms and approval level, filing deadlines, a litigation hold, an invoice check' },
};

export function videoBlock(name, root) {
  const v = VIDEOS[name];
  if (!v) throw new Error(`Unknown video "${name}": add it to VIDEOS in tools/site.mjs`);
  const src = `${root}assets/videos/${name}.mp4`;
  return `<figure class="app-video">
  <video controls muted playsinline preload="metadata" poster="${root}assets/videos/${name}.jpg" width="1920" height="1080">
    <source src="${src}" type="video/mp4">
    <p>Your browser can't play this video. <a href="${src}">Download the video (MP4)</a>.</p>
  </video>
  <figcaption>${esc(v.caption)} <a href="${src}">Open the video file</a></figcaption>
</figure>`;
}
