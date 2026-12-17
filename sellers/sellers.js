/* Kindo seller enablement — page behaviour. No dependencies. Content lives in sellers-data.js. */
(function () {
  'use strict';
  var D = window.SELLER_DATA;
  if (!D) return;

  var APPS = D.apps;
  var byId = {};
  APPS.forEach(function (a) { byId[a.id] = a; });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  };

  // Logo fallback: the git repo copy has no assets/logos yet, so swap a broken logo for the
  // same line icon the Help Center home cards use.
  var APP_ICON = {
    change: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9v12"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/>',
    governance: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    mentor: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    hr: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    compliance: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    legal: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3.5 3.5 0 0 0 6 0z"/><path d="m19 7-3 7a3.5 3.5 0 0 0 6 0z"/><path d="M8 21h8"/>',
  };
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.classList.contains('app-logo')) return;
    var m = /logos\/([a-z]+)\.png/.exec(img.getAttribute('src') || '');
    var span = document.createElement('span');
    span.className = img.className + ' sx-logo-icon';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ((m && APP_ICON[m[1]]) || '') + '</svg>';
    img.replaceWith(span);
  }, true);

  var totalAgents = APPS.reduce(function (n, a) { return n + a.agents.length; }, 0);
  $all('[data-total-agents]').forEach(function (el) { el.textContent = totalAgents; });
  $all('[data-total-apps]').forEach(function (el) { el.textContent = APPS.length; });

  function statusPill(a) {
    return a.status === 'live'
      ? '<span class="pill pill--live">Published</span>'
      : '<span class="pill pill--review">In Review</span>';
  }
  function money(n) { return '$' + (n >= 1000 ? Math.round(n / 1000) + 'K' : n); }
  function arrText(a) { return a.arr ? money(a.arr.low) + '–' + money(a.arr.high) + ' ARR' : null; }
  function pendingTag(label) { return '<span class="sx-pending" title="Waiting on confirmation from Kindo">' + esc(label || 'Pending') + '</span>'; }

  // ---------- Draft banner ----------
  if (D.DRAFT) {
    var banner = $('#sx-draft');
    if (banner) { banner.hidden = false; $('#sx-draft-text').textContent = D.draftNote; }
  }

  // ---------- Mode tabs ----------
  var MODES = ['pitch', 'ecosystem', 'objections'];
  function setMode(mode, opts) {
    if (MODES.indexOf(mode) === -1) mode = 'pitch';
    $all('.sx-tab').forEach(function (t) {
      var on = t.getAttribute('data-mode') === mode;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    $all('.sx-panel').forEach(function (p) { p.hidden = p.id !== 'mode-' + mode; });
    if (!opts || !opts.keepHash) {
      var h = mode === 'pitch' && current ? '#pitch/' + current : '#' + mode;
      if (location.hash !== h) history.replaceState(null, '', h);
    }
  }
  $all('.sx-tab').forEach(function (t, i, tabs) {
    t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); n.click();
    });
  });

  // ---------- Pillars ----------
  $('#sx-pillars').innerHTML = D.pillars.map(function (p, i) {
    return '<div class="sx-pillar"><span class="sx-pillar__n">' + (i + 1) + '</span><h3>' + esc(p.title) + '</h3><ul>' +
      p.points.map(function (pt) { return '<li>' + esc(pt.text) + (pt.pending ? ' ' + pendingTag() : '') + '</li>'; }).join('') +
      '</ul></div>';
  }).join('');

  // ---------- Mode 1: Quick Pitch ----------
  var current = null;
  $('#sx-app-grid').innerHTML = APPS.map(function (a) {
    return '<button type="button" class="sx-app" data-app="' + a.id + '" aria-controls="sx-pitch" aria-pressed="false">' +
      '<span class="sx-app__top"><img class="app-logo app-logo--sm" src="../assets/logos/' + a.id + '.png" alt="" width="36" height="36">' + statusPill(a) + '</span>' +
      '<span class="sx-app__name">' + esc(a.name) + '</span>' +
      '<span class="sx-app__buyer">Buyer: ' + esc(a.buyer) + '</span>' +
      '</button>';
  }).join('');

  function videoBlock(a) {
    if (!a.video) {
      return '<div class="sx-video sx-video--none"><span class="sx-video__icon">' + ICON.play + '</span>' +
        '<div><strong>Demo video coming soon</strong><span>For now, walk through the <a href="../' + a.dir + '/">setup page</a> with the customer.</span></div></div>';
    }
    if (a.video.file) { // a Help Center video in assets/videos/, played with a plain <video> like the setup pages
      var src = '../assets/videos/' + encodeURIComponent(a.video.file);
      return '<div class="sx-video-wrap"><figure class="app-video">' +
        '<video controls muted playsinline preload="metadata" poster="' + src + '.jpg" width="1920" height="1080">' +
        '<source src="' + src + '.mp4" type="video/mp4">' +
        '<p>Your browser can\'t play this video. <a href="' + src + '.mp4">Download the video (MP4)</a>.</p></video>' +
        '<figcaption>' + esc(a.video.title) + '</figcaption></figure>' +
        '<a class="sx-more" href="../' + a.dir + '/">More on the setup page</a></div>';
    }
    return '<div class="sx-video-wrap"><button type="button" class="sx-video" data-video="' + esc(a.video.id) + '" data-title="' + esc(a.video.title) + '">' +
      '<span class="sx-video__icon">' + ICON.play + '</span>' +
      '<span><strong>Play demo: ' + esc(a.video.title) + '</strong><span>Short guided walkthrough in the product</span></span></button>' +
      '<a class="sx-more" href="../' + a.dir + '/">More videos on the setup page</a></div>';
  }

  function renderPitch(id) {
    var a = byId[id];
    var el = $('#sx-pitch');
    if (!a) { el.hidden = true; current = null; return; }
    current = id;
    $all('.sx-app').forEach(function (b) {
      var on = b.getAttribute('data-app') === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var arr = arrText(a);
    var incentive = a.incentive === true ? '<span class="pill pill--live">Eligible</span>'
      : a.incentive === false ? '<span class="pill">Below threshold</span>' : pendingTag();
    var guide = '../' + a.dir + '/guide.html';
    var guideAbs = D.helpdesk + a.dir + '/guide.html';

    el.innerHTML =
      '<div class="sx-pitch__head">' +
        '<img class="app-logo" src="../assets/logos/' + a.id + '.png" alt="" width="48" height="48">' +
        '<div class="sx-pitch__title"><span class="mono-label">Quick pitch</span><h2>' + esc(a.name).replace('/', '/<wbr>') +
          (a.alt ? ' <span class="text-steel sx-alt">(' + esc(a.alt) + ')</span>' : '') + '</h2>' +
          '<span class="app-card__key">' + a.key + ' project · ' + a.agents.length + ' agents · ' + (a.status === 'live' ? 'Published on Marketplace' : 'In Marketplace review') + '</span></div>' +
        '<div class="sx-pitch__actions">' +
          '<button type="button" class="button button--outline button--small sx-print">' + ICON.print + 'Print one-pager</button>' +
          '<button type="button" class="icon-btn sx-close" aria-label="Close pitch">' + ICON.close + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="sx-lede">' + esc(a.pitch) + '</p>' +
      '<div class="sx-facts">' +
        '<div><span class="mono-label">Who buys</span><b>' + esc(a.buyer) + '</b><span>or ' + esc(a.buyerAlt) + '</span></div>' +
        '<div><span class="mono-label">ARR range</span><b>' + (arr ? esc(arr) : 'Pricing to come') + '</b>' + (arr ? '' : pendingTag()) + '</div>' +
        '<div><span class="mono-label">SPIFF over $20K ARR</span><b>' + incentive + '</b></div>' +
      '</div>' +
      '<div class="sx-cols">' +
        '<section class="sx-block"><h3>Week one, with install only</h3><ul class="sx-checks">' +
          a.dayOne.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
        '<section class="sx-block sx-block--say"><h3>What do I say on the call?</h3><ol class="sx-talk">' +
          a.talk.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
          '<h4>Ask them</h4><ul class="sx-ask">' +
          a.discovery.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
      '</div>' +
      '<div class="sx-agents"><span class="mono-label">Agents in Rovo</span><div class="chip-row">' +
        a.agents.map(function (g) { return '<span class="chip">' + g + '</span>'; }).join('') + '</div></div>' +
      '<div class="sx-media">' + videoBlock(a) +
        '<a class="sx-guide" href="' + guide + '"><span class="mono-label mono-label--amber">Send the customer</span><strong>' + esc(a.name) + ' user guide</strong>' +
        '<span class="sx-url">' + esc(guideAbs) + '</span></a>' +
      '</div>' +
      '<p class="sx-print-only sx-print-foot">Kindo apps for Jira and Rovo · Support: support@kindo.ai · ' + esc(D.helpdesk) + '</p>';
    el.hidden = false;
  }

  $('#sx-app-grid').addEventListener('click', function (e) {
    var b = e.target.closest('.sx-app');
    if (!b) return;
    var id = b.getAttribute('data-app');
    if (id === current) { renderPitch(null); setMode('pitch'); return; }
    renderPitch(id);
    setMode('pitch');
    var p = $('#sx-pitch');
    var top = p.getBoundingClientRect().top + window.scrollY - 80;
    if (window.innerWidth < 1000) window.scrollTo({ top: top, behavior: 'smooth' });
  });

  $('#sx-pitch').addEventListener('click', function (e) {
    if (e.target.closest('.sx-close')) {
      var id = current; renderPitch(null); setMode('pitch');
      var b = $('.sx-app[data-app="' + id + '"]'); if (b) b.focus();
      return;
    }
    if (e.target.closest('.sx-print')) { window.print(); return; }
    var v = e.target.closest('.sx-video[data-video]');
    if (v) {
      var f = document.createElement('div');
      f.className = 'sx-video-frame';
      f.innerHTML = '<iframe src="https://embed.app.guidde.com/playbooks/' + encodeURIComponent(v.getAttribute('data-video')) +
        '?mode=videoOnly" title="' + esc(v.getAttribute('data-title')) + '" frameborder="0" referrerpolicy="unsafe-url" allowfullscreen="true" allow="clipboard-write" ' +
        'sandbox="allow-popups allow-popups-to-escape-sandbox allow-scripts allow-forms allow-same-origin allow-presentation"></iframe>';
      v.replaceWith(f);
    }
  });

  // ---------- Mode 2: Ecosystem ----------
  var selected = {};
  try { (store('kindo-sellers-eco') || '').split(',').forEach(function (id) { if (byId[id]) selected[id] = true; }); } catch (e) {}

  $('#sx-eco-picks').innerHTML = APPS.map(function (a) {
    return '<label class="sx-pick"><input type="checkbox" value="' + a.id + '"' + (selected[a.id] ? ' checked' : '') + '>' +
      '<img class="app-logo app-logo--sm" src="../assets/logos/' + a.id + '.png" alt="" width="36" height="36"><span>' + esc(a.short) + '</span></label>';
  }).join('');

  // Node positions match the Help Center home diagram.
  var POS = {
    change: [280, 55], governance: [453, 130], mentor: [453, 280],
    hr: [280, 355], compliance: [107, 280], legal: [107, 130],
  };
  function svg() {
    var sel = APPS.filter(function (a) { return selected[a.id]; });
    var hasGov = !!selected.governance;
    var out = '<title id="sx-eco-title">Selected Kindo apps and the shared GOV project</title>' +
      '<ellipse class="ring" cx="280" cy="205" rx="200" ry="150"/>';
    APPS.forEach(function (a, i) {
      var p = POS[a.id];
      var on = !!selected[a.id];
      out += '<line class="spoke' + (on ? '' : ' is-off') + '" x1="280" y1="205" x2="' + p[0] + '" y2="' + p[1] + '"/>';
      if (on && hasGov && sel.length > 1) {
        out += '<circle class="pulse" r="3.5"><animateMotion dur="' + (3 + (i % 3)) + 's" repeatCount="indefinite" path="M' + p[0] + ',' + p[1] + ' L280,205"/></circle>' +
          '<circle class="pulse" r="3.5"><animateMotion dur="' + (4.5 + (i % 3)) + 's" repeatCount="indefinite" path="M280,205 L' + p[0] + ',' + p[1] + '"/></circle>';
      }
    });
    out += '<g class="hub-g' + (hasGov ? '' : ' is-off') + '"><circle class="hub" cx="280" cy="205" r="50"/><text class="hub-text" x="280" y="207" text-anchor="middle">GOV</text>' +
      '<text class="hub-sub" x="280" y="223" text-anchor="middle">' + (hasGov ? 'shared project' : 'needs Governance') + '</text></g>';
    APPS.forEach(function (a) {
      var p = POS[a.id];
      out += '<g class="node' + (selected[a.id] ? ' is-on' : ' is-off') + '"><rect x="' + (p[0] - 66) + '" y="' + (p[1] - 24) + '" width="132" height="48" rx="10"/>' +
        '<text x="' + p[0] + '" y="' + (p[1] - 2) + '" text-anchor="middle">' + esc(a.short) + '</text>' +
        '<text class="k" x="' + p[0] + '" y="' + (p[1] + 14) + '" text-anchor="middle">' + (selected[a.id] ? 'they have it' : a.key) + '</text></g>';
    });
    return out;
  }

  function flowRow(f) {
    return '<li><span class="sx-flow__path"><b>' + esc(byId[f.from].short) + '</b>' + ICON.arrow + '<b>' + esc(byId[f.to].short) + '</b></span>' +
      '<span class="sx-flow__text"><strong>' + esc(f.what) + '.</strong> ' + esc(f.result) + '</span></li>';
  }

  function renderEco() {
    var ids = APPS.filter(function (a) { return selected[a.id]; }).map(function (a) { return a.id; });
    store('kindo-sellers-eco', ids.join(','));
    $('#sx-eco-svg').innerHTML = svg();

    // The apps talk through the GOV project, and only Kindo/Governance creates it.
    // Without Governance, no connection works, even between two apps the customer has.
    var hasGov = !!selected.governance;
    var both = D.flows.filter(function (f) { return selected[f.from] && selected[f.to]; });
    var live = hasGov ? both : [];
    var unlock = D.flows.filter(function (f) { return (selected[f.from] || selected[f.to]) && live.indexOf(f) === -1; });

    // Working together today
    var liveEl = $('#sx-eco-live');
    if (ids.length === 0) {
      liveEl.innerHTML = '<p class="text-steel">Tick the apps the customer already has. You\'ll see what those apps do for each other, and what the next app would add.</p>';
    } else if (ids.length === 1) {
      liveEl.innerHTML = '<p class="text-steel">' + esc(byId[ids[0]].name) + ' works fully on its own. Add a second app to see them work together.</p>';
    } else if (!hasGov) {
      liveEl.innerHTML = '<p class="sx-needs"><strong>Needs Kindo/Governance.</strong> The apps talk to each other through the GOV project, and only Kindo/Governance creates it. Without it, each app still works fully on its own.</p>' +
        (both.length ? '<p class="text-steel sx-small">With Governance added, these apps would:</p><ul class="sx-flows sx-flows--waiting">' + both.map(flowRow).join('') + '</ul>' : '');
    } else {
      liveEl.innerHTML = live.length
        ? '<ul class="sx-flows">' + live.map(flowRow).join('') + '</ul>'
        : '<p class="text-steel">These apps don\'t send each other events directly yet. Each still works on its own.</p>';
    }

    // Next conversation
    var next = $('#sx-eco-next');
    if (!ids.length) { next.innerHTML = ''; }
    else if (ids.length === APPS.length) {
      next.innerHTML = '<p>They have the full suite. Help them finish the setup that links the apps, such as mapping courses and policies to controls, so every connection does its job.</p>';
    } else {
      var seen = {};
      var recs = [];
      if (!hasGov) {
        seen.governance = true;
        recs.push('<li><strong>' + esc(byId.governance.name) + '</strong> ' + statusPill(byId.governance) + '<span>' +
          (ids.length > 1 ? 'It\'s what connects the apps they already have: it creates the shared GOV project the apps use to tell each other what happened.'
            : 'It creates the shared GOV project every Kindo app uses to work with the others, so it comes before any second app.') + '</span></li>');
      }
      ids.forEach(function (id) {
        (D.expand[id] || []).forEach(function (x) {
          if (selected[x.to] || seen[x.to]) return;
          seen[x.to] = true;
          recs.push('<li><strong>' + esc(byId[x.to].name) + '</strong> ' + statusPill(byId[x.to]) + '<span>Because they have ' + esc(byId[id].short) + ': ' + esc(x.why) + '.</span></li>');
        });
      });
      var gained = unlock.length;
      next.innerHTML = (recs.length ? '<ul class="sx-next">' + recs.join('') + '</ul>' : '') +
        '<p class="text-steel sx-small">Adding the apps they don\'t have would open up <b>' + gained + '</b> more connection' + (gained === 1 ? '' : 's') + ' with what they already run.</p>';
    }

    // ARR
    var priced = ids.map(function (id) { return byId[id]; });
    var all = priced.length && priced.every(function (a) { return a.arr; });
    var arrEl = $('#sx-eco-arr');
    if (!priced.length) arrEl.innerHTML = '<b>—</b>';
    else if (all) {
      var lo = priced.reduce(function (n, a) { return n + a.arr.low; }, 0);
      var hi = priced.reduce(function (n, a) { return n + a.arr.high; }, 0);
      arrEl.innerHTML = '<b>' + money(lo) + '–' + money(hi) + '</b><span>combined ARR, ' + priced.length + ' app' + (priced.length === 1 ? '' : 's') + '</span>';
    } else arrEl.innerHTML = '<b>Pricing to come</b>' + pendingTag();

    var agents = priced.reduce(function (n, a) { return n + a.agents.length; }, 0);
    $('#sx-eco-count').innerHTML = '<b>' + priced.length + ' of ' + APPS.length + '</b><span>apps · ' + agents + ' agents · ' + live.length + ' live connections</span>';
  }

  $('#sx-eco-picks').addEventListener('change', function (e) {
    if (e.target.type !== 'checkbox') return;
    if (e.target.checked) selected[e.target.value] = true; else delete selected[e.target.value];
    renderEco();
  });
  $('#sx-eco-all').addEventListener('click', function () {
    APPS.forEach(function (a) { selected[a.id] = true; });
    $all('#sx-eco-picks input').forEach(function (i) { i.checked = true; });
    renderEco();
  });
  $('#sx-eco-clear').addEventListener('click', function () {
    selected = {};
    $all('#sx-eco-picks input').forEach(function (i) { i.checked = false; });
    renderEco();
  });
  renderEco();
  $('#sx-flow-total').textContent = D.flows.length;

  // ---------- Mode 3: Objections ----------
  var live = APPS.filter(function (a) { return a.status === 'live'; }).map(function (a) { return a.short; });
  var rev = APPS.filter(function (a) { return a.status !== 'live'; }).map(function (a) { return a.short; });
  function list(arr) { return arr.length > 1 ? arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1] : arr.join(''); }
  var statusSentence = (live.length ? list(live) + (live.length === 1 ? ' is' : ' are') + ' on the Atlassian Marketplace today' : '') +
    (rev.length ? (live.length ? '; ' : '') + list(rev) + (rev.length === 1 ? ' is' : ' are') + ' in Marketplace review' : '') + '.';
  $('#sx-objections').innerHTML = D.objections.map(function (o, i) {
    var a = o.a.replace('STATUS_SENTENCE', statusSentence);
    return '<details class="sx-obj"' + (i === 0 ? ' open' : '') + '><summary><span class="sx-obj__q">' + esc(o.q) + '</span></summary>' +
      '<div class="sx-obj__a"><p>' + esc(a) + '</p><p class="sx-obj__say"><span class="mono-label mono-label--amber">Say it like this</span>' + esc(o.say) + '</p></div></details>';
  }).join('');

  // ---------- Start ----------
  function fromHash() {
    var h = location.hash.replace(/^#/, '');
    var parts = h.split('/');
    if (parts[0] === 'pitch' && byId[parts[1]]) { renderPitch(parts[1]); setMode('pitch', { keepHash: true }); return; }
    setMode(parts[0] || 'pitch', { keepHash: true });
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
