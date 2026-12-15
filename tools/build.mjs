#!/usr/bin/env node
// Kindo Apps Help Center build — no dependencies, Node 18+.
//
//   node tools/build.mjs
//
// 1. Converts content/guides/<app>.md into <app-dir>/guide.html.
// 2. Refreshes the shared head, header, app tab bar and footer on every
//    page that carries the <!-- chrome:* --> markers, and fills in any
//    <!-- video:NAME --> blocks (see VIDEOS in tools/site.mjs).
// 3. Writes assets/search-index.js for the home page search box.
// (It also regenerates index.html and security/index.html from tools/gen-home.mjs.)
//
// The output is plain static HTML for GitHub Pages; nothing runs at request time.

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APPS, SITE, esc, icon, appById, headChrome, headerChrome, appBar, footerChrome, statusPill, videoBlock } from './site.mjs';

await import('./gen-home.mjs'); // home page + security index

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'tools', 'content']);

// ------------------------------------------------------------------
// Markdown → HTML (the subset the guides use)
// ------------------------------------------------------------------
function slugify(s) {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-');
}

function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  return s;
}

function renderList(lines) {
  // lines: [{indent, ordered, text}] — builds nested lists by indent.
  let html = '';
  const stack = [];
  for (const item of lines) {
    while (stack.length && item.indent < stack[stack.length - 1].indent) {
      html += `</li></${stack.pop().tag}>`;
    }
    const top = stack[stack.length - 1];
    if (!top || item.indent > top.indent) {
      const tag = item.ordered ? 'ol' : 'ul';
      stack.push({ indent: item.indent, tag });
      html += `<${tag}><li>${inline(item.text)}`;
    } else {
      html += `</li><li>${inline(item.text)}`;
    }
  }
  while (stack.length) html += `</li></${stack.pop().tag}>`;
  return html;
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

export function markdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const headings = [];
  const used = new Set();
  let title = '';
  let section = 0;
  let i = 0;
  const uid = (base) => { let id = base || 'section'; let n = 2; while (used.has(id)) id = `${base}-${n++}`; used.add(id); return id; };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || /^-{3,}\s*$/.test(line)) { i++; continue; }

    // App video: a line {{video:NAME}} becomes a marker that applyChrome fills in
    const vid = line.trim().match(/^\{\{video:([a-z0-9-]+)\}\}$/);
    if (vid) { out.push(`<!-- video:${vid[1]} --><!-- /video:${vid[1]} -->`); i++; continue; }

    // Fenced code
    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }

    // Headings
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      if (level === 1) { title = text; i++; continue; }
      if (level === 2) {
        section++;
        const m = text.match(/^(\d+)\.\s+(.*)$/);
        const label = m ? m[2] : text;
        const id = uid(slugify(label));
        headings.push({ level, id, text: label, section });
        out.push(`<h2 id="${id}">${m ? `<span class="num">${String(m[1]).padStart(2, '0')}</span>` : ''}${inline(label)}</h2>`);
      } else {
        const id = uid(slugify(text));
        if (level === 3) headings.push({ level, id, text, section });
        let inner = inline(text);
        const agent = text.match(/^([A-Z]{3,})\b(.*)$/);
        if (agent && level === 3) inner = `<span class="agent-name">${agent[1]}</span>${inline(agent[2])}`;
        out.push(`<h${level} id="${id}">${inner}</h${level}>`);
      }
      i++;
      continue;
    }

    // Tables
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(splitRow(lines[i++]));
      out.push(`<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${
        rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`);
      continue;
    }

    // Lists
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
        if (m) { items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), text: m[3] }); i++; continue; }
        if (l.trim() && /^\s{2,}\S/.test(l) && items.length) { items[items.length - 1].text += ' ' + l.trim(); i++; continue; }
        break;
      }
      out.push(renderList(items));
      continue;
    }

    // Paragraph. A line that is entirely bold stands alone (used for troubleshooting questions).
    if (/^\*\*[^*]+\*\*\s*$/.test(line.trim())) {
      out.push(`<p class="q">${inline(line.trim())}</p>`);
      i++;
      continue;
    }
    const buf = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*\||\s*([-*]|\d+\.)\s+|-{3,})/.test(lines[i])
      && !/^\*\*[^*]+\*\*\s*$/.test(lines[i].trim())) buf.push(lines[i++].trim());
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return { title, html: out.join('\n'), headings };
}

// ------------------------------------------------------------------
// Page chrome markers
// ------------------------------------------------------------------
const MARK = (name) => [`<!-- chrome:${name} -->`, `<!-- /chrome:${name} -->`];
function setRegion(html, name, content) {
  const [a, b] = MARK(name);
  const s = html.indexOf(a); const e = html.indexOf(b);
  if (s === -1 || e === -1) return html;
  return html.slice(0, s + a.length) + '\n' + content + '\n' + html.slice(e);
}
function pageMeta(html) {
  const m = html.match(/<meta name="kindo-page" content="([^"]*)">/);
  const out = {};
  if (m) m[1].split(/\s+/).forEach((kv) => { const [k, v] = kv.split(':'); if (k) out[k] = v; });
  return out;
}
function rootFor(file) {
  const depth = relative(ROOT, file).split(sep).length - 1;
  return '../'.repeat(depth);
}
export function applyChrome(file, html) {
  const meta = pageMeta(html);
  const root = rootFor(file);
  html = setRegion(html, 'head', headChrome(root));
  const app = meta.app ? appById(meta.app) : null;
  const active = meta.nav || (app ? 'apps' : '');
  html = setRegion(html, 'header', headerChrome(root, active) + (app ? '\n' + appBar(app, meta.tab, root) : ''));
  html = setRegion(html, 'footer', footerChrome(root));
  html = html.replace(/<!-- video:([a-z0-9-]+) -->[\s\S]*?<!-- \/video:\1 -->/g,
    (_, name) => `<!-- video:${name} -->\n${videoBlock(name, root)}\n<!-- /video:${name} -->`);
  return html;
}

