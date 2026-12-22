/* Shreelekha Basavaraja Sangapur: site script.
   Content comes from the /content/*.json files, which you edit at /admin. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.dataset.page;
  var SECTIONS = ['mind', 'movement', 'bahja', 'travel'];
  var PATH = { mind: '/mind/', movement: '/movement/', bahja: '/smile/', travel: '/travel/' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(n) { return new URLSearchParams(location.search).get(n); }
  function md(s) {
    if (!s) return '';
    if (window.marked && window.marked.parse) return window.marked.parse(String(s));
    return '<p>' + esc(s).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p>';
  }
  function cssVar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join(''); var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function list(a) { return Array.isArray(a) ? a : []; }

  /* ---------- Cartoon placeholders (used whenever no photo is uploaded) ---------- */
  var TONES = { sea: 'p1', hills: 'p2', mountains: 'p3', road: 'p4', city: 'p5', desk: 'p6', chart: 'p7', person: 'pa' };
  var S = {
    p1: '<rect width="400" height="300" fill="#F6CFAE"/><circle cx="270" cy="110" r="52" fill="#FBE0C2"/><circle cx="270" cy="110" r="32" fill="#FFF3DC"/><path d="M0 175 Q200 166 400 175 V300 H0Z" fill="#C98E6F"/><g stroke="#F6D7B8" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M235 194 H305"/><path d="M248 212 H292"/><path d="M228 232 H312"/></g><g transform="translate(100 186)"><path d="M-24 0 H24 L15 11 H-15Z" fill="#4A3530"/><path d="M0 0 V-28 L17 -2Z" fill="#FFF3DC"/></g><path d="M250 300 L262 252 Q285 232 310 242 Q330 222 362 240 Q392 246 400 262 V300Z" fill="#4A3530"/><g fill="none" stroke="#6E4F45" stroke-width="2.5" stroke-linecap="round"><path d="M120 80 q7 -6 14 0 q7 -6 14 0"/><path d="M162 102 q5 -5 10 0 q5 -5 10 0"/></g>',
    p2: '<rect width="400" height="300" fill="#E4EEDD"/><circle cx="320" cy="70" r="26" fill="#FFF5DE"/><g fill="#FFFFFF" opacity=".95"><ellipse cx="90" cy="72" rx="36" ry="12"/><ellipse cx="114" cy="62" rx="22" ry="13"/></g><ellipse cx="110" cy="260" rx="240" ry="110" fill="#A7BB9D"/><ellipse cx="340" cy="290" rx="230" ry="105" fill="#7E9875"/><rect x="236" y="150" width="10" height="46" rx="3" fill="#6B5040"/><circle cx="241" cy="140" r="26" fill="#657D60"/><circle cx="224" cy="157" r="16" fill="#657D60"/><circle cx="259" cy="157" r="16" fill="#5B7457"/>',
    p3: '<rect width="400" height="300" fill="#DDE6EF"/><circle cx="80" cy="70" r="20" fill="#FFF6E6"/><path d="M-10 300 L110 110 L190 220 L260 90 L410 300Z" fill="#8FA4B8"/><path d="M110 110 L131 143 L118 138 L104 150 L94 136Z" fill="#FFFFFF"/><path d="M260 90 L285 128 L268 123 L253 136 L240 122Z" fill="#FFFFFF"/><path d="M0 300 L0 240 Q120 210 220 240 T400 230 V300Z" fill="#50657A"/>',
    p4: '<rect width="400" height="300" fill="#F8E8CC"/><circle cx="310" cy="72" r="28" fill="#FFF6E3"/><path d="M0 170 Q100 140 200 165 T400 155 V300 H0Z" fill="#E2C28E"/><path d="M0 220 Q120 190 240 215 T400 205 V300 H0Z" fill="#C99E5F"/><path d="M150 300 C170 250 230 230 250 200 C262 182 250 175 238 170" fill="none" stroke="#6B5A4E" stroke-width="26" stroke-linecap="round"/><path d="M150 300 C170 250 230 230 250 200 C262 182 250 175 238 170" fill="none" stroke="#FFF6E8" stroke-width="2.5" stroke-dasharray="8 8"/><g transform="translate(205 236) rotate(-28)"><rect x="-20" y="-11" width="40" height="16" rx="5" fill="#B65A36"/><rect x="-11" y="-21" width="22" height="12" rx="4" fill="#B65A36"/><rect x="-8" y="-19" width="16" height="7" rx="2" fill="#F8E8CC"/><circle cx="-11" cy="6" r="5" fill="#2A2522"/><circle cx="11" cy="6" r="5" fill="#2A2522"/></g>',
    p5: '<rect width="400" height="300" fill="#F2D6CC"/><circle cx="200" cy="170" r="60" fill="#FBE8DC"/><g fill="#9B5E52"><rect x="20" y="150" width="50" height="150"/><rect x="80" y="110" width="40" height="190"/><rect x="250" y="130" width="46" height="170"/><rect x="306" y="170" width="70" height="130"/></g><g fill="#7A4A40"><rect x="130" y="180" width="60" height="120"/><rect x="200" y="200" width="44" height="100"/></g><g fill="#F8D9B8"><rect x="30" y="165" width="8" height="10"/><rect x="50" y="190" width="8" height="10"/><rect x="90" y="130" width="8" height="10"/><rect x="104" y="160" width="8" height="10"/><rect x="262" y="150" width="8" height="10"/><rect x="278" y="185" width="8" height="10"/><rect x="320" y="190" width="8" height="10"/><rect x="345" y="215" width="8" height="10"/><rect x="146" y="200" width="8" height="10"/><rect x="214" y="222" width="8" height="10"/></g>',
    p6: '<rect width="400" height="300" fill="#F5EADB"/><rect x="0" y="210" width="400" height="90" fill="#E2CBAB"/><g transform="translate(90 150)"><path d="M0 60 L60 50 L60 0 L0 10Z" fill="#FFFDF9"/><path d="M60 50 L120 60 L120 10 L60 0Z" fill="#F6EFE3"/><path d="M0 60 L60 50 L120 60 L120 65 L60 55 L0 65Z" fill="#B65A36"/><g stroke="#D9C7AE" stroke-width="2"><path d="M10 22 L50 15"/><path d="M10 32 L50 25"/><path d="M10 42 L44 36"/><path d="M70 15 L110 22"/><path d="M70 25 L110 32"/></g></g><rect x="280" y="160" width="40" height="52" rx="6" fill="#9C7843"/><path d="M300 160 C290 130 270 128 266 110 C286 112 298 128 300 160 C302 124 318 112 336 108 C330 130 312 138 300 160Z" fill="#657D60"/>',
    p7: '<rect width="400" height="300" fill="#E6ECF2"/><rect x="40" y="40" width="320" height="220" rx="16" fill="#FFFDF9"/><g fill="#9DB0C2"><rect x="80" y="170" width="30" height="60" rx="4"/><rect x="130" y="140" width="30" height="90" rx="4"/><rect x="180" y="110" width="30" height="120" rx="4"/></g><path d="M236 206 C258 120 290 214 322 92" fill="none" stroke="#B65A36" stroke-width="5" stroke-linecap="round"/><circle cx="322" cy="92" r="7" fill="#B65A36"/><g fill="#50657A"><circle cx="70" cy="64" r="5"/><circle cx="88" cy="64" r="5"/><circle cx="106" cy="64" r="5"/></g>',
    pa: '<rect width="400" height="300" fill="#F0DFC0"/><circle cx="200" cy="124" r="46" fill="#C08B6E"/><path d="M152 118 Q156 66 204 68 Q252 72 250 122 Q238 94 202 96 Q170 98 152 118Z" fill="#2A2522"/><path d="M106 300 Q112 196 200 190 Q288 196 294 300Z" fill="#657D60"/><circle cx="184" cy="128" r="4" fill="#2A2522"/><circle cx="216" cy="128" r="4" fill="#2A2522"/><path d="M188 146 Q200 154 212 146" fill="none" stroke="#2A2522" stroke-width="3" stroke-linecap="round"/>'
  };
  function cartoon(tone) { var t = TONES[tone] || tone; if (!S[t]) t = 'p1'; return '<svg class="cartoon" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + S[t] + '</svg>'; }
  function ph(img, tone, cls, label, alt) {
    var lab = label ? ' data-label="' + esc(label) + '"' : '';
    var inner = img ? '<img src="' + esc(img) + '" alt="' + esc(alt || '') + '" loading="lazy">' : cartoon(tone);
    return '<div class="ph ' + (cls || '') + '"' + lab + '>' + inner + '</div>';
  }

  /* ---------- Living background ---------- */
  var PAL = { all: ['--accent', '--ink', '--f3', '--accent'], mind: ['--accent', '--f3', '--ink'], movement: ['--accent', '--ink', '--f3'], bahja: ['--accent', '--f3', '--f3'], travel: ['--accent', '--ink', '--f3'] };
  var ACC = { all: '--accent', mind: '--accent', movement: '--accent', bahja: '--accent', travel: '--accent' };
  var LINK = { all: 110, mind: 150, movement: 70, bahja: 0, travel: 120 };
  function Field(box) {
    var self = this;
    this.box = box; this.cv = $('canvas', box); this.ctx = this.cv.getContext('2d');
    this.mode = box.dataset.mode; this.pts = []; this.ripples = []; this.ptr = { x: -999, y: -999, on: false };
    this.visible = true; this.raf = null; this.t = 0;
    this.loop = function () { if (!self.visible || document.hidden) { self.raf = null; return; } self.step(); self.paint(); self.raf = requestAnimationFrame(self.loop); };
    if (window.ResizeObserver) new ResizeObserver(function () { self.resize(); }).observe(box); else window.addEventListener('resize', function () { self.resize(); });
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { self.visible = es[0].isIntersecting; self.start(); }).observe(box);
    box.addEventListener('pointermove', function (e) { var r = self.cv.getBoundingClientRect(); self.ptr.x = e.clientX - r.left; self.ptr.y = e.clientY - r.top; self.ptr.on = true; if (reduce) self.paint(); });
    box.addEventListener('pointerleave', function () { self.ptr.on = false; if (reduce) self.paint(); });
    box.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, a')) return;
      var r = self.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      self.pts.forEach(function (p) { var dx = p.x - x, dy = p.y - y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < 220) { var f = (1 - d / 220) * 5; p.vx += dx / d * f; p.vy += dy / d * f; } });
      self.ripples.push({ x: x, y: y, r: 4, a: .5 }); if (reduce) self.paint();
    });
    document.addEventListener('visibilitychange', function () { self.start(); });
    this.resize(); this.start();
  }
  Field.prototype.resize = function () {
    var w = this.box.clientWidth, h = this.box.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!w || !h) return;
    this.w = w; this.h = h; this.cv.width = w * dpr; this.cv.height = h * dpr; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(36, Math.min(120, Math.round(w * h / 9500)));
    while (this.pts.length < n) { var bx = (Math.random() - .5) * .5, by = (Math.random() - .5) * .5; this.pts.push({ x: Math.random() * w, y: Math.random() * h, vx: bx, vy: by, bx: bx, by: by, r: 1.8 + Math.random() * 2.6, c: Math.floor(Math.random() * 4), ph: Math.random() * 6.28 }); }
    this.pts.length = n;
    this.pts.forEach(function (p) { p.x = Math.min(p.x, w); p.y = Math.min(p.y, h); });
    this.colors(); if (reduce || !this.raf) this.paint();
  };
  Field.prototype.colors = function () { var cs = getComputedStyle(this.box), v = function (n) { return rgb(cs.getPropertyValue(n).trim() || '#888888'); }; this.cols = PAL[this.mode].map(v); this.ink = v('--ink'); this.acc = v(ACC[this.mode]); };
  Field.prototype.setMode = function (m) { this.mode = m; this.colors(); if (reduce) this.paint(); };
  Field.prototype.start = function () { if (reduce) { this.paint(); return; } if (!this.raf && this.visible) this.raf = requestAnimationFrame(this.loop); };
  Field.prototype.step = function () {
    var w = this.w, h = this.h, m = this.mode, t = (this.t += 16), ptr = this.ptr;
    this.pts.forEach(function (p) {
      var tbx = p.bx + (m === 'movement' ? .8 : 0);
      p.vx += (tbx - p.vx) * .03; p.vy += (p.by - p.vy) * .03;
      if (m === 'movement') p.vy += Math.sin(p.x * .012 + t * .0012 + p.ph) * .06;
      if (ptr.on) { var dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy; if (d2 < 19600) { var d = Math.sqrt(d2) || 1, f = (1 - d / 140) * .7; p.vx += dx / d * f; p.vy += dy / d * f; } }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10; if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
    });
    this.ripples = this.ripples.filter(function (r) { r.r += 5; r.a *= .94; return r.a > .02; });
  };
  Field.prototype.paint = function () {
    if (!this.w || !this.cols) return;
    var c = this.ctx, pts = this.pts, m = this.mode, t = this.t, ink = this.ink, acc = this.acc, cols = this.cols, ptr = this.ptr, link = LINK[m], la = m === 'mind' ? .32 : .2;
    c.clearRect(0, 0, this.w, this.h); c.lineWidth = 1;
    if (link) for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
      var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
      if (d2 < link * link) { c.strokeStyle = rgba(ink, (1 - Math.sqrt(d2) / link) * la); c.beginPath(); c.moveTo(pts[i].x, pts[i].y); c.lineTo(pts[j].x, pts[j].y); c.stroke(); }
    }
    if (ptr.on && m !== 'bahja') pts.forEach(function (p) { var dx = p.x - ptr.x, dy = p.y - ptr.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 180) { c.strokeStyle = rgba(acc, (1 - d / 180) * .55); c.beginPath(); c.moveTo(ptr.x, ptr.y); c.lineTo(p.x, p.y); c.stroke(); } });
    pts.forEach(function (p) {
      var col = cols[p.c % cols.length], r = p.r, a = .85;
      if (m === 'bahja') { var s = .5 + .5 * Math.sin(t * .003 + p.ph); r = p.r * (.6 + 1.1 * s); a = .3 + .65 * s; if (ptr.on) { var dx = p.x - ptr.x, dy = p.y - ptr.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 160) { r *= 1 + (1 - d / 160) * 1.4; a = Math.min(1, a + .3); } } }
      c.fillStyle = rgba(col, a); c.beginPath(); c.arc(p.x, p.y, r, 0, 6.2832); c.fill();
    });
    this.ripples.forEach(function (rp) { c.strokeStyle = rgba(acc, rp.a); c.lineWidth = 2; c.beginPath(); c.arc(rp.x, rp.y, rp.r, 0, 6.2832); c.stroke(); });
  };
  var fields = [];
  function startFields() { fields = $$('.field-box').map(function (b) { return new Field(b); }); }

  /* ---------- Shared pieces ---------- */
  function pageHead(mode, title, lede, extra) {
    return '<header class="page-head field-box" data-mode="' + mode + '"><canvas aria-hidden="true"></canvas><div class="page-fade"></div><div class="page-copy"><h1>' + esc(title) + (extra || '') + '</h1>' + (lede ? '<p class="lede">' + esc(lede) + '</p>' : '') + '</div></header>';
  }
  var BACK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function backHref() { return page === 'trip' ? '/travel/' : page === 'post' ? (qs('from') === 'movement' ? '/movement/' : '/mind/') : '/'; }
  function header(site, current) {
    var s = site.sections;
    return '<div class="wrap">' + (page === 'home' ? '' : '<a class="hd-back" id="hdBack" href="' + backHref() + '">' + BACK_SVG + '<span>Back</span></a>') +
      '<a class="brand" href="/"><img src="/assets/logo-180.png" alt="" width="30" height="30"><span>' + esc(site.short || site.name) + '</span></a>' +
      '<nav class="nav" id="siteNav" aria-label="Main">' + SECTIONS.map(function (k) { return '<a href="' + PATH[k] + '"' + (k === current ? ' aria-current="page"' : '') + '>' + esc(s[k].label) + '</a>'; }).join('') +
      (site.email ? '<a href="mailto:' + esc(site.email) + '">Contact</a>' : '') + '</nav>' +
      '<button class="theme" id="themeBtn" aria-pressed="false" aria-label="Dark mode"><span class="track"><span class="knob"></span></span><span class="tlabel">Light</span></button>' +
      '<button class="hd-menu" id="hdMenu" aria-expanded="false" aria-controls="siteNav"><span class="hd-bars" aria-hidden="true"><i></i><i></i></span><span class="hd-ml">Menu</span></button></div>';
  }
  function bindHeader() {
    var btn = $('#hdMenu'), back = $('#hdBack');
    function open(on) { root.classList.toggle('menu-open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); $('.hd-ml', btn).textContent = on ? 'Close' : 'Menu'; }
    btn.addEventListener('click', function () { open(!root.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    $('#siteNav').addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
    // Back returns to where you came from on this site; arriving from elsewhere, it goes one level up
    if (back) back.addEventListener('click', function (e) { var r = document.referrer; if (r && r.indexOf(location.origin) === 0 && history.length > 1) { e.preventDefault(); history.back(); } });
  }
  function footer(site) {
    var links = [['Instagram', site.instagram], ['GitHub', site.github], ['LinkedIn', site.linkedin]].filter(function (l) { return l[1]; });
    return '<div class="wrap"><div><p class="big">Let’s talk.</p><p>' + (site.email ? '<a href="mailto:' + esc(site.email) + '">' + esc(site.email) + '</a>' : '') + '</p></div><div class="links">' +
      links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div></div>';
  }
  function bindTheme() {
    var btn = $('#themeBtn');
    function sync() { var dark = root.getAttribute('data-theme') === 'dark'; btn.setAttribute('aria-pressed', dark ? 'true' : 'false'); $('.tlabel', btn).textContent = dark ? 'Dark' : 'Light'; fields.forEach(function (f) { f.colors(); if (reduce) f.paint(); }); }
    btn.addEventListener('click', function () { var n = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', n); try { localStorage.setItem('theme', n); } catch (e) {} sync(); });
    sync();
  }
  // Accordions and flip cards work anywhere on the site
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.tl-btn');
    if (b) { var open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', open ? 'false' : 'true'); b.nextElementSibling.hidden = open; b.parentNode.classList.toggle('open', !open); return; }
    var f = e.target.closest('.flip');
    if (f) f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
  function timeline(items, labelKey) {
    return '<ol class="timeline">' + list(items).map(function (d, i) {
      var open = i === 0;
      return '<li' + (open ? ' class="open"' : '') + '><button class="tl-btn" aria-expanded="' + open + '"><span class="yr">' + esc(d[labelKey]) + '</span><span class="tt">' + esc(d.title) + '</span><span class="pm" aria-hidden="true"></span></button><div class="tl-body"' + (open ? '' : ' hidden') + '>' + md(d.details) + '</div></li>';
    }).join('') + '</ol>';
  }
  function tabs(container, onPick) {
    var btns = $$('.tab', container);
    btns.forEach(function (b) { b.addEventListener('click', function () { btns.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); }); onPick(b.dataset.v); }); });
  }

  /* Lightbox for photo series */
  var lb = null;
  function lightbox(photos, title, start, opener) {
    if (!lb) {
      document.body.insertAdjacentHTML('beforeend', '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><div class="lb-frame"><div id="lbImg"></div><div class="lb-bar"><p><span id="lbTitle"></span><br><small id="lbCount"></small></p><div class="lb-ctrl"><button id="lbPrev">Previous</button><button id="lbNext">Next</button><button id="lbClose">Close</button></div></div></div></div>');
      lb = { el: $('#lightbox'), i: 0, photos: [], opener: null };
      var close = function () { lb.el.classList.remove('open'); if (lb.opener) lb.opener.focus(); };
      var step = function (d) { var n = lb.photos.length; lb.i = (lb.i + d + n) % n; paint(); };
      lb.close = close; lb.step = step;
      $('#lbPrev').addEventListener('click', function () { step(-1); });
      $('#lbNext').addEventListener('click', function () { step(1); });
      $('#lbClose').addEventListener('click', close);
      lb.el.addEventListener('click', function (e) { if (e.target === lb.el) close(); });
      document.addEventListener('keydown', function (e) { if (!lb.el.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    }
    function paint() {
      var p = lb.photos[lb.i];
      $('#lbImg').innerHTML = ph(p.image, p.tone, 'lb-img', '', p.caption || title);
      $('#lbTitle').textContent = p.caption || title;
      $('#lbCount').textContent = 'Photo ' + (lb.i + 1) + ' of ' + lb.photos.length;
    }
    lb.photos = photos; lb.i = start || 0; lb.opener = opener; paint();
    lb.el.classList.add('open'); $('#lbNext').focus();
  }

  /* ======================= HOME (after latentelight.com: one evening, told as a story, around a lotus lit from inside) ======================= */
  // big italic headings: lines split with "|"; a swash script capital opens the first line when asked
  function ltTitle(tag, text, cls, sw) {
    var lines = String(text || '').split('|');
    return '<' + tag + ' class="lt-h ' + (cls || '') + '" aria-label="' + esc(lines.join(' ')) + '">' + lines.map(function (l, i) {
      var inner = sw && i === 0 && l ? '<span class="lt-sw">' + esc(l.charAt(0)) + '</span>' + esc(l.slice(1)) : esc(l);
      return '<span class="lt-ln l' + (i + 1) + '" aria-hidden="true"><span>' + inner + '</span></span>';
    }).join('') + '</' + tag + '>';
  }
  function ltPara(t, cls) { return '<p class="lt-p ' + (cls || '') + '">' + esc(t) + '</p>'; }
  function ltPh(src, alt, label) { return src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy">' : '<span class="lt-ph" aria-hidden="true"><span>' + esc(label || 'Photo') + '</span></span>'; }
  // a lotus drawn in fine light lines (after line-art lotuses); every petal is lines that follow its shape, lit from inside
  function lotus(id) {
    var R = function (n) { return Math.round(n * 10) / 10; };
    function petal(bx, by, L, W, ang, curl, fold, n) {
      var ca = Math.cos(ang * Math.PI / 180), sa = Math.sin(ang * Math.PI / 180);
      function pt(t, s) {
        var h = W * Math.pow(Math.sin(Math.PI * Math.pow(t, .78)), .9), x = curl * L * t * t + (s + fold * (1 - s * s) * Math.sin(Math.PI * t)) * h, y = -L * t;
        return R(bx + x * ca - y * sa) + ' ' + R(by + x * sa + y * ca);
      }
      function line(s, a, b, k) { var d = []; for (var i = 0; i <= k; i++) d.push(pt(a + (b - a) * i / k, s)); return d; }
      var left = line(-1, 0, 1, 40), right = line(1, 1, 0, 40), inner = '';
      for (var j = 1; j <= n; j++) { var s = -1 + 2 * j / (n + 1); inner += 'M' + line(s, .03, .985 - .05 * Math.abs(s), 36).join('L'); }
      return '<path class="lo-p" d="M' + left.join('L') + 'L' + right.join('L') + 'Z"/><path class="lo-l" d="' + inner + '"/>';
    }
    function flower(cx, cy, k, list) { return list.map(function (p) { return petal(cx + (p[6] || 0) * k, cy + (p[7] || 0) * k, p[0] * k, p[1] * k, p[2], p[3], p[4], p[5]); }).join(''); }
    function stem(d) { return '<path class="lo-st" d="' + d + '"/>'; }
    // [length, width, angle, curl, fold, lines, dx, dy]
    var BLOOM = [
      [150, 30, -40, -.05, .3, 9], [165, 30, -14, .02, .2, 9], [160, 30, 14, -.02, -.2, 9], [148, 30, 40, .05, -.3, 9],
      [150, 40, -84, .22, .6, 11, 0, 4], [150, 40, 84, -.22, -.6, 11, 0, 4],
      [140, 36, -62, -.1, .5, 10, 0, 2], [150, 38, -28, -.04, .4, 10, 0, 2], [158, 36, 0, 0, .15, 10, 0, 2], [150, 38, 28, .04, -.4, 10, 0, 2], [140, 36, 62, .1, -.5, 10, 0, 2],
      [130, 37, -50, .12, .6, 11, 0, 10], [126, 38, -18, .04, .3, 11, 0, 12], [126, 38, 18, -.04, -.3, 11, 0, 12], [130, 37, 50, -.12, -.6, 11, 0, 10]
    ];
    var BUD = [[60, 15, -26, .1, .5, 6], [60, 15, 26, -.1, -.5, 6], [70, 14, 0, 0, .1, 6], [58, 17, -12, .04, .4, 7, 0, 3], [58, 17, 12, -.04, -.4, 7, 0, 3]];
    return '<defs><radialGradient id="' + id + 'G"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".9"/><stop offset=".35" stop-color="#E89A55" stop-opacity=".35"/><stop offset="1" stop-color="#E89A55" stop-opacity="0"/></radialGradient></defs>' +
      '<circle class="lo-halo" cx="200" cy="160" r="230" fill="url(#' + id + 'G)"/>' +
      stem('M343 120 C 338 200, 300 300, 300 470 M348 120 C 343 202, 306 300, 306 470') + flower(346, 122, 1, BUD) +
      stem('M196 222 C 190 300, 214 360, 206 470 M204 222 C 198 300, 222 360, 214 470') + flower(200, 215, 1, BLOOM) +
      '<circle class="lo-core" cx="200" cy="150" r="150" fill="url(#' + id + 'G)"/>';
  }
  var LT_ICON = {
    mind: '<path d="M12 4 a8 8 0 0 0 0 16 M12 4 a8 8 0 0 1 0 16 M5 9 h14 M5 15 h14" />',
    movement: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4 v2 M12 18 v2 M4 12 h2 M18 12 h2"/>',
    bahja: '<rect x="3.5" y="7" width="17" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M9 7 l1.5 -2.5 h3 L15 7"/>',
    travel: '<path d="M12 21 C8 16 6 13 6 10 a6 6 0 0 1 12 0 c0 3 -2 6 -6 11Z"/><circle cx="12" cy="10" r="2"/>'
  };
  // what you see through each open door (line drawings, 100 x 140)
  var ROOM_ART = {
    mind: '<path d="M0 140 L20 112 H80 L100 140 M20 112 V40 M80 112 V40" opacity=".45"/><path d="M26 90 H74 M31 90 V112 M69 90 V112"/><path d="M36 90 Q43 85 50 89 Q57 85 64 90"/><path d="M50 89 V85"/><path d="M64 90 V70 M57 70 H71 L67 61 H61 Z"/><path d="M64 74 L58 82" opacity=".5"/>',
    movement: '<path d="M0 140 L20 112 H80 L100 140 M20 112 V40 M80 112 V40" opacity=".45"/><path d="M30 104 H70 L76 112 H24 Z"/><circle cx="50" cy="61" r="4"/><path d="M46 68 H54 M50 65 V86 M47 68 L40 57 L50 46 M53 68 L60 57 L50 46 M50 86 V104 M50 86 L41 91 L49 96"/>',
    bahja: '<path d="M0 140 L20 112 H80 L100 140 M20 112 V40 M80 112 V40" opacity=".45"/><path d="M14 56 Q50 70 86 56"/><rect x="22" y="60" width="14" height="17" transform="rotate(-6 29 60)"/><rect x="43" y="64" width="14" height="17"/><rect x="64" y="60" width="14" height="17" transform="rotate(6 71 60)"/><path d="M38 104 H62 V94 H56 L54 90 H46 L44 94 H38 Z"/><circle cx="50" cy="99" r="3"/>',
    travel: '<path d="M8 94 H92"/><path d="M8 94 Q24 80 40 94 M60 94 Q76 82 92 94" opacity=".7"/><circle cx="50" cy="80" r="8"/><path d="M40 140 L49 94 M60 140 L51 94 M50 132 V124 M50 116 V110 M50 104 V100"/>'
  };
  var LT_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 a8 8 0 1 0 5 12 a6.5 6.5 0 0 1 -5 -12Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  var LT_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="currentColor"/><path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20M6.3 6.3l1.8 1.8M15.9 15.9l1.8 1.8M6.3 17.7l1.8-1.8M15.9 8.1l1.8-1.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  var LT_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5 L13.6 10.4 L19 12 L13.6 13.6 L12 19 L10.4 13.6 L5 12 L10.4 10.4Z" fill="currentColor"/></svg>';

  function renderHome(site, d) {
    var s = site.sections, h = d.hero || {}, ch = list(d.chapters), sit = d.sit || {}, ab = d.about || {}, rm = d.rooms || {}, ev = d.evenings || {}, fin = d.final || {};
    var mail = site.email ? 'mailto:' + esc(site.email) : '#';
    var chap = function (c, i) {
      return '<div class="lt-block lt-chap" data-i="' + (i + 1) + '"><span class="lt-lbl">' + esc(c.label) + '</span>' + ltTitle('h2', c.title, 'lt-h56') + ltPara(c.text, 'lt-ind') +
        '<span class="lt-foot"><span>' + ('0' + (i + 1)).slice(-2) + '</span><span>' + esc(c.foot) + '</span></span></div>';
    };
    var slides = ev.show === false ? [] : list(ev.items);
    $('#main').innerHTML =
      '<div class="lt-loader" id="ltLoader" aria-hidden="true"><span class="lt-logo">' + esc(site.short || site.name) + '</span><i><b id="ltBar"></b></i><span class="lt-pct" id="ltPct">0%</span></div>' +
      // 1. the evening: hero, then three chapters while the view moves over the lotus
      '<section class="lt-stage-wrap" id="ltStage"><div class="lt-stage">' +
        '<div class="lt-scene" aria-hidden="true"><div class="lt-wall"></div><div class="lt-floor"></div><svg class="lt-lotus" id="ltLotus"><g id="ltCam">' + lotus('loA') + '</g></svg></div>' +
        '<div class="lt-block lt-hero" data-i="0">' + ltTitle('h1', h.title, 'lt-hero-h', true) + '<span class="lt-lbl lt-bl">' + esc(h.label) + '</span>' + ltPara(h.text, 'lt-ind lt-hero-p') + '</div>' +
        ch.map(chap).join('') +
        '<span class="lt-clock" id="ltClock" aria-hidden="true">18:00</span>' +
        '<a class="lt-explore" href="#ltRooms"><span>Explore</span></a>' +
      '</div></section>' +
      // 2. come in, sit with me (was: how the pieces come together)
      '<section class="lt-sit" data-lt><div class="lt-sit-art"><svg class="lt-lotus lt-lotus-sm" viewBox="20 20 380 450" aria-hidden="true">' + lotus('loB') + '</svg>' +
        '</div>' +
        '<div class="lt-time" aria-hidden="true"><span>' + LT_SUN + '</span><i></i><span>' + LT_STAR + '</span><i></i><span class="on">' + LT_MOON + '</span><em>' + esc(sit.time || 'By evening') + '</em></div>' +
        '<div class="lt-sit-copy">' + ltTitle('h2', sit.title, 'lt-h56') + ltPara(sit.text, 'lt-ind') + '</div></section>' +
      // 3. about me (was: it started as we were about to leave), on cream
      '<section class="lt-cream"><div class="lt-about" data-lt>' + ltTitle('h2', ab.title, 'lt-h124 lt-about-h', true) +
        '<div class="lt-quote"><span class="lt-q" aria-hidden="true">“</span>' + ltPara(ab.quote) + '<span class="lt-who"><span class="lt-av">' + ltPh(ab.avatar, site.name, '') + '</span><span><b>' + esc(site.short || site.name) + '</b><small>' + esc(ab.role) + '</small></span></span></div>' +
        '<figure class="lt-img lt-img-big">' + ltPh(ab.photo1, 'Shreelekha', 'Photo coming soon') + '</figure><figure class="lt-img lt-img-sm">' + ltPh(ab.photo2, '', 'Photo') + '</figure>' +
        '<div class="lt-proc"><span class="lt-lbl">' + esc(ab.label || 'Now') + '</span><div>' + list(ab.text).map(function (t) { return ltPara(t); }).join('') + '<a class="lt-link" href="/mind/">' + esc(ab.link || 'More in Mind') + ' <span aria-hidden="true">↗</span></a></div></div></div>' +
        '<figure class="lt-wide">' + ltPh(ab.wide, '', 'A wide photo of you, coming soon') + '</figure></section>' +
      // 4. four rooms (was: the same idea in five forms): cards slide sideways as you scroll
      '<section class="lt-rooms" id="ltRooms"><div class="lt-rooms-pin"><div class="lt-rooms-track" id="ltTrack">' +
        '<div class="lt-rooms-intro" data-lt><span class="lt-lbl">' + esc(rm.label || 'Rooms') + '</span>' + ltTitle('h2', rm.title, 'lt-h56') + ltPara(rm.text, 'lt-ind') + '<a class="lt-link" href="' + mail + '">' + esc(rm.link || 'Say hello') + ' <span aria-hidden="true">↗</span></a></div>' +
        SECTIONS.map(function (k, i) { return '<a class="lt-card" href="' + PATH[k] + '"><span class="lt-door" aria-hidden="true"><svg class="lt-door-in" viewBox="0 0 100 140"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">' + ROOM_ART[k] + '</g></svg><span class="lt-leaf"><i></i></span></span>' +
          '<span class="lt-card-t"><small>Room ' + ('0' + (i + 1)).slice(-2) + '</small><b>' + esc(s[k].label) + '</b><em>' + esc(s[k].picker) + '</em></span></a>'; }).join('') +
      '</div></div></section>' +
      // 5. evenings worth keeping (was: other people's evenings): heading drifts, then a small slider
      (ev.show === false ? '' : '<section class="lt-ev" id="ltEv"><div class="lt-ev-head" id="ltEvHead" data-lt>' + ltTitle('h2', ev.title, 'lt-h124', true) + '</div>' +
        (slides.length ? '<div class="lt-slider" data-lt><figure class="lt-sl-img">' + slides.map(function (x, i) { return '<span class="lt-sl-f' + (i ? '' : ' on') + '">' + ltPh(x.image, x.title, 'Photo') + '</span>'; }).join('') + '</figure>' +
          '<div class="lt-sl-thumbs">' + slides.map(function (x, i) { return '<button class="' + (i ? '' : 'on') + '" data-go="' + i + '" aria-label="Story ' + (i + 1) + '">' + ltPh(x.image, '', '') + '</button>'; }).join('') + '</div>' +
          '<div class="lt-sl-copy"><span class="lt-lbl">' + esc(ev.label || 'Story') + '</span><div class="lt-sl-txt" id="ltSlTxt"></div><div class="lt-sl-nav"><span class="lt-sl-n" id="ltSlN">01</span><i></i><span>' + ('0' + slides.length).slice(-2) + '</span><button data-step="-1" aria-label="Previous">←</button><button data-step="1" aria-label="Next">→</button></div></div></div>' : '') + '</section>') +
      // 6. found a place for yourself? and the footer
      '<section class="lt-final" id="ltFinal"><div class="lt-final-bg" id="ltFinalBg">' + ltPh(fin.photo, '', '') + '</div><div class="lt-final-in" data-lt>' + ltTitle('h2', fin.title, 'lt-h124', true) + ltPara(fin.text, 'lt-final-p') +
        '<a class="lt-circle" href="' + mail + '"><span>' + esc(fin.button || 'Say hello') + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 L17 7 M9 7 h8 v8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></a></div></section>' +
      '<section class="lt-feats">' + SECTIONS.map(function (k) { return '<a class="lt-feat" href="' + PATH[k] + '" data-lt><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">' + LT_ICON[k] + '</g></svg><b>' + esc(s[k].label) + '</b><span>' + esc(s[k].blurb) + '</span></a>'; }).join('') + '</section>' +
      '<footer class="lt-footer"><div class="lt-fcols"><div><b>Pages</b>' + SECTIONS.map(function (k) { return '<a href="' + PATH[k] + '">' + esc(s[k].label) + '</a>'; }).join('') + '</div>' +
        '<div><b>Elsewhere</b>' + [['Instagram', site.instagram], ['GitHub', site.github], ['LinkedIn', site.linkedin]].filter(function (l) { return l[1]; }).map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div>' +
        '<div class="lt-letter"><b>' + esc(fin.letter_title || 'Write to me') + '</b><p>' + esc(fin.letter_text || '') + '</p>' + (site.email ? '<a class="lt-mail" href="' + mail + '">' + esc(site.email) + ' <span aria-hidden="true">→</span></a>' : '') + '</div>' +
        '<a class="lt-top" href="#" aria-label="Back to top">↑</a></div>' +
        '<div class="lt-fbar"><span class="lt-logo">' + esc(site.short || site.name) + '</span><span>' + esc(fin.small || '') + '</span><span>© ' + new Date().getFullYear() + ' ' + esc(site.name) + '</span></div></footer>';

    // loader: count to 100 while the fonts arrive, then lift
    var loader = $('#ltLoader'), bar = $('#ltBar'), pct = $('#ltPct'), t0 = performance.now(), fontsOk = false;
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { fontsOk = true; });
    setTimeout(function () { fontsOk = true; }, 2500); // never wait on fonts for more than a moment
    (function count(now) {
      var p = Math.min((now - t0) / (reduce ? 1 : 1300), fontsOk ? 1 : .9);
      bar.style.transform = 'scaleX(' + p.toFixed(3) + ')'; pct.textContent = Math.round(p * 100) + '%';
      if (p < 1) requestAnimationFrame(count); else { loader.classList.add('out'); root.classList.add('lt-on'); setTimeout(function () { loader.remove(); }, 900); }
    })(t0);

    // scroll story
    var stage = $('#ltStage'), clock = $('#ltClock'), cam = $('#ltCam'), blocks = $$('.lt-block', stage), track = $('#ltTrack'), rooms = $('#ltRooms'), evHead = $('#ltEvHead'), ev2 = $('#ltEv'), finBg = $('#ltFinalBg'), finS = $('#ltFinal'), cream = $('.lt-cream');
    // camera over the lotus: [progress, zoom, lotus x, lotus y, screen x, screen y]; progress is in screen heights, one stop per chapter
    var CAM = [[0, 1, 200, 150, .66, .42], [.3, 1, 200, 150, .66, .42], [1.2, 2.5, 105, 200, .68, .5], [2.2, 4, 346, 100, .76, .5], [3.2, 1.3, 215, 160, .68, .46], [3.8, 1.3, 215, 160, .68, .46]];
    var CAM_M = [[0, .92, 200, 160, .5, .76], [.3, .92, 200, 160, .5, .76], [1.2, 2.3, 105, 200, .62, .66], [2.2, 3, 346, 100, .6, .7], [3.2, 1.1, 210, 160, .5, .66], [3.8, 1.1, 210, 160, .5, .66]];
    var WIN = [[-1, .55], [.95, 1.45], [1.95, 2.45], [2.95, 4]], STOPS = [0, 1.2, 2.2, 3.2, 3.8]; // four steps from the hello to the end
    var ease = function (t) { return t * t * (3 - 2 * t); }, clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    function at(K, P) { for (var i = 1; i < K.length; i++) if (P <= K[i][0]) { var a = K[i - 1], b = K[i], t = ease(clamp((P - a[0]) / (b[0] - a[0]))); return a.slice(1).map(function (v, n) { return v + (b[n + 1] - v) * t; }); } return K[K.length - 1].slice(1); }
    function fit() { rooms.style.height = (track.scrollWidth - innerWidth + innerHeight) + 'px'; }
    function frame() {
      var vh = innerHeight, P = Math.max(0, -stage.getBoundingClientRect().top / vh), hp = clamp((P - .12) / 1.03); hp = hp * hp * (3 - 2 * hp);
      var mins = Math.round(hp * 240), hh = 18 + Math.floor(mins / 60), mm = mins % 60;
      clock.textContent = hh + ':' + ('0' + mm).slice(-2);
      stage.style.setProperty('--glow', (.18 + .82 * hp).toFixed(3));
      var W = innerWidth, small = W < 700, k = at(small ? CAM_M : CAM, P), z = (small ? W / 420 : Math.min(vh / 470, W / 700)) * k[0];
      cam.setAttribute('transform', 'translate(' + (k[3] * W - k[1] * z).toFixed(1) + ' ' + (k[4] * vh - k[2] * z).toFixed(1) + ') scale(' + z.toFixed(4) + ')'); // drawn as vectors, so it stays sharp up close
      blocks.forEach(function (b) { var w = WIN[+b.dataset.i], v = Math.min(clamp((P - (w[0] - .2)) / .2), clamp(((w[1] + .2) - P) / .2)); b.style.opacity = v.toFixed(3); b.style.setProperty('--v', v.toFixed(3)); b.classList.toggle('live', v > .5); });
      var r = rooms.getBoundingClientRect(), span = rooms.offsetHeight - vh; track.style.transform = 'translate3d(' + (-clamp(-r.top / Math.max(span, 1)) * (track.scrollWidth - innerWidth)).toFixed(1) + 'px,0,0)';
      if (ev2) { var e = ev2.getBoundingClientRect(); evHead.style.transform = 'translate3d(' + ((1 - clamp((vh - e.top) / (vh * 1.1))) * 45).toFixed(2) + 'vw,0,0)'; }
      var f = finS.getBoundingClientRect(); finBg.style.transform = 'scale(' + (1 + .18 * clamp(f.top / vh + .2)).toFixed(3) + ')';
      var c = cream.getBoundingClientRect(); root.classList.toggle('lt-light', c.top < 40 && c.bottom > 40); // header turns dark over the cream part
      root.classList.toggle('hd-solid', stage.getBoundingClientRect().bottom < 80);
    }
    var ticking = false;
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; frame(); }); } }
    fit(); frame();
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', function () { fit(); frame(); });
    if (document.fonts) document.fonts.ready.then(function () { fit(); frame(); });

    // one gesture, one chapter (as on latentelight.com); the keyboard and scrollbar still scroll freely
    var lock = 0, last = STOPS[STOPS.length - 1], touchY = null, fired = false;
    function stageP() { return -stage.getBoundingClientRect().top / innerHeight; }
    function owns(dir) { var P = stageP(); return P > -.01 && P < last + .01 && !(dir > 0 && P >= last - .01) && !(dir < 0 && P <= .01); }
    function go(dir) {
      var now = performance.now(); if (now < lock) return;
      var P = stageP(), i = dir > 0 ? STOPS.findIndex(function (v) { return v > P + .02; }) : STOPS.length - 1 - STOPS.slice().reverse().findIndex(function (v) { return v < P - .02; });
      var y0 = scrollY, y1 = stage.getBoundingClientRect().top + scrollY + STOPS[i] * innerHeight, dur = 1400; lock = now + dur + 450; // the pause lets the words arrive
      (function glide(t) { var f = clamp((t - now) / dur); scrollTo(0, y0 + (y1 - y0) * ease(f)); if (f < 1) requestAnimationFrame(glide); })(now);
    }
    if (!reduce) {
      addEventListener('wheel', function (e) { if (e.ctrlKey || Math.abs(e.deltaY) < 2) return; var dir = e.deltaY > 0 ? 1 : -1; if (!owns(dir)) return; e.preventDefault(); go(dir); }, { passive: false });
      addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; fired = false; }, { passive: true });
      addEventListener('touchmove', function (e) { if (touchY === null) return; var dy = touchY - e.touches[0].clientY, dir = dy > 0 ? 1 : -1; if (!dy || !owns(dir)) return; e.preventDefault(); if (!fired && Math.abs(dy) > 30) { fired = true; go(dir); } }, { passive: false });
    }

    // evenings slider
    if (slides.length) {
      var cur = 0, txt = $('#ltSlTxt');
      var show = function (i) {
        cur = (i + slides.length) % slides.length; var x = slides[cur];
        $$('.lt-sl-f').forEach(function (f, j) { f.classList.toggle('on', j === cur); }); $$('.lt-sl-thumbs button').forEach(function (b, j) { b.classList.toggle('on', j === cur); });
        txt.innerHTML = ltTitle('h3', x.title, 'lt-h56') + ltPara(x.text, 'lt-ind') + (x.quote ? ltPara('“' + x.quote + '”', 'lt-ind') : '') + (x.by ? '<p class="lt-by">' + esc(x.by) + '</p>' : '');
        $('#ltSlN').textContent = ('0' + (cur + 1)).slice(-2);
      };
      $('.lt-slider').addEventListener('click', function (e) { var b = e.target.closest('[data-go],[data-step]'); if (!b) return; show(b.dataset.go !== undefined ? +b.dataset.go : cur + +b.dataset.step); });
      show(0);
    }

    // reveals
    var rv = $$('[data-lt]');
    if (reduce || !window.IntersectionObserver) rv.forEach(function (el) { el.classList.add('in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -15% 0px' }); rv.forEach(function (el) { io.observe(el); }); }
  }

  /* ======================= MIND ======================= */
  var TYPE_NAMES = { project: 'Project', writing: 'Writing', video: 'Video', course: 'Course', certificate: 'Certificate' };
  /* ---------- Letter helpers: per-letter spans for the blur-in reveal and the rolling hover ---------- */
  function letters(s) {
    var a = Array.from(String(s || '')), n = Math.max(a.length - 1, 1);
    // letters sit inside word wrappers so a line never breaks in the middle of a word
    return '<span class="w">' + a.map(function (ch, i) { return ch === ' ' ? '</span> <span class="w">' : '<span class="c" style="--i:' + i + ';--d:' + (i / n).toFixed(3) + '"><span data-c="' + esc(ch) + '">' + esc(ch) + '</span></span>'; }).join('') + '</span>';
  }
  function roll(s) { return '<span class="roll"><span class="sr">' + esc(s) + '</span><span aria-hidden="true">' + letters(s) + '</span></span>'; }
  var DOTS = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  function gridLines() { return '<div class="m-lines" aria-hidden="true">' + new Array(13).join('<span></span>') + '</div>'; }

  /* ======================= MIND PAGE (four sections: Thoughts, Work, Articles, Life) ======================= */
  var MIND_SECTIONS = [['thoughts', 'Thoughts'], ['work', 'Work'], ['articles', 'Articles'], ['life', 'Life']];
  var TYPE_SECTION = { project: 'work', writing: 'articles', video: 'articles', course: 'life', certificate: 'work' };
  function mindSection(x) { return x.section || TYPE_SECTION[x.type] || 'thoughts'; }
  function mindHref(x) { return (x.body || x.video_url) ? '/post/?from=mind&id=' + encodeURIComponent(x.id) : (x.link || ''); }
  function renderMind(site, d) {
    var c = d.current || {}, lib = list(d.library), NAME = {};
    MIND_SECTIONS.forEach(function (s) { NAME[s[0]] = s[1]; });
    var start = MIND_SECTIONS.filter(function (s) { return s[0] === qs('s'); })[0] ? qs('s') : 'thoughts';
    $('#main').innerHTML = gridLines() + '<div class="m-wrap">' +
      '<header class="m-hero"><div><h1 class="m-title rv">' + letters(site.sections.mind.label) + '</h1>' +
        '<p class="m-sub">' + esc(c.title || site.sections.mind.picker) + '</p><p class="m-desc">' + esc(d.intro) + '</p></div>' +
        '<div class="m-portrait">' + (c.image ? '<img src="' + esc(c.image) + '" alt="">' : '') + '</div></header>' +
      '<div class="m-body-grid"><nav class="m-tabs" role="tablist" aria-label="Sections">' + MIND_SECTIONS.map(function (s) {
          return '<button class="m-tab" role="tab" aria-selected="' + (s[0] === start) + '" data-v="' + s[0] + '">' + roll(s[1]) + DOTS + '</button>';
        }).join('') + '</nav>' +
        '<ul class="m-list" id="mList">' + lib.map(function (x) {
          var href = mindHref(x), sec = mindSection(x);
          var inner = '<span class="m-thumb">' + (x.image ? '<img src="' + esc(x.image) + '" alt="" loading="lazy">' : '<span class="m-thumb-t">' + esc(x.title) + '</span>') + (x.type === 'video' ? '<span class="play" aria-hidden="true"></span>' : '') + '</span>' +
            '<span class="m-txt"><span class="m-date">' + esc(x.meta || '') + '</span><span class="m-t">' + esc(x.title) + '</span>' + (x.summary ? '<span class="m-sum">' + esc(x.summary) + '</span>' : '') + '<span class="m-cat">' + esc(NAME[sec]) + '</span></span>';
          return '<li data-s="' + sec + '">' + (href ? '<a class="m-row" href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>' : '<div class="m-row">' + inner + '</div>') + '</li>';
        }).join('') + '<li class="m-empty" hidden>Nothing here yet.</li></ul></div>' +
      '<section class="m-touch"><a class="m-touch-link" href="mailto:' + esc(site.email) + '">' + roll('Get in Touch') + '</a><p>Questions, collaborations, or just to say hello.</p></section></div>';

    var listEl = $('#mList');
    function show(v, animate) {
      $$('.m-tab').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === v ? 'true' : 'false'); });
      var swap = function () {
        var any = false;
        $$('li[data-s]', listEl).forEach(function (li) { li.hidden = li.dataset.s !== v; if (!li.hidden) any = true; });
        $('.m-empty', listEl).hidden = any;
        listEl.classList.remove('fading');
      };
      if (!animate || reduce) { swap(); return; }
      listEl.classList.add('fading'); setTimeout(swap, 250);
    }
    $$('.m-tab').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.v, true); history.replaceState(null, '', '?s=' + b.dataset.v); }); });
    show(start, false);
    requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.rv').forEach(function (el) { el.classList.add('on'); }); }); });
  }

  /* Mind article page: back link and contents on the left (sticky), cover and text on the right */
  function renderMindPost(site, p) {
    var holder = document.createElement('div'); holder.innerHTML = md(p.body);
    var toc = $$('h2', holder).map(function (h, i) { h.id = 'sec-' + (i + 1); return '<li><a href="#' + h.id + '">' + esc(h.textContent) + '</a></li>'; }).join('');
    var vid = ytEmbed(p.video_url), NAME = {}; MIND_SECTIONS.forEach(function (s) { NAME[s[0]] = s[1]; });
    var sec = mindSection(p);
    $('#main').innerHTML = gridLines() + '<article class="m-wrap m-post">' +
      '<header class="m-post-head"><p class="m-meta">' + (p.meta ? esc(p.meta) + ' / ' : '') + esc(NAME[sec]) + '</p><h1 class="rv">' + letters(p.title) + '</h1>' + (p.summary ? '<p class="m-desc">' + esc(p.summary) + '</p>' : '') + '</header>' +
      '<div class="m-post-grid"><aside class="m-aside"><a class="m-back" href="/mind/?s=' + sec + '">' + roll('Back') + '</a>' + (toc ? '<ol class="m-toc">' + toc + '</ol>' : '') + '</aside>' +
        '<div class="m-post-main">' + (vid ? '<div class="m-cover video"><iframe src="' + vid + '" title="' + esc(p.title) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' : (p.image ? '<div class="m-cover"><img src="' + esc(p.image) + '" alt=""></div>' : '')) +
        '<div class="m-prose">' + holder.innerHTML + '</div>' + (p.link ? '<p><a class="m-ext" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + roll('Open link') + '</a></p>' : '') + '</div></div>' +
      '<section class="m-touch"><a class="m-touch-link" href="mailto:' + esc(site.email) + '">' + roll('Get in Touch') + '</a></section></article>';
    requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.rv').forEach(function (el) { el.classList.add('on'); }); }); });
  }

  /* ---------- Indian art, drawn in SVG: mandala, kolam (rangoli dots), Warli figures, swastika ---------- */
  function mandala() {
    var g = '', i, a;
    for (i = 0; i < 8; i++) g += '<ellipse cx="0" cy="-22" rx="6" ry="14" transform="rotate(' + i * 45 + ')"/>';
    for (i = 0; i < 16; i++) g += '<path d="M0 -40 C 9 -50 9 -62 0 -72 C -9 -62 -9 -50 0 -40Z" transform="rotate(' + i * 22.5 + ')"/>';
    for (i = 0; i < 32; i++) { a = i * Math.PI / 16; g += '<circle cx="' + (80 * Math.sin(a)).toFixed(1) + '" cy="' + (-80 * Math.cos(a)).toFixed(1) + '" r="2.2" class="f"/>'; }
    for (i = 0; i < 24; i++) g += '<path d="M-11 -88 Q 0 -100 11 -88" transform="rotate(' + i * 15 + ')"/>';
    return '<svg viewBox="-104 -104 208 208" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1"><circle r="5" class="f"/><circle r="10"/><circle r="38"/><circle r="74"/><circle r="86"/>' + g + '</g></svg>';
  }
  function kolam(n) {
    var s = 20, g = '', x, y;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) g += '<circle cx="' + x * s + '" cy="' + y * s + '" r="1.8" class="f"/>';
    for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) g += '<circle cx="' + (x * s + s / 2) + '" cy="' + (y * s + s / 2) + '" r="' + (s * .4).toFixed(1) + '"/>';
    var w = (n - 1) * s;
    return '<svg viewBox="-14 -14 ' + (w + 28) + ' ' + (w + 28) + '" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">' + g + '</g></svg>';
  }
  function swastika() { // the Hindu form: upright, with four dots
    return '<svg viewBox="-50 -50 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M0 -34 V34 M-34 0 H34 M0 -34 H26 M34 0 V26 M0 34 H-26 M-34 0 V-26"/></g><g fill="currentColor"><circle cx="-16" cy="-16" r="5"/><circle cx="16" cy="-16" r="5"/><circle cx="16" cy="16" r="5"/><circle cx="-16" cy="16" r="5"/></g></svg>';
  }
  var WARLI = {
    dance: { y: 0, limbs: 'M38 32 L24 22 L30 8 M62 32 L78 40 L90 30 M43 86 L34 108 L22 118 M57 86 L66 110 L64 134' },
    tree: { y: 0, limbs: 'M38 32 L33 14 L50 4 M62 32 L67 14 L50 4 M47 86 L48 134 M55 86 L72 104 L50 110' },
    lotus: { y: 14, limbs: 'M38 32 L28 58 L22 84 M62 32 L72 58 L78 84 M42 86 L14 100 L60 104 M58 86 L86 100 L40 104' },
    namaste: { y: 0, limbs: 'M38 32 L40 48 L50 40 M62 32 L60 48 L50 40 M46 86 L40 134 M54 86 L60 134' }
  };
  function warli(pose) {
    var p = WARLI[pose] || WARLI.dance;
    return '<svg viewBox="0 0 100 140" aria-hidden="true"><g transform="translate(0 ' + p.y + ')" fill="currentColor" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' + '<circle cx="50" cy="18" r="9"/>' +
      '<path d="M36 30 H64 L50 58Z M50 58 L64 86 H36Z"/><path d="' + p.limbs + '" fill="none"/></g></svg>';
  }

  /* ---------- Rangoli page transition: a looping line draws across, floods the screen, the next page's name rises ---------- */
  var PT_PATH = 'M1150 120 C 900 -60 560 40 640 180 C 720 320 860 160 700 120 C 520 75 300 180 260 330 C 220 480 420 520 420 420 C 420 330 250 360 300 480 C 360 620 640 520 720 600 C 800 680 700 820 600 760 C 500 700 640 600 720 700 C 820 830 560 1000 -150 900';
  var PT_INK = '#203228';
  function ptDots() { var g = '', x, y; for (y = 0; y < 9; y++) for (x = 0; x < 9; x++) g += '<circle cx="' + (x * 100 + 50) + '" cy="' + (y * 100 + 50) + '" r="5"/>'; return '<svg class="pt-dots" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="currentColor">' + g + '</g></svg>'; }
  function ptOverlay(label, color) {
    var el = document.createElement('div');
    el.className = 'pt'; el.setAttribute('aria-hidden', 'true'); el.style.setProperty('--pt-c', color);
    el.innerHTML = ptDots() + '<svg class="pt-line" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="' + PT_PATH + '"/></svg><span class="pt-tip"></span><span class="pt-label"><span>' + esc(label) + '</span></span>';
    document.body.appendChild(el);
    return el;
  }
  var easeInOut = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var easeIn = function (t) { return t * t; }, easeOut = function (t) { return 1 - (1 - t) * (1 - t); };
  function seg(t, a, b) { return Math.min(Math.max((t - a) / (b - a), 0), 1); }
  function tween(ms, frame, done) { var t0 = performance.now(); (function f(now) { var t = now - t0; frame(t); if (t < ms) requestAnimationFrame(f); else done(); })(t0); }
  function ptLeave(href, label) {
    var el = ptOverlay(label, PT_INK), path = $('path', el), tip = $('.pt-tip', el), L = path.getTotalLength();
    path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
    requestAnimationFrame(function () { el.classList.add('dots-on'); });
    tween(1500, function (t) {
      var p = easeInOut(seg(t, 0, 900)), w = 3.5 + 616 * easeIn(seg(t, 550, 1200));
      path.style.strokeDashoffset = (L * (1 - p)).toFixed(1); path.style.strokeWidth = w.toFixed(1);
      var pt = path.getPointAtLength(L * p);
      tip.style.transform = 'translate(' + (pt.x / 1000 * innerWidth).toFixed(1) + 'px,' + (pt.y / 1000 * innerHeight).toFixed(1) + 'px)';
      tip.style.opacity = t > 950 ? 0 : 1;
      if (t > 900) el.classList.add('label-in');
      if (t > 1250) el.classList.add('filled');
    }, function () {
      try { sessionStorage.setItem('pt', JSON.stringify({ l: label, c: PT_INK })); } catch (e) {}
      location.href = href;
    });
  }
  // Arrival: the line already drew on the page we left, so here the flood only lifts away (no second line)
  function ptArrive() {
    if (!root.classList.contains('pt-in')) return;
    var el = ptOverlay(root.getAttribute('data-pt-label') || '', PT_INK);
    $('.pt-line', el).remove(); $('.pt-tip', el).remove();
    el.classList.add('label-in', 'filled', 'dots-on');
    root.classList.remove('pt-in');
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('label-out', 'lift'); }); });
    setTimeout(function () { el.remove(); }, 1300);
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) $$('.pt').forEach(function (x) { x.remove(); }); });

  /* ======================= MOVEMENT (yoga and dance) ======================= */
  var MO_COLORS = ['#355342', '#B85568', '#7A5230', '#3B4A6B'];
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  var MO_FLOOD = 'M-10 560 C 120 600 230 440 140 395 C 50 350 50 490 170 465 C 300 440 370 300 275 262 C 180 224 190 370 305 338 C 435 302 480 170 385 130 C 290 90 300 236 412 205 C 525 172 540 40 470 -20';
  function poseFor(role, i) { return /dance/i.test(role || '') ? 'dance' : (i % 2 ? 'lotus' : 'tree'); }
  function splitName(n) { n = String(n || '').trim(); var i = n.lastIndexOf(' '); return i > 0 ? [n.slice(0, i), n.slice(i + 1)] : [n, '']; }
  function renderMovement(site, d) {
    var people = list(d.people), strands = list(d.strands), b = d.breathing || {};
    var phases = [{ name: 'Breathe in', secs: +b.inhale || 4, scale: 1 }, { name: 'Hold', secs: +b.hold || 0, scale: 1 }, { name: 'Breathe out', secs: +b.exhale || 6, scale: .5 }].filter(function (p) { return p.secs > 0; });
    var roundsTarget = +b.rounds || 5, label = site.sections.movement.label;
    var orns = [mandala(), kolam(5), swastika()];
    var flood = '<svg class="mo-stroke" viewBox="0 0 512 544" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path pathLength="100" d="' + MO_FLOOD + '"/></svg>';
    // a tarot card: numeral, label, Indian ornament behind a figure, name plate
    var tarot = function (o) {
      return '<article class="mo-tarot' + (o.cls ? ' ' + o.cls : '') + '" data-reveal style="--k:' + o.k + ';--c:' + (o.c || '#355342') + '"' + (o.tab ? ' tabindex="0"' : '') + '><div class="mo-tarot-in">' + (o.flood ? flood : '') +
        '<span class="mo-num">' + o.num + '</span><span class="mo-lbl">' + esc(o.lbl) + '</span><div class="mo-orn" aria-hidden="true">' + o.orn + '</div>' + (o.fig ? '<div class="mo-fig">' + o.fig + '</div>' : '') + o.inner + '</div></article>';
    };
    var nT = people.length;
    $('#main').innerHTML =
      '<header class="mo-hero"><div class="mo-mandala" aria-hidden="true">' + mandala() + '</div>' +
        '<p class="mo-eyebrow"><span class="mo-k" aria-hidden="true">' + kolam(3) + '</span><span>' + esc(d.eyebrow || 'Yoga · Dance') + '</span><span class="mo-k" aria-hidden="true">' + kolam(3) + '</span></p>' +
        '<h1 class="mo-word">' + esc(label) + '<em>' + esc(d.subtitle || 'Yoga & Dance') + '</em></h1><p class="mo-intro">' + esc(d.intro) + '</p></header>' +
      // what I practise: the big cards that flood with colour
      '<section class="mo-sec"><h2 class="mo-h" data-reveal><span>What I practise</span><em>' + esc(d.practice_line || 'and how it moves me') + '</em></h2><div class="mo-grid" style="--cols:' + Math.min(strands.length, 3) + '">' + strands.map(function (s, i) {
        var nm = splitName(s.label), c = s.color || MO_COLORS[i % MO_COLORS.length];
        return '<article class="mo-card" data-reveal style="--c:' + c + '" tabindex="0"><div class="mo-frame">' + flood +
          '<span class="mo-role">Practice</span><h3 class="mo-name"><span>' + esc(nm[0]) + '</span>' + (nm[1] ? '<span>' + esc(nm[1]) + '</span>' : '') + '</h3>' +
          '<span class="mo-portrait mo-warli">' + warli(/dance/i.test(s.label) ? 'dance' : (i % 2 ? 'lotus' : 'tree')) + '</span>' +
          '<p class="mo-lesson"><b>How I practise</b>' + esc(s.text) + '</p></div>' +
          '<div class="mo-under"><span class="mo-tags"><i></i>' + list(s.chips).map(esc).join(' · ') + '</span></div></article>';
      }).join('') + '</div></section>' +
      '<section class="mo-band"><p data-reveal>' + esc(d.statement || 'Two ways of listening to the body: one still, one in rhythm.') + '</p></section>' +
      '<div class="mo-marquee" aria-hidden="true"><div class="mo-track">' + new Array(9).join('<span>Meet my teachers</span><i>' + mandala() + '</i>') + '</div></div>' +
      // my teachers: a fanned tarot spread, each card floods in the teacher's colour
      '<section class="mo-sec"><h2 class="mo-h" data-reveal><span>My teachers</span><em>the people I learnt from</em></h2><div class="mo-spread mo-fan">' + people.map(function (p, i) {
        var c = p.color || MO_COLORS[i % MO_COLORS.length];
        return tarot({ k: (i - (nT - 1) / 2), c: c, cls: 'mo-teacher', tab: true, flood: true, num: ROMAN[i] || i + 1, lbl: 'Teacher', orn: orns[i % 3],
          fig: p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : warli(i % 2 ? 'namaste' : 'lotus'),
          inner: '<div class="mo-plate"><h3>' + esc(p.name) + '</h3><p class="mo-chips">' + esc(p.role) + '</p>' + (p.place ? '<p class="mo-text">' + esc(p.place) + '</p>' : '') + '</div>' +
            (p.lesson ? '<p class="mo-tl"><b>What I learnt</b>' + esc(p.lesson) + '</p>' : '') });
      }).join('') + '</div></section>' +
      // breathing guide on its own card
      '<section class="mo-sec mo-breath-sec"><h2 class="mo-h" data-reveal><span>Breathe</span><em>with me</em></h2><div class="mo-spread">' +
        tarot({ k: 0, num: '✦', lbl: 'Pranayama', orn: orns[2], inner: '<div class="mo-plate mo-breathe"><h3>Breathe</h3><p class="mo-chips">' + phases.map(function (p) { return p.name.split(' ').pop() + ' ' + p.secs; }).join(' · ') + ' · ' + roundsTarget + ' rounds</p>' +
          '<div class="orb-stage"><div class="orb-ring" aria-hidden="true"></div><div class="orb" id="orb" aria-hidden="true"></div><div class="cue" id="cue" aria-live="polite"><strong>Ready</strong><span>&nbsp;</span></div></div>' +
          '<div class="btn-row"><button class="btn" id="breatheBtn">Start</button><button class="btn ghost" id="breatheReset">Reset</button></div><div class="rounds" id="rounds" aria-live="polite"></div></div>' }) +
      '</div></section>' +
      '<section class="mo-sec mo-table"><div class="mo-thead"><span>When</span><span>Milestones</span><span>Where</span></div>' +
        list(d.certifications).map(function (c) { return '<div class="mo-row" data-reveal><span class="mo-pill">' + esc(c.year) + '</span><span class="mo-big">' + esc(c.name) + '</span><span class="mo-det">' + esc(c.detail) + '</span></div>'; }).join('') +
        list(d.events).map(function (e) { return '<div class="mo-row" data-reveal><span class="mo-pill">' + esc(e.date) + '</span><span class="mo-big">' + esc(e.title) + '</span><span class="mo-det">' + esc(e.place) + '</span></div>'; }).join('') + '</section>' +
      (list(d.thoughts).length ? '<section class="mo-sec mo-faq"><h2 class="mo-q" data-reveal>Thoughts?</h2><ul class="mo-rows">' + list(d.thoughts).map(function (t) {
          var inner = '<span class="mo-rt">' + esc(t.title) + '</span>' + (t.summary ? '<span class="mo-rs">' + esc(t.summary) + '</span>' : '') + '<span class="mo-plus" aria-hidden="true">→</span>';
          return '<li data-reveal>' + (t.body ? '<a class="mo-faq-row" href="/post/?from=movement&id=' + encodeURIComponent(t.id) + '">' + inner + '</a>' : '<div class="mo-faq-row">' + inner + '</div>') + '</li>';
        }).join('') + '</ul></section>' : '');

    // cards: tap toggles the flood on touch screens
    $$('.mo-card, .mo-teacher').forEach(function (c) { c.addEventListener('click', function () { if (!window.matchMedia('(hover: hover)').matches) c.classList.toggle('flooded'); }); });
    // reveal on scroll
    var rv = $$('[data-reveal]');
    if (reduce || !window.IntersectionObserver) rv.forEach(function (el) { el.classList.add('in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); rv.forEach(function (el) { io.observe(el); }); }

    // breathing guide
    var orb = $('#orb'), cue = $('#cue'), btn = $('#breatheBtn'), roundsEl = $('#rounds');
    var running = false, idx = 0, left = 0, timer = null, rounds = 0;
    function setCue(a, n) { cue.innerHTML = '<strong></strong><span></span>'; $('strong', cue).textContent = a; $('span', cue).textContent = n; }
    function phase() { var p = phases[idx]; left = p.secs; orb.style.transitionDuration = (reduce ? 0 : p.secs) + 's'; orb.style.transform = 'scale(' + (reduce ? .8 : p.scale) + ')'; setCue(p.name, left); }
    function stop() { running = false; btn.textContent = 'Start'; clearInterval(timer); timer = null; }
    function tick() { left -= 1; if (left > 0) { $('span', cue).textContent = left; return; } idx += 1; if (idx >= phases.length) { idx = 0; rounds += 1; roundsEl.textContent = rounds === 1 ? '1 round done' : rounds + ' rounds done'; if (rounds >= roundsTarget) { stop(); setCue('Well done', ''); roundsEl.textContent = rounds + ' rounds done. Notice how you feel.'; return; } } phase(); }
    btn.addEventListener('click', function () { if (running) { stop(); setCue('Paused', ''); return; } if (rounds >= roundsTarget) { rounds = 0; roundsEl.textContent = ''; } running = true; btn.textContent = 'Pause'; phase(); timer = setInterval(tick, 1000); });
    $('#breatheReset').addEventListener('click', function () { stop(); idx = 0; rounds = 0; roundsEl.textContent = ''; orb.style.transitionDuration = '.8s'; orb.style.transform = 'scale(.5)'; setCue('Ready', ' '); });
  }

  /* ---------- Flute music ----------
     An uploaded track (content field "music") plays on a loop. Without one, a bansuri-style flute is generated in the
     browser: slow phrases from raga Yaman with grace notes and glides, over a plucked tanpura. */
  function Music(src) {
    var ctx = null, master = null, audio = null, playing = false, timer = null, tTimer = null, fl = null, step = 0;
    // Flute in D (Sa = D4); tanpura an octave down. Phrases from raga Yaman: [semitones from Sa, beats]
    var SA = 293.66, BEAT = .55;
    var PHRASES = [
      [[-1, 1], [2, 1], [4, 2], [2, 1], [0, 3]],
      [[-1, 1], [2, 1], [4, 1], [6, 1], [7, 3], [6, 1], [4, 2]],
      [[4, 1], [6, 1], [9, 1], [11, 1], [12, 3], [11, 1], [9, 1], [7, 3]],
      [[7, 1], [6, 1], [4, 1], [6, 1], [2, 1], [4, 1], [2, 1], [0, 4]],
      [[12, 2], [11, 1], [14, 1], [12, 3], [11, 1], [9, 1], [7, 2], [6, 1], [4, 3]],
      [[-3, 1], [-1, 1], [2, 2], [0, 4]]
    ];
    var UP = { '-3': -1, '-1': 0, 0: 2, 2: 4, 4: 6, 6: 7, 7: 9, 9: 11, 11: 12, 12: 14, 14: 16 }; // next note up, for grace notes
    function hz(n) { return SA * Math.pow(2, n / 12); }
    function setup() {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
      var verb = ctx.createConvolver(), len = ctx.sampleRate * 3.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) { var data = ir.getChannelData(ch); for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      verb.buffer = ir; var wet = ctx.createGain(); wet.gain.value = .5;
      master.connect(ctx.destination); master.connect(verb); verb.connect(wet); wet.connect(ctx.destination);
      if (src) { audio = new Audio(src); audio.loop = true; audio.crossOrigin = 'anonymous'; ctx.createMediaElementSource(audio).connect(master); return true; }
      // flute: a pure tone, a soft octave above it, delayed vibrato, and breath that follows the note
      var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), env = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
      o1.type = 'sine'; o2.type = 'sine'; g2.gain.value = .07; env.gain.value = 0;
      vib.frequency.value = 4.8; vg.gain.value = 0; vib.connect(vg); vg.connect(o1.frequency); vg.connect(o2.frequency);
      o1.connect(env); o2.connect(g2); g2.connect(env); env.connect(master);
      var nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), nd = nb.getChannelData(0); for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
      var ns = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), benv = ctx.createGain();
      ns.buffer = nb; ns.loop = true; bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = .7; benv.gain.value = 0;
      ns.connect(bp); bp.connect(benv); benv.connect(master);
      o1.start(); o2.start(); vib.start(); ns.start();
      fl = { o1: o1, o2: o2, env: env, vg: vg, benv: benv };
      return true;
    }
    // tanpura: Pa, Sa, Sa, low Sa, plucked and left to ring
    function pluck(f, t) {
      var g = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(2400, t); lp.frequency.exponentialRampToValueAtTime(500, t + 2.5);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .015); g.gain.exponentialRampToValueAtTime(.0005, t + 4);
      [1, 1.0035].forEach(function (d) { var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * d; o.connect(lp); o.start(t); o.stop(t + 4.1); });
      lp.connect(g); g.connect(master);
    }
    function tanpura() {
      if (!playing) return;
      var t = ctx.currentTime + .05, gap = 1.15;
      [SA * .375, SA / 2, SA / 2, SA / 4].forEach(function (f, i) { pluck(f, t + i * gap); });
      tTimer = setTimeout(tanpura, gap * 4 * 1000);
    }
    function phrase() {
      if (!playing) return;
      var p = PHRASES[step % PHRASES.length], t = ctx.currentTime + .08, prev = null; step += 1;
      fl.env.gain.cancelScheduledValues(t); fl.env.gain.setValueAtTime(0, t); fl.env.gain.linearRampToValueAtTime(.2, t + .25);
      fl.benv.gain.cancelScheduledValues(t); fl.benv.gain.setValueAtTime(0, t); fl.benv.gain.linearRampToValueAtTime(.035, t + .08); fl.benv.gain.setTargetAtTime(.012, t + .3, .2);
      p.forEach(function (n) {
        var f = hz(n[0]), dur = n[1] * BEAT * (.92 + Math.random() * .16), glide = prev !== null && Math.abs(n[0] - prev) > 3 ? .14 : .045;
        [fl.o1, fl.o2].forEach(function (o, k) {
          var m = k ? 2 : 1;
          if (n[1] > 1 && Math.random() < .4 && UP[n[0]] !== undefined) { o.frequency.setTargetAtTime(hz(UP[n[0]]) * m, t, .015); o.frequency.setTargetAtTime(f * m, t + .08, glide); }
          else o.frequency.setTargetAtTime(f * m, t, glide);
        });
        fl.vg.gain.cancelScheduledValues(t); fl.vg.gain.setValueAtTime(0, t); fl.vg.gain.linearRampToValueAtTime(n[1] > 1 ? f * .007 : 0, t + dur * .7);
        prev = n[0]; t += dur;
      });
      fl.env.gain.setTargetAtTime(0, t - .1, .4); fl.benv.gain.setTargetAtTime(0, t - .1, .3);
      timer = setTimeout(phrase, (t - ctx.currentTime + 2 + Math.random() * 1.5) * 1000);
    }
    return {
      toggle: function () { return playing ? this.pause() : this.play(); },
      play: function () {
        if (!ctx && !setup()) return false;
        ctx.resume(); playing = true;
        master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.3, ctx.currentTime, .3);
        if (audio) audio.play(); else { clearTimeout(timer); clearTimeout(tTimer); tanpura(); timer = setTimeout(phrase, 2300); }
        return true;
      },
      pause: function () {
        playing = false; clearTimeout(timer); clearTimeout(tTimer);
        if (!ctx) return false;
        master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, .1);
        if (audio) setTimeout(function () { if (!playing) audio.pause(); }, 300);
        return false;
      }
    };
  }
  function eqIcon() { var b = ''; for (var i = 0; i < 10; i++) b += '<line x1="' + (3 + i * 5.4).toFixed(1) + '" x2="' + (3 + i * 5.4).toFixed(1) + '" y1="3" y2="22" style="--i:' + i + '"/>'; return '<svg viewBox="0 0 55 25" aria-hidden="true">' + b + '</svg>'; }

  /* Amber trail behind the cursor (fine pointers only) */
  function cursorTrail() {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var cv = document.createElement('canvas'), c = cv.getContext('2d'), pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.className = 'sm-trail'; document.body.appendChild(cv);
    function size() { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); window.addEventListener('resize', size);
    window.addEventListener('pointermove', function (e) { pts.push({ x: e.clientX, y: e.clientY, t: performance.now() }); });
    (function draw(now) {
      pts = pts.filter(function (p) { return now - p.t < 520; });
      c.clearRect(0, 0, innerWidth, innerHeight);
      for (var i = 1; i < pts.length; i++) { var a = 1 - (now - pts[i].t) / 520; c.strokeStyle = 'rgba(170,100,25,' + (a * .42).toFixed(3) + ')'; c.lineWidth = a * 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(pts[i - 1].x, pts[i - 1].y); c.lineTo(pts[i].x, pts[i].y); c.stroke(); }
      if (pts.length) { var l = pts[pts.length - 1]; c.fillStyle = '#AA6419'; c.beginPath(); c.arc(l.x, l.y, 2.5, 0, 6.2832); c.fill(); }
      requestAnimationFrame(draw);
    })(performance.now());
  }

  function revealOnScroll() {
    var rv = $$('[data-reveal]');
    if (reduce || !window.IntersectionObserver) { rv.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ======================= SMILE (photography): black, cinematic, with flute music ======================= */
  var SM_TONES = ['#3A2A1C', '#2B2F33', '#33261F', '#1F2A2B', '#3A3026', '#2A2230'];
  function smPhoto(src, i, alt) { return src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy">' : '<span class="sm-ph" style="--t:' + SM_TONES[i % SM_TONES.length] + '"></span>'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function renderBahja(site, d) {
    var series = list(d.series), st = d.story || {}, label = site.sections.bahja.label;
    var photos = []; series.forEach(function (s, si) { list(s.photos).forEach(function (p) { photos.push({ image: p.image, caption: p.caption, series: s.title, i: si }); }); });
    if (!photos.length) photos = series.map(function (s, si) { return { image: s.cover, caption: '', series: s.title, i: si }; });
    var ticker = [st.caption ? String(st.caption).replace(/[*_#>`]/g, '') : 'Placeholder: a line about why you take photographs.'].concat(list(st.hotspots).map(function (h) { return h.title + ': ' + h.text; }));
    var music = Music(d.music);

    $('#main').innerHTML =
      '<div class="sm-gate" id="smGate"><div class="sm-gate-in"><h1 class="sm-gt"><span>' + esc(label) + '.</span> <span>' + esc(site.sections.bahja.picker) + '.</span></h1><p class="sm-gs">' + esc(d.intro) + '</p>' +
        '<div class="sm-gb"><button data-music="1">[ Enter with music ]</button><button data-music="0">[ Explore silently ]</button></div></div></div>' +
      '<button class="sm-eq" id="smEq" aria-label="Play music" aria-pressed="false">' + eqIcon() + '</button>' +
      '<section class="sm-ch" id="smCh" style="--n:' + series.length + '"><div class="sm-stage is-intro" id="smStage">' +
        series.map(function (s, i) {
          return '<div class="sm-slide" data-i="' + i + '"><div class="sm-media">' + smPhoto(s.cover, i, s.title) + '</div><div class="sm-copy"><p class="sm-lbl">[ Chapter ' + (i + 1) + ' ] ' + esc(s.title) + '</p><h2 class="sm-h">' + esc(s.subtitle || s.title) + '</h2></div></div>';
        }).join('') +
        '<div class="sm-thumbs" aria-hidden="true">' + series.map(function (s, i) { return '<span class="sm-th">' + smPhoto(s.cover, i) + '</span>'; }).join('') + '<span class="sm-frame"></span></div>' +
      '</div></section>' +
      '<section class="sm-tk" id="smTk"><div class="sm-tk-stage"><p class="sm-lbl sm-tk-lbl">[ ' + esc(st.title || 'The story') + ' ]</p><div class="sm-track" id="smTrack">' +
        ticker.map(function (t, i) { return '<p class="sm-tk-t">' + esc(t) + '</p><span class="sm-tk-img">' + smPhoto(i === 0 ? st.image : (series[i % series.length] || {}).cover, i + 2) + '</span>'; }).join('') +
      '</div></div></section>' +
      '<section class="sm-sl"><p class="sm-lbl" data-reveal>[ Gallery ]</p><h2 class="sm-h2" data-reveal>Every frame, one at a time</h2><div class="sm-sl-view"><div class="sm-sl-track" id="smSlides">' +
        photos.map(function (p, i) { return '<figure class="sm-slide2"><div class="sm-sl-media">' + smPhoto(p.image, p.i + i, p.caption) + '</div><figcaption><span>Photo No. ' + pad2(i + 1) + (p.caption ? ', ' + esc(p.caption) : '') + '</span><span class="sm-by">' + esc(p.series) + '</span></figcaption></figure>'; }).join('') +
      '</div></div><div class="sm-sl-nav"><button class="sm-arrow" id="smPrev" aria-label="Previous photo">&larr;</button><span class="sm-dashes" id="smDashes">' + photos.map(function () { return '<i></i>'; }).join('') + '</span><button class="sm-arrow" id="smNext" aria-label="Next photo">&rarr;</button></div></section>' +
      '<section class="sm-gal" id="smGal"><div class="sm-gal-sticky"><h2 class="sm-big" data-reveal>Where these<br>were taken</h2><p data-reveal>Every series has a place behind it. Find them on the travel map.</p><a class="sm-btn" href="/travel/" data-reveal>Open the travel map</a></div>' +
        '<div class="sm-gal-imgs">' + new Array(9).join('x').split('').map(function (_, i) { var s = series[i % series.length] || {}; return '<span class="sm-gi" style="--c:' + [1, 7, 2, 6][i % 4] + ';--r:' + (i + 1) + ';--sp:' + (16 + (i * 13) % 44) + '">' + smPhoto(s.cover, i) + '</span>'; }).join('') + '</div></section>' +
      '<div class="sm-progress" aria-hidden="true"><i id="smBar"></i></div>';

    root.classList.add('sm-locked');
    var gate = $('#smGate'), stage = $('#smStage'), eq = $('#smEq');
    function setEq(on) { eq.classList.toggle('on', on); eq.setAttribute('aria-pressed', on ? 'true' : 'false'); eq.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); }
    $$('button', gate).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.music === '1') setEq(music.play());
        gate.classList.add('out');
        setTimeout(function () { stage.classList.remove('is-intro'); }, reduce ? 0 : 500);
        setTimeout(function () { gate.remove(); root.classList.remove('sm-locked'); }, reduce ? 0 : 1600);
      });
    });
    eq.addEventListener('click', function () { setEq(music.toggle()); });
    window.addEventListener('pagehide', function () { music.pause(); });

    // chapters: each photo wipes up over the last as you scroll
    var ch = $('#smCh'), slides = $$('.sm-slide', ch), thumbs = $$('.sm-th', ch), frame = $('.sm-frame', ch), n = slides.length;
    var tk = $('#smTk'), track = $('#smTrack'), tkTexts = $$('.sm-tk-t', track), gal = $('#smGal'), gis = $$('.sm-gi', gal), bar = $('#smBar');
    function fit() { tk.style.height = (track.scrollWidth - innerWidth + innerHeight * 1.2) + 'px'; }
    var raf = null, active = -1;
    function paint() {
      raf = null;
      var vh = innerHeight, y = window.scrollY;
      var p = Math.min(Math.max((y - ch.offsetTop) / Math.max(ch.offsetHeight - vh, 1), 0), 1) * (n - 1);
      slides.forEach(function (s, i) {
        var tin = Math.min(Math.max(p - (i - 1), 0), 1), tout = Math.min(Math.max(p - i, 0), 1);
        s.style.clipPath = i ? 'inset(' + ((1 - tin) * 100).toFixed(2) + '% 0 0 0)' : '';
        $('.sm-media', s).style.transform = 'translate3d(0,' + (((1 - tin) * (i ? 10 : 0)) - tout * 10).toFixed(2) + 'vh,0)';
        $('.sm-media', s).style.filter = 'brightness(' + (1 - tout * .7).toFixed(3) + ')';
      });
      var a = Math.round(p);
      if (a !== active) {
        active = a;
        slides.forEach(function (s, i) { s.classList.toggle('on', i === a); });
        thumbs.forEach(function (t, i) { t.classList.toggle('on', i === a); });
        if (thumbs[a]) frame.style.transform = 'translateY(' + thumbs[a].offsetTop + 'px)';
      }
      // ticker: the line of sentences slides sideways while the section is pinned
      var tp = Math.min(Math.max((y - tk.offsetTop) / Math.max(tk.offsetHeight - vh, 1), 0), 1);
      track.style.transform = 'translate3d(' + (-tp * Math.max(track.scrollWidth - innerWidth, 0)).toFixed(1) + 'px,0,0)';
      tkTexts.forEach(function (t) { var r = t.getBoundingClientRect(), c = (r.left + r.width / 2) / innerWidth; t.style.opacity = (.2 + .8 * Math.max(0, 1 - Math.abs(c - .5) * 2.2)).toFixed(2); });
      // gallery: small photos drift past the title at different speeds
      var gp = (y + vh - gal.offsetTop) / (gal.offsetHeight + vh);
      gis.forEach(function (g) { g.style.transform = 'translate3d(0,' + (-gp * g.style.getPropertyValue('--sp')).toFixed(2) + 'vh,0)'; });
      bar.style.transform = 'scaleX(' + (y / Math.max(document.documentElement.scrollHeight - vh, 1)).toFixed(4) + ')';
    }
    function kick() { if (!raf) raf = requestAnimationFrame(paint); }
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () { fit(); kick(); });
    fit(); paint();

    // slider: one framed photo in the middle, neighbours dimmed
    var sl = $('#smSlides'), cards = $$('.sm-slide2', sl), dashes = $$('#smDashes i'), cur = 0;
    function go(i) {
      cur = (i + cards.length) % cards.length;
      cards.forEach(function (c, k) { c.classList.toggle('on', k === cur); });
      dashes.forEach(function (dd, k) { dd.classList.toggle('on', k === cur); });
      var c = cards[cur]; sl.style.transform = 'translate3d(' + (sl.parentNode.offsetWidth / 2 - (c.offsetLeft + c.offsetWidth / 2)).toFixed(1) + 'px,0,0)';
    }
    $('#smPrev').addEventListener('click', function () { go(cur - 1); });
    $('#smNext').addEventListener('click', function () { go(cur + 1); });
    cards.forEach(function (c, k) { c.addEventListener('click', function () { if (k !== cur) go(k); }); });
    var sx = null; sl.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    sl.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
    window.addEventListener('resize', function () { go(cur); });
    go(0);
    revealOnScroll();
    cursorTrail();
  }

  /* Loads the map library if the page doesn't have it yet (tries two sources) */
  function withLeaflet(ok, fail) {
    if (window.L && window.L.map) { ok(); return; }
    var srcs = [['https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css', 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js'], ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js']];
    (function attempt(i) {
      if (i >= srcs.length) { fail(new Error('map library did not load')); return; }
      var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = srcs[i][0]; document.head.appendChild(css);
      var s = document.createElement('script'); s.src = srcs[i][1];
      var t = setTimeout(function () { s.onload = s.onerror = null; attempt(i + 1); }, 8000);
      s.onload = function () { clearTimeout(t); if (window.L && window.L.map) ok(); else attempt(i + 1); };
      s.onerror = function () { clearTimeout(t); attempt(i + 1); };
      document.head.appendChild(s);
    })(0);
  }

  /* ======================= TRAVEL ======================= */
  var TYPE_LABEL = { itinerary: 'Itinerary', roadtrip: 'Road trip', place: 'Place to visit' };
  var TYPE_COLOR = { itinerary: '--terracotta', roadtrip: '--sand', place: '--sage' };
  function pinSVG(color) { return '<svg viewBox="-15 -40 30 41" aria-hidden="true"><path d="M0 0 C-8 -11 -13 -18 -13 -25 A13 13 0 1 1 13 -25 C13 -18 8 -11 0 0Z" fill="' + color + '" stroke="rgba(0,0,0,.18)"/><circle cx="0" cy="-25" r="5" fill="#FFFDF9"/></svg>'; }
  function pointsOf(it) { return it.type === 'roadtrip' ? list(it.stops).map(function (s) { return [+s.lat, +s.lng]; }) : [[+it.lat, +it.lng]]; }
  function validItem(it) { return it && it.id && (it.type === 'roadtrip' ? list(it.stops).length >= 2 : isFinite(+it.lat) && isFinite(+it.lng)); }
  function tagHTML(type) { return '<span class="tag k-' + type + '" style="display:inline-block;font-size:.9rem;font-weight:700;color:var(--surface);background:var(' + TYPE_COLOR[type] + ');border-radius:999px;padding:1px 10px">' + TYPE_LABEL[type] + '</span>'; }
  function tripHref(it) { return '/trip/?id=' + encodeURIComponent(it.id); }

  /* ---------- Cover: full-width photo, edge to edge, fading into the page; big title behind the subject ----------
     The cut-out (same photo, background removed) sits above the title, so the title appears behind the person. */
  function travelCover(sec, lede, cover) {
    cover = cover || {};
    var img = function (src) { return '<div class="px-layer px-photo" data-k=".35" data-m="-10"><img src="' + esc(src) + '" alt=""></div>'; };
    return '<header class="px-cover' + (cover.photo ? ' has-photo' : '') + '" id="pxCover">' + (cover.photo ? img(cover.photo) : '') +
      '<div class="px-layer px-title" data-k=".55" data-m="14"><h1>' + esc(cover.title || sec.label) + '</h1></div>' +
      (cover.photo && cover.cutout ? img(cover.cutout) : '') +
      '<div class="px-layer px-copy" data-k=".12" data-m="0"><div class="wrap"><p class="px-head">' + esc(cover.headline || sec.blurb) + '</p>' + (lede ? '<p class="px-lede">' + esc(lede) + '</p>' : '') +
      '<a class="px-btn" href="#atlas">' + esc(sec.cta || 'Open the map') + '</a></div></div></header>';
  }
  function bindParallax() {
    var box = $('#pxCover'); if (!box || reduce) return;
    var layers = $$('.px-layer', box), copy = $('.px-copy', box), mx = 0, tx = 0, raf = null;
    function paint() {
      raf = null;
      var y = Math.min(window.scrollY, box.offsetHeight);
      mx += (tx - mx) * .08;
      layers.forEach(function (el) { el.style.transform = 'translate3d(' + (mx * el.dataset.m).toFixed(1) + 'px,' + (y * el.dataset.k).toFixed(1) + 'px,0)'; });
      copy.style.opacity = Math.max(0, 1 - y / (box.offsetHeight * .5)).toFixed(2);
      if (Math.abs(tx - mx) > .002) raf = requestAnimationFrame(paint);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(paint); }
    window.addEventListener('scroll', kick, { passive: true });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      box.addEventListener('pointermove', function (e) { var r = box.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; kick(); });
      box.addEventListener('pointerleave', function () { tx = 0; kick(); });
    }
    paint();
  }

  /* ---------- Letter accordion: one panel per letter of a place's name ---------- */
  function letterAccordion(it, withHead) {
    var st = list(it.story), word = String(it.spell || it.name || '').toUpperCase().replace(/[^A-Z]/g, '').split('');
    if (!st.length || !word.length) return '';
    var n = word.length;
    return '<section class="block acc-sec">' + (withHead ? '<div class="sec-head"><div><p class="kicker">' + esc(it.where || '') + '</p><h2>' + esc(it.name) + ', letter by letter</h2><p class="lede">' + esc(it.story_intro || 'Hover over a letter, or tap it on a phone, to open that part of the trip.') + '</p></div></div>' : '') +
      '<div class="acc">' + word.map(function (ch, i) {
        var s = st[i] || {}, t = s.title || 'More soon';
        return '<button class="acc-p" style="--i:' + i + '" aria-expanded="false">' + (s.image ? '<img class="acc-img" src="' + esc(s.image) + '" alt="" loading="lazy">' : '') +
          '<span class="acc-letter" aria-hidden="true">' + ch + '</span><span class="acc-side" aria-hidden="true">' + esc(t) + '</span>' +
          '<span class="acc-body"><span class="acc-num">' + String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') + '</span><span class="acc-t">' + esc(t) + '</span>' + (s.text ? '<span class="acc-x">' + esc(s.text) + '</span>' : '') + '</span></button>';
      }).join('') + '</div></section>';
  }
  function bindAccordions() {
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    $$('.acc').forEach(function (acc) {
      var ps = $$('.acc-p', acc), timer = null;
      function open(p) { ps.forEach(function (x) { var on = x === p; x.classList.toggle('on', on); x.setAttribute('aria-expanded', on ? 'true' : 'false'); }); }
      ps.forEach(function (p) {
        p.addEventListener('click', function () { open(p); });
        p.addEventListener('focus', function () { open(p); });
        if (fine) {
          p.addEventListener('mouseenter', function () { clearTimeout(timer); timer = setTimeout(function () { open(p); }, 90); });
          p.addEventListener('mouseleave', function () { clearTimeout(timer); });
        }
      });
      open(ps[0]);
      if (reduce || !window.IntersectionObserver) { acc.classList.add('in'); return; }
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { acc.classList.add('in'); io.disconnect(); } }, { threshold: .2 });
      io.observe(acc);
    });
  }

  function renderTravel(site, d) {
    var items = list(d.items).filter(validItem), BY = {};
    items.forEach(function (it) { BY[it.id] = it; });
    var areas = []; items.forEach(function (it) { if (it.area && areas.indexOf(it.area) === -1) areas.push(it.area); });
    // states (or regions) for the list beside the map: the item's own "state", else the first part of "where"
    var STATES = [], ST = {}, stPhoto = d.states_photo || (d.cover && d.cover.photo) || '';
    items.forEach(function (it) { var k = it.state || String(it.where || '').split(',')[0].trim() || it.area || 'Elsewhere'; if (!ST[k]) { ST[k] = []; STATES.push(k); } ST[k].push(it); it._state = k; });
    var stories = list(d.items).filter(function (it) { return list(it.story).length; }).map(function (it) { return letterAccordion(it, true); }).join('');
    $('#main').innerHTML = travelCover(site.sections.travel, d.intro, d.cover) + '<div class="wrap">' +
      '<section class="block"><h2 class="sr">Travel map</h2><div class="map-tools">' +
        '<div class="tabs" role="group" aria-label="Show on map" id="kindTabs">' + ['all', 'itinerary', 'roadtrip', 'place'].map(function (k, i) { return '<button class="tab" aria-pressed="' + (i === 0) + '" data-v="' + k + '">' + ({ all: 'Everything', itinerary: 'Itineraries', roadtrip: 'Road trips', place: 'Places to visit' })[k] + '</button>'; }).join('') + '</div>' +
        '<div class="tabs" role="group" aria-label="Jump to region" id="areaTabs"><button class="tab" data-v="">Whole map</button>' + areas.map(function (a) { return '<button class="tab" data-v="' + esc(a) + '">' + esc(a) + '</button>'; }).join('') + '</div></div>' +
        '<div class="atlas-wrap"><div class="atlas" id="atlas"><div id="map" role="region" aria-label="Interactive travel map"></div></div>' +
          '<aside class="st" id="states" aria-label="States and places"' + (stPhoto ? ' style="--st-img:url(\'' + esc(stPhoto) + '\')"' : '') + '><button class="st-x" id="stClose" aria-label="Hide the list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 L21 21 M21 3 L3 21" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button><div class="st-in" id="stIn"></div></aside>' +
          '<button class="st-open" id="stOpen" hidden>States</button><aside class="info" id="info" aria-live="polite" hidden></aside></div></section>' + stories +
      '<section class="block"><div class="sec-head"><div><h2>Everything on the map</h2><p class="lede">Uses the same filter as the map. Each itinerary has its own page.</p></div></div><div class="tcards" id="tcards">' +
        items.map(function (it) { return '<article class="tcard" data-type="' + it.type + '">' + ph(it.image, it.tone, '', '', it.name) + '<div class="body">' + tagHTML(it.type) + '<h3>' + esc(it.name) + '</h3><p class="where">' + esc(it.where) + '</p><p>' + esc(it.blurb) + '</p><div class="acts"><button class="ghost-btn" data-show="' + esc(it.id) + '">Show on map</button>' + (it.has_page ? '<a class="go-btn" href="' + tripHref(it) + '">Open itinerary</a>' : '') + '</div></div></article>'; }).join('') +
      '</div></section></div>';
    bindParallax();
    bindAccordions();

    var info = $('#info'), kind = 'all', selected = null, map = null, layers = {}, stIn = $('#stIn'), stBox = $('#states'), curState = null;
    function infoHTML(it) {
      var facts = list(it.facts).map(function (f) { return '<dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd>'; }).join('');
      return '<button class="x" aria-label="Close details">×</button>' + ph(it.image, it.tone, '', '', it.name) + tagHTML(it.type) + '<h3>' + esc(it.name) + '</h3><p class="where">' + esc(it.where) + '</p><p>' + esc(it.blurb) + '</p>' +
        (facts ? '<dl class="facts">' + facts + '</dl>' : '') + '<div class="acts">' + (it.has_page ? '<a class="go-btn" href="' + tripHref(it) + '">Open itinerary</a>' : '<span class="soon">Itinerary coming soon</span>') + '<button class="ghost-btn" data-zoom="' + esc(it.id) + '">Zoom here</button></div>';
    }
    function flyTo(pts) {
      if (!map) return;
      var desk = window.innerWidth > 860;
      var b = L.latLngBounds(pts);
      var right = desk && !stBox.classList.contains('closed') ? stBox.offsetWidth + 40 : 40;
      map.flyToBounds(b, { paddingTopLeft: [desk && selected ? 360 : 40, 40], paddingBottomRight: [right, 40], maxZoom: pts.length > 1 ? 10 : 11, duration: reduce ? 0 : 1 });
    }
    function select(id, fly) {
      selected = id ? BY[id] : null;
      items.forEach(function (it) { var L2 = layers[it.id]; if (L2 && L2.pin) { var el = L2.pin.getElement(); if (el) el.classList.toggle('active', !!selected && selected.id === it.id); } if (L2 && L2.line) L2.line.setStyle({ weight: selected && selected.id === it.id ? 6 : 4 }); });
      info.innerHTML = selected ? infoHTML(selected) : ''; info.hidden = !selected;
      if (selected && selected._state !== curState) showState(selected._state); else markPlaces();
      if (selected && fly) flyTo(pointsOf(selected));
    }
    /* ---- States list beside the map: states first; a state opens its places; a place opens its card ---- */
    function visible(it) { return kind === 'all' || it.type === kind; }
    function stItems(k) { return ST[k].filter(visible); }
    function showStates() {
      curState = null;
      stIn.innerHTML = '<p class="st-k">States</p><ul class="st-list">' + STATES.filter(function (k) { return stItems(k).length; }).map(function (k, i) { return '<li style="--i:' + i + '"><button class="st-b" data-state="' + esc(k) + '">' + esc(k) + '</button></li>'; }).join('') + '</ul>';
      markView();
    }
    function showState(k, fly) {
      curState = k;
      stIn.innerHTML = '<button class="st-k st-back" data-back>‹ States</button><p class="st-sub">' + esc(k) + '</p><ul class="st-list st-places">' + stItems(k).map(function (it, i) { return '<li style="--i:' + i + '"><button class="st-b" data-place="' + esc(it.id) + '">' + esc(it.name) + '</button></li>'; }).join('') + '</ul>';
      markPlaces(); stIn.scrollTop = 0;
      if (fly) { var pts = []; stItems(k).forEach(function (it) { pts = pts.concat(pointsOf(it)); }); if (pts.length) flyTo(pts); }
    }
    function markPlaces() { $$('[data-place]', stIn).forEach(function (b) { b.classList.toggle('on', !!selected && selected.id === b.dataset.place); }); }
    // moving the map dims the states that are out of view
    function markView() {
      if (!map || curState) return;
      var bounds = map.getBounds();
      $$('[data-state]', stIn).forEach(function (b) { b.classList.toggle('dim', !ST[b.dataset.state].some(function (it) { return pointsOf(it).some(function (pt) { return bounds.contains(pt); }); })); });
    }
    stIn.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.state) showState(t.dataset.state, true);
      else if (t.hasAttribute('data-back')) { select(null); showStates(); var all = []; items.filter(visible).forEach(function (it) { all = all.concat(pointsOf(it)); }); if (all.length) flyTo(all); }
      else if (t.dataset.place) select(t.dataset.place, true);
    });
    $('#stClose').addEventListener('click', function () { stBox.classList.add('closed'); $('#stOpen').hidden = false; });
    $('#stOpen').addEventListener('click', function () { stBox.classList.remove('closed'); this.hidden = true; });
    info.addEventListener('click', function (e) { if (e.target.closest('.x')) { select(null); return; } var z = e.target.closest('[data-zoom]'); if (z) flyTo(pointsOf(BY[z.dataset.zoom])); });

    function buildMap() {
      map = L.map('map', { worldCopyJump: true, zoomSnap: .5 });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
      var terr = cssVar('--terracotta') || '#B65A36';
      items.forEach(function (it) {
        var group = L.layerGroup(), entry = { group: group };
        if (it.type === 'roadtrip') {
          var pts = pointsOf(it);
          entry.line = L.polyline(pts, { color: terr, weight: 4, dashArray: '6 8', lineCap: 'round' }).addTo(group);
          entry.line.on('click', function () { select(it.id, true); });
          list(it.stops).forEach(function (s, i) {
            var m = L.circleMarker([+s.lat, +s.lng], { radius: 6, color: terr, weight: 2.5, fillColor: '#FFFDF9', fillOpacity: 1 }).addTo(group);
            m.bindTooltip(esc(s.name), { direction: 'top', className: 'stop-tip', offset: [0, -6] });
            m.on('click', function () { select(it.id, true); });
          });
        } else {
          var color = it.type === 'itinerary' ? '#B65A36' : '#657D60';
          entry.pin = L.marker([+it.lat, +it.lng], { icon: L.divIcon({ className: 'pin-icon', html: pinSVG(color), iconSize: [30, 40], iconAnchor: [15, 40] }), title: it.name, alt: it.name, keyboard: true, riseOnHover: true }).addTo(group);
          entry.pin.bindTooltip(esc(it.name), { direction: 'top', className: 'stop-tip', offset: [0, -40] });
          entry.pin.on('click', function () { select(it.id, true); });
        }
        group.addTo(map); layers[it.id] = entry;
      });
      var all = []; items.forEach(function (it) { all = all.concat(pointsOf(it)); });
      if (all.length) map.fitBounds(all, { padding: [40, 40], maxZoom: 6 }); else map.setView([15, 100], 3);
      $$('#areaTabs .tab').forEach(function (b) { b.addEventListener('click', function () { var pts = []; items.forEach(function (it) { if (!b.dataset.v || it.area === b.dataset.v) pts = pts.concat(pointsOf(it)); }); if (pts.length) map.flyToBounds(pts, { padding: [40, 40], maxZoom: 9, duration: reduce ? 0 : 1 }); }); });
      map.on('moveend', markView);
      setKind(kind);
      var focus = qs('focus');
      if (focus && BY[focus]) setTimeout(function () { $('#atlas').scrollIntoView({ block: 'center' }); select(focus, true); }, 200);
    }
    function mapFailed(err) {
      map = null; console.error(err);
      $('#atlas').innerHTML = '<div class="map-msg">The map couldn’t load right now. Everything is listed below.' + (err ? '<br><small>(' + esc(err.message || err) + ')</small>' : '') + '</div>';
    }
    withLeaflet(function () { try { buildMap(); } catch (err) { mapFailed(err); } }, mapFailed);
    function setKind(k) {
      kind = k;
      $$('#kindTabs .tab').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === k ? 'true' : 'false'); });
      items.forEach(function (it) { var show = k === 'all' || it.type === k, e = layers[it.id]; if (map && e) { if (show) e.group.addTo(map); else map.removeLayer(e.group); } });
      $$('#tcards .tcard').forEach(function (c) { c.hidden = !(k === 'all' || c.dataset.type === k); });
      if (selected && k !== 'all' && selected.type !== k) select(null);
      if (curState && stItems(curState).length) showState(curState); else showStates();
    }
    $$('#kindTabs .tab').forEach(function (b) { b.addEventListener('click', function () { setKind(b.dataset.v); }); });
    $('#tcards').addEventListener('click', function (e) {
      var b = e.target.closest('[data-show]'); if (!b) return;
      var it = BY[b.dataset.show]; if (kind !== 'all' && kind !== it.type) setKind('all');
      $('#atlas').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(function () { select(it.id, true); }, reduce ? 0 : 400);
    });
    showStates();
    select(null);
  }

  /* ======================= ITINERARY PAGE ======================= */
  function renderTrip(site, d) {
    var it = list(d.items).filter(function (x) { return x.id === qs('id'); })[0];
    if (!it || !validItem(it)) { $('#main').innerHTML = '<div class="wrap oops"><h1>Trip not found</h1><p><a class="text-link" href="/travel/">Back to the travel map</a></p></div>'; return; }
    document.title = it.name + ' | ' + site.name;
    var photos = list(it.photos), fill = ['hills', 'mountains'];
    var facts = list(it.facts).slice(0, 4).map(function (f) { return '<div><span>' + esc(f.label) + '</span><b>' + esc(f.value) + '</b></div>'; }).join('');
    $('#main').innerHTML = '<div class="wrap"><div class="trip-top"><a class="back-link" href="/travel/">Back to the travel map</a>' +
      '<div class="trip-hero">' + ph(it.image, it.tone, '', '', it.name) + '<div class="cap"><span class="sample">' + TYPE_LABEL[it.type] + '</span><h1>' + esc(it.name) + '</h1><p>' + esc(it.tagline || it.blurb) + '</p></div></div>' +
      (facts ? '<div class="fact-row">' + facts + '</div>' : '') + '</div>' +
      '<div class="trip-grid"><div>' +
        (it.intro ? '<section class="block"><h2>Why go</h2><div class="prose">' + md(it.intro) + '</div></section>' : '') +
        letterAccordion(it, true) +
        (list(it.days).length ? '<section class="block"><div class="sec-head"><div><h2>Day by day</h2><p class="lede">Tap a day to open it.</p></div></div>' + timeline(it.days, 'label') + '</section>' : '') +
        '<section class="block"><h2>Photos from the trip</h2><div class="strip" style="margin-top:18px">' + [0, 1, 2].map(function (j) { return ph(photos[j], j ? fill[j - 1] : it.tone, '', j === 0 && !photos[0] ? 'Trip photo' : '', it.name); }).join('') + '</div></section>' +
      '</div><aside class="trip-aside block"><div class="mini"><div id="miniMap" style="height:260px"></div><div class="acts"><a class="go-btn" href="/travel/?focus=' + encodeURIComponent(it.id) + '">See on the big map</a></div></div>' +
        (list(it.nearby).length ? '<div class="box"><h3>Nearby</h3><ul class="chips" style="margin:0">' + list(it.nearby).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' : '') +
        (it.notes ? '<div class="box"><h3>Notes and tips</h3><div class="lede">' + md(it.notes) + '</div></div>' : '') +
      '</aside></div></div>';
    bindAccordions();
    withLeaflet(function () { try {
      var pts = pointsOf(it), terr = cssVar('--terracotta') || '#B65A36';
      var m = L.map('miniMap', { scrollWheelZoom: false, attributionControl: true, zoomControl: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(m);
      if (pts.length > 1) L.polyline(pts, { color: terr, weight: 4, dashArray: '6 8' }).addTo(m);
      pts.forEach(function (p, i) { var c = L.circleMarker(p, { radius: 6, color: terr, weight: 2.5, fillColor: '#FFFDF9', fillOpacity: 1 }).addTo(m); var name = it.type === 'roadtrip' ? list(it.stops)[i].name : it.name; c.bindTooltip(esc(name), { direction: 'top', className: 'stop-tip', offset: [0, -6] }); });
      if (pts.length > 1) m.fitBounds(pts, { padding: [24, 24] }); else m.setView(pts[0], 11);
    } catch (err) { noMini(); } }, noMini);
    function noMini() { $('#miniMap').innerHTML = '<div class="map-msg" style="position:static;height:100%">Map unavailable right now.</div>'; }
  }

  /* ======================= POST PAGE ======================= */
  function ytEmbed(u) { var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? 'https://www.youtube-nocookie.com/embed/' + m[1] : ''; }
  function renderPost(site, d) {
    var from = qs('from') === 'movement' ? 'movement' : 'mind';
    var pool = from === 'movement' ? list(d.thoughts) : list(d.library);
    var p = pool.filter(function (x) { return x.id === qs('id'); })[0];
    var back = PATH[from], backLabel = 'Back to ' + site.sections[from].label;
    if (!p) { $('#main').innerHTML = '<div class="wrap oops"><h1>Not found</h1><p><a class="text-link" href="' + back + '">' + esc(backLabel) + '</a></p></div>'; return; }
    document.title = p.title + ' | ' + site.name;
    if (from === 'mind') { renderMindPost(site, p); return; }
    var vid = ytEmbed(p.video_url);
    $('#main').innerHTML = '<div class="wrap"><article class="post"><a class="back-link" href="' + back + '">' + esc(backLabel) + '</a>' +
      '<p class="meta">' + esc(TYPE_NAMES[p.type] || 'Thoughts') + (p.meta ? ', ' + esc(p.meta) : '') + '</p><h1>' + esc(p.title) + '</h1>' + (p.summary ? '<p class="lede">' + esc(p.summary) + '</p>' : '') +
      (vid ? '<div class="video"><iframe src="' + vid + '" title="' + esc(p.title) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' : (p.image ? ph(p.image, '', 'cover', '', p.title) : '')) +
      '<div class="prose">' + md(p.body) + '</div>' + (p.link ? '<p><a class="go-btn" href="' + esc(p.link) + '" target="_blank" rel="noopener">Open link</a></p>' : '') + '</article></div>';
  }

  /* Name shown full-screen during the rangoli transition */
  var SITE = null;
  function ptLabel(u, a) {
    var s = (SITE && SITE.sections) || {}, k = { '/mind/': 'mind', '/movement/': 'movement', '/smile/': 'bahja', '/travel/': 'travel' }[u.pathname];
    if (k && s[k]) return s[k].label;
    if (u.pathname === '/') return 'Home';
    if (u.pathname === '/trip/') return 'Itinerary';
    return (a.textContent || '').trim().slice(0, 40) || 'Next';
  }
  /* ---------- Page transition: a falling blind where the browser can do it, otherwise fade out and in ---------- */
  var BLIND = 'onpagereveal' in window;
  function toMovement(u) { return /^\/movement\//.test(u.pathname) || (u.pathname === '/post/' && u.searchParams.get('from') === 'movement'); }
  window.addEventListener('pageswap', function (e) { if (e.viewTransition && e.activation && e.activation.entry && toMovement(new URL(e.activation.entry.url))) e.viewTransition.skipTransition(); }); // the rangoli has already played
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search) || /^\/admin/.test(u.pathname)) return;
    // the rangoli line plays only on the way into Movement or one of its posts
    if (toMovement(u)) { e.preventDefault(); ptLeave(u.href, ptLabel(u, a)); return; }
    if (BLIND) return; // the browser drops the old page like a falling blind (see site.css)
    e.preventDefault();
    root.classList.add('leaving');
    setTimeout(function () { location.href = u.href; }, 400);
  });
  window.addEventListener('pageshow', function () { root.classList.remove('leaving'); });

  /* ---------- Boot ---------- */
  function getJSON(name) { return fetch('/content/' + name + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(name); return r.json(); }); }
  var DATA = { home: 'home', mind: 'mind', movement: 'movement', bahja: 'bahja', travel: 'travel', trip: 'travel', post: qs('from') === 'movement' ? 'movement' : 'mind' };
  var RENDER = { home: renderHome, mind: renderMind, movement: renderMovement, bahja: renderBahja, travel: renderTravel, trip: renderTrip, post: renderPost };
  var NAV = { trip: 'travel', post: DATA.post };
  root.setAttribute('data-path', NAV[page] || page);
  Promise.all([getJSON('site'), DATA[page] ? getJSON(DATA[page]) : Promise.resolve(null)]).then(function (res) {
    var site = res[0], d = res[1] || {};
    SITE = site;
    $('#siteHeader').innerHTML = header(site, NAV[page] || page);
    bindHeader();
    $('#siteFooter').innerHTML = footer(site);
    RENDER[page](site, d);
    bindTheme();
    root.classList.add('ready');
    ptArrive();
  }).catch(function (err) {
    root.classList.add('ready'); root.classList.remove('pt-in');
    console.error(err);
    $('#main').innerHTML = '<div class="wrap oops"><h1>Something went wrong</h1><p>The page content couldn’t load. Please refresh in a moment.</p><p><small>Details for Claude: ' + esc(err && (err.message || err)) + '</small></p></div>';
  });
})();
