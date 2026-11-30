/* Kindo Apps Help Center — small site behaviours. No dependencies. */
(function () {
  'use strict';
  var doc = document.documentElement;

  function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }
  function currentTheme() {
    var t = doc.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Theme toggle
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      doc.setAttribute('data-theme', next);
      store('kindo-theme', next);
    });
  });

  // Mobile nav
  var navBtn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); navBtn.setAttribute('aria-expanded', 'false'); } });
  }

  // Guide: mobile "On this page" toggle
  var toc = document.querySelector('.guide-toc');
  if (toc) {
    var tocBtn = toc.querySelector('.toc-toggle');
    if (tocBtn) tocBtn.addEventListener('click', function () {
      var open = toc.classList.toggle('open');
      tocBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    toc.addEventListener('click', function (e) {
      if (e.target.closest('a') && toc.classList.contains('open')) { toc.classList.remove('open'); if (tocBtn) tocBtn.setAttribute('aria-expanded', 'false'); }
    });

    // Scroll spy: highlight the section in view.
    var links = Array.prototype.slice.call(toc.querySelectorAll('nav a'));
    var targets = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
    var ticking = false;
    function spy() {
      ticking = false;
      var y = window.scrollY + 140, current = -1;
      for (var i = 0; i < targets.length; i++) { if (targets[i] && targets[i].offsetTop <= y) current = i; }
      links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

  // Home: search across guides and policies
  var finder = document.querySelector('.finder');
  if (finder && window.KINDO_SEARCH) {
    var input = finder.querySelector('input');
    var list = finder.querySelector('.finder-results');
    var data = window.KINDO_SEARCH;
    var sel = -1;
    function render(q) {
      q = q.trim().toLowerCase();
      sel = -1;
      if (!q) { list.classList.remove('open'); list.innerHTML = ''; input.setAttribute('aria-expanded', 'false'); return; }
      var terms = q.split(/\s+/);
      var hits = data.map(function (d) {
        var hay = (d.t + ' ' + d.a + ' ' + d.k).toLowerCase();
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return null;
          if (d.t.toLowerCase().indexOf(terms[i]) !== -1) score += 2; else score += 1;
        }
        if (d.k === 'section') score += 0.5;
        return { d: d, s: score };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 10);
      list.innerHTML = hits.length ? hits.map(function (h) {
        var t = h.d.t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
        return '<li role="option"><a href="' + h.d.u + '"><span>' + t + '</span><span class="where">' + h.d.a + '</span></a></li>';
      }).join('') : '<li class="none">No matches. Try an agent name, like QUORUM or HARPER.</li>';
      list.classList.add('open');
      input.setAttribute('aria-expanded', 'true');
    }
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      var items = list.querySelectorAll('a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        sel = e.key === 'ArrowDown' ? Math.min(items.length - 1, sel + 1) : Math.max(0, sel - 1);
        items.forEach(function (a, i) { a.classList.toggle('sel', i === sel); });
      } else if (e.key === 'Enter') {
        var target = items[sel] || items[0];
        if (target) { e.preventDefault(); window.location.href = target.getAttribute('href'); }
      } else if (e.key === 'Escape') { input.value = ''; render(''); }
    });
    document.addEventListener('click', function (e) { if (!finder.contains(e.target)) list.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }
})();