// ------------------------------------------------------------------
// Guide pages
// ------------------------------------------------------------------
function guidePage(app, md) {
  const { html, headings } = markdown(md);
  const words = md.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 230));
  const h2s = headings.filter((h) => h.level === 2);
  const toc = h2s.map((h2) => {
    const subs = headings.filter((h) => h.level === 3 && h.section === h2.section);
    return `<li><a href="#${h2.id}">${inline(h2.text)}</a>${subs.length ? `<ol>${subs.map((s) => `<li><a href="#${s.id}">${inline(s.text)}</a></li>`).join('')}</ol>` : ''}</li>`;
  }).join('');
  const title = `${app.name} User Guide`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — ${SITE.name}</title>
<meta name="description" content="${esc(`How to set up and use ${app.name}: install, configure, the dashboard, each agent, workflows, connecting other Kindo apps and troubleshooting.`)}">
<meta name="kindo-page" content="app:${app.id} tab:guide">
<!-- chrome:head -->
<!-- /chrome:head -->
</head>
<body>
<!-- chrome:header -->
<!-- /chrome:header -->
<main id="main">
  <div class="guide-hero">
    <div class="container">
      <span class="placard">User Guide</span>
      <h1>${app.name} User Guide</h1>
      <p class="lede">${esc(app.blurb)}</p>
      <div class="guide-meta">
        <span>${icon('list')}${h2s.length} sections</span>
        <span>${icon('clock')}${minutes} min read</span>
        <span>Updated ${SITE.updated}</span>
      </div>
    </div>
  </div>
  <div class="container guide-layout">
    <aside class="guide-toc" aria-label="On this page">
      <button class="toc-toggle" type="button" aria-expanded="false">On this page ${icon('chevron')}</button>
      <span class="guide-toc__title">On this page</span>
      <nav><ol>${toc}</ol></nav>
      <div class="toc-aside">
        <a href="./">${icon('play')} Setup videos</a><br>
        <a href="security-policy.html">${icon('lock')} Security policy</a>
      </div>
    </aside>
    <article class="guide-body">
${html}
      <div class="help-box">
        <p><strong>Still stuck?</strong> Email us and include the agent, what you asked and the reply you got.</p>
        <a class="button button--outline button--small" href="mailto:${SITE.support}?subject=${encodeURIComponent(app.name + ' help')}">${icon('mail')} ${SITE.support}</a>
      </div>
      <nav class="guide-nextprev" aria-label="More for ${esc(app.name)}">
        <a href="./"><small>Previous</small>Setup &amp; Videos</a>
        <a class="next" href="security-policy.html"><small>Next</small>Security Policy</a>
      </nav>
    </article>
  </div>
</main>
<!-- chrome:footer -->
<!-- /chrome:footer -->
</body>
</html>
`;
}

// ------------------------------------------------------------------
// Run
// ------------------------------------------------------------------
function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { if (!SKIP_DIRS.has(name)) walk(p, acc); }
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const index = [];
let guides = 0;
for (const app of APPS) {
  const src = join(ROOT, 'content', 'guides', `${app.id}.md`);
  if (!existsSync(src)) { console.warn(`! no guide source for ${app.id} (${relative(ROOT, src)})`); continue; }
  const md = readFileSync(src, 'utf8');
  const { headings } = markdown(md);
  const page = guidePage(app, md);
  const out = join(ROOT, app.dir, 'guide.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page);
  guides++;
  index.push({ t: `${app.name} User Guide`, a: app.short, u: `${app.dir}/guide.html`, k: app.agents.join(' ') });
  for (const h of headings) {
    index.push({ t: h.text.replace(/\*\*|`/g, ''), a: app.short, u: `${app.dir}/guide.html#${h.id}`, k: h.level === 2 ? 'section' : '' });
  }
  index.push({ t: `${app.name} setup & videos`, a: app.short, u: `${app.dir}/`, k: 'install setup video walkthrough get started' });
  index.push({ t: `${app.name} security policy`, a: app.short, u: `${app.dir}/security-policy.html`, k: 'security data privacy policy' });
}
index.push({ t: 'Security & trust', a: 'Trust', u: 'security/index.html', k: 'security policies trust' });
index.push({ t: 'Vulnerability disclosure policy', a: 'Trust', u: 'security/vulnerability-disclosure-policy.html', k: 'report vulnerability security bug' });
index.push({ t: 'Incident response plan', a: 'Trust', u: 'security/incident-response-plan.html', k: 'incident security breach' });
index.push({ t: 'Customer vulnerability notification template', a: 'Trust', u: 'security/customer-vulnerability-notification-template.html', k: 'advisory notification' });

let chromed = 0;
for (const file of walk(ROOT)) {
  const before = readFileSync(file, 'utf8');
  if (!before.includes('<!-- chrome:header -->')) continue;
  const after = applyChrome(file, before);
  if (after !== before) writeFileSync(file, after);
  chromed++;
}

mkdirSync(join(ROOT, 'assets'), { recursive: true });
writeFileSync(join(ROOT, 'assets', 'search-index.js'),
  `// Generated by tools/build.mjs — do not edit.\nwindow.KINDO_SEARCH=${JSON.stringify(index)};\n`);

console.log(`Built ${guides} guides, refreshed chrome on ${chromed} pages, ${index.length} search entries.`);
