/* =====================================================================
   GRAND LINE — map engine
   Renders islands/nodes from window.ROADMAP, draws the dotted route,
   tracks progress in localStorage, sails the ship, counts the bounty.
   ===================================================================== */
(function () {
  'use strict';

  var R = window.ROADMAP;
  var NS = 'http://www.w3.org/2000/svg';
  var ROW_H = 172, FIELD_TOP = 46, FIELD_BOTTOM = 74;

  window.__errs = [];
  window.addEventListener('error', function (e) { window.__errs.push(String(e.message)); });

  /* ---------- helpers ---------- */

  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function berry(n) { return '\u0E3F' + n.toLocaleString('en-US'); }
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }

  /* ---------- ambient sea & sky effects ---------- */

  var AMBIENT = {
    'east-blue':     { clouds: 2, gulls: 2, glints: 4, foam: 3 },
    'alabasta':      { clouds: 1, gulls: 1, glints: 3, sand: 6 },
    'skypiea':       { clouds: 3, glints: 2, bubbles: 6 },
    'water-seven':   { clouds: 2, gulls: 2, glints: 5, foam: 4 },
    'thriller-bark': { fog: 2, wisps: 6 },
    'marineford':    { clouds: 1, gulls: 1, glints: 3, embers: 6 },
    'punk-hazard':   { glints: 2, embers: 6, snow: 7 },
    'wano':          { clouds: 1, gulls: 1, glints: 3, petals: 8 },
    'finale':        { sparks: 10 },
    'hero':          { clouds: 1, gulls: 2 }
  };

  function rnd(min, max) { return min + Math.random() * (max - min); }

  function ambSpan(cls, opts) {
    var s = el('span', cls);
    s.style.left = opts.x + '%';
    s.style.top = opts.y + '%';
    if (opts.w) s.style.width = opts.w + 'px';
    if (opts.h) s.style.height = opts.h + 'px';
    if (opts.dur) s.style.animationDuration = opts.dur + 's';
    s.style.animationDelay = (opts.delay || 0) + 's';
    if (opts.vars) for (var k in opts.vars) s.style.setProperty(k, opts.vars[k]);
    return s;
  }

  function buildAmbient(sec, kind) {
    var cfg = AMBIENT[kind];
    if (!cfg) return;
    var wrap = el('div', 'ambient');
    wrap.setAttribute('aria-hidden', 'true');
    var H = sec.offsetHeight || 900;
    var i, s, dur;

    for (i = 0; i < (cfg.clouds || 0); i++) {
      dur = rnd(75, 140);
      wrap.appendChild(ambSpan('amb-cloud', { x: -5, y: rnd(3, 30), w: rnd(90, 190), h: rnd(26, 46), dur: dur, delay: -rnd(0, dur) }));
    }
    for (i = 0; i < (cfg.gulls || 0); i++) {
      dur = rnd(19, 34);
      s = ambSpan('amb-gull', { x: -5, y: rnd(6, 26), dur: dur, delay: -rnd(0, dur) });
      s.innerHTML = '<svg aria-hidden="true"><use href="#i-gull"/></svg>';
      wrap.appendChild(s);
    }
    for (i = 0; i < (cfg.glints || 0); i++) {
      dur = rnd(2.5, 5);
      wrap.appendChild(ambSpan('amb-glint', { x: rnd(4, 92), y: rnd(60, 93), dur: dur, delay: -rnd(0, dur) }));
    }
    for (i = 0; i < (cfg.foam || 0); i++) {
      dur = rnd(4, 8);
      wrap.appendChild(ambSpan('amb-foam', { x: rnd(3, 92), y: rnd(80, 95), dur: dur, delay: -rnd(0, dur) }));
    }
    for (i = 0; i < (cfg.petals || 0); i++) {
      dur = rnd(9, 17);
      wrap.appendChild(ambSpan('amb-petal', { x: rnd(2, 96), y: 0, dur: dur, delay: -rnd(0, dur),
        vars: { '--fall': (H * rnd(0.85, 1.05)) + 'px', '--sway': rnd(14, 40) + 'px' } }));
    }
    for (i = 0; i < (cfg.embers || 0); i++) {
      dur = rnd(5, 10);
      wrap.appendChild(ambSpan('amb-ember', { x: rnd(2, 96), y: rnd(48, 88), dur: dur, delay: -rnd(0, dur),
        vars: { '--rise': -rnd(120, 220) + 'px' } }));
    }
    for (i = 0; i < (cfg.snow || 0); i++) {
      dur = rnd(8, 15);
      wrap.appendChild(ambSpan('amb-snow', { x: rnd(2, 96), y: 0, dur: dur, delay: -rnd(0, dur),
        vars: { '--fall': (H * rnd(0.8, 1.05)) + 'px' } }));
    }
    for (i = 0; i < (cfg.wisps || 0); i++) {
      dur = rnd(7, 13);
      wrap.appendChild(ambSpan('amb-wisp', { x: rnd(3, 94), y: rnd(40, 88), dur: dur, delay: -rnd(0, dur),
        vars: { '--rise': -rnd(110, 200) + 'px' } }));
    }
    for (i = 0; i < (cfg.fog || 0); i++) {
      dur = rnd(26, 40);
      wrap.appendChild(ambSpan('amb-fog', { x: rnd(-6, 55), y: rnd(30, 72), dur: dur, delay: -rnd(0, dur) }));
    }
    for (i = 0; i < (cfg.sand || 0); i++) {
      dur = rnd(5, 11);
      wrap.appendChild(ambSpan('amb-sand', { x: -2, y: rnd(58, 92), dur: dur, delay: -rnd(0, dur) }));
    }
    for (i = 0; i < (cfg.bubbles || 0); i++) {
      dur = rnd(7, 14);
      wrap.appendChild(ambSpan('amb-bubble', { x: rnd(4, 94), y: rnd(55, 92), dur: dur, delay: -rnd(0, dur),
        vars: { '--rise': -rnd(160, 300) + 'px' } }));
    }
    for (i = 0; i < (cfg.sparks || 0); i++) {
      dur = rnd(2.5, 6);
      wrap.appendChild(ambSpan('amb-spark', { x: rnd(3, 94), y: rnd(8, 92), dur: dur, delay: -rnd(0, dur) }));
    }
    sec.appendChild(wrap);
  }

  /* ---------- state ---------- */

  var storeKey = R.meta.storeKey;
  var state = { modules: {}, treasures: {} };
  try {
    var raw = localStorage.getItem(storeKey);
    if (raw) {
      var parsed = JSON.parse(raw);
      state.modules = parsed.modules || {};
      state.treasures = parsed.treasures || {};
    }
  } catch (e) { /* fresh start */ }

  function save() {
    try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }

  function isCleared(id) { return !!(state.modules[id] || state.treasures[id]); }

  /* global ordered module list */
  var order = [];
  R.islands.forEach(function (isl) {
    isl.modules.forEach(function (m) { m._island = isl; order.push(m); });
  });

  function nextModule() {
    for (var i = 0; i < order.length; i++) if (!isCleared(order[i].id)) return order[i];
    return null;
  }

  function unitsCleared() {
    var c = 0, i;
    for (i = 0; i < order.length; i++) if (isCleared(order[i].id)) c++;
    R.capstone.treasures.forEach(function (t) { if (isCleared(t.id)) c++; });
    return c;
  }
  var UNITS_TOTAL = order.length + R.capstone.treasures.length;

  function bountyEarned() {
    var b = 0, i;
    for (i = 0; i < order.length; i++) if (isCleared(order[i].id)) b += order[i].bounty;
    R.capstone.treasures.forEach(function (t) { if (isCleared(t.id)) b += t.bounty; });
    return b;
  }

  function bountyTotal() {
    var b = 0;
    order.forEach(function (m) { b += m.bounty; });
    R.capstone.treasures.forEach(function (t) { b += t.bounty; });
    return b;
  }

  function hoursTotal() {
    var h = 0;
    order.forEach(function (m) { h += m.est; });
    return h;
  }

  function rankFor(units) {
    var name = R.ranks[0].name;
    R.ranks.forEach(function (r) { if (units >= r.at) name = r.name; });
    return name;
  }

  /* ---------- island rendering ---------- */

  var islandsRoot = $('#islands');
  var prevSea = '#10141d'; // hero bottom color

  /* single ship marker — paintProgress docks it to the current node */
  var shipEl = document.createElementNS(NS, 'svg');
  shipEl.setAttribute('class', 'ship');
  shipEl.setAttribute('aria-hidden', 'true');
  var shipUseEl = document.createElementNS(NS, 'use');
  shipUseEl.setAttribute('href', '#i-ship');
  shipEl.appendChild(shipUseEl);

  R.islands.forEach(function (isl, idx) {
    var sec = el('section', 'island' + (isl.dark ? ' dark' : ''));
    sec.id = isl.id;
    sec.setAttribute('aria-labelledby', isl.id + '-title');
    sec.style.setProperty('--i-accent', isl.theme.accent);
    sec.style.setProperty('--i-accent2', isl.theme.accent2);
    sec.style.setProperty('--i-sky1', isl.theme.sky1);
    sec.style.setProperty('--i-sky2', isl.theme.sky2);
    sec.style.setProperty('--i-sea', isl.theme.sea);
    sec.style.setProperty('--i-ink', isl.theme.ink);

    /* wave separator */
    var sep = el('div', 'wave-sep');
    sep.style.setProperty('--wave-fill', isl.theme.sky1);
    sep.style.setProperty('--wave-from', prevSea);
    sep.innerHTML = '<svg class="w-back" aria-hidden="true"><use href="#i-wave"/></svg>' +
                    '<svg class="w-front" aria-hidden="true"><use href="#i-wave"/></svg>';
    sec.appendChild(sep);
    prevSea = isl.theme.sea;

    var sil = document.createElementNS(NS, 'svg');
    sil.setAttribute('class', 'sil');
    sil.setAttribute('aria-hidden', 'true');
    var silUse = document.createElementNS(NS, 'use');
    silUse.setAttribute('href', '#sil-' + isl.silhouette);
    sil.appendChild(silUse);
    sec.appendChild(sil);

    var hours = isl.modules.reduce(function (a, m) { return a + m.est; }, 0);
    sec.appendChild(el('div', 'island-head',
      '<p class="island-arc">' + esc(isl.arc) + '</p>' +
      '<h2 class="island-name" id="' + isl.id + '-title">' + esc(titleCase(isl.name)) + '</h2>' +
      '<p class="island-blurb">' + esc(isl.blurb) + '</p>'
    ));
    sec.appendChild(el('p', 'island-count',
      isl.modules.length + ' modules \u00B7 \u2248' + hours + ' hours \u00B7 ' + berry(moduleBounty(isl)) + ' bounty pool'
    ));

    var field = el('div', 'node-field');
    field.style.height = (FIELD_TOP + (isl.modules.length - 1) * ROW_H + FIELD_BOTTOM) + 'px';

    var route = document.createElementNS(NS, 'svg');
    route.setAttribute('class', 'route');
    var under = document.createElementNS(NS, 'path'); under.setAttribute('class', 'route-under');
    var main = document.createElementNS(NS, 'path'); main.setAttribute('class', 'route-main');
    route.appendChild(under); route.appendChild(main);
    field.appendChild(route);

    /* nodes — guaranteed serpentine: alternate sides, jitter the offset */
    var seedIdx = Math.round(hashPhase(isl.id) * 10);
    isl.modules.forEach(function (m, i) {
      var side = (i % 2 === 0) ? -1 : 1;
      var off = 20 + ((i * 53 + seedIdx) % 9);
      var x = Math.max(17, Math.min(83, 50 + side * off));
      var y = FIELD_TOP + i * ROW_H;
      m._x = x; m._y = y;

      var node = el('button', 'node');
      node.type = 'button';
      node.dataset.id = m.id;
      node.style.left = x + '%';
      node.style.top = y + 'px';
      node.setAttribute('aria-label', m.title + ' \u2014 ' + berry(m.bounty) + ' bounty');
      node.innerHTML =
        '<span class="node-face"><span class="node-num">' + (i + 1) + '</span></span>' +
        '<span class="node-bounty">' + berry(shortBounty(m.bounty)) + '</span>';
      field.appendChild(node);
    });

    field.appendChild(shipEl);
    sec.appendChild(field);
    buildAmbient(sec, isl.id);
    islandsRoot.appendChild(sec);

    /* finale separator for last island handled by finale's own styling */
    if (idx === R.islands.length - 1) {
      var fin = $('#finale');
      var fsep = el('div', 'wave-sep');
      fsep.style.setProperty('--wave-fill', '#1c1a14');
      fsep.style.setProperty('--wave-from', isl.theme.sea);
      fsep.innerHTML = '<svg class="w-back" aria-hidden="true"><use href="#i-wave"/></svg>' +
                       '<svg class="w-front" aria-hidden="true"><use href="#i-wave"/></svg>';
      fin.insertBefore(fsep, fin.firstChild);
    }
  });

  function moduleBounty(isl) {
    return isl.modules.reduce(function (a, m) { return a + m.bounty; }, 0);
  }
  function titleCase(s) {
    return s.toLowerCase().replace(/(^|\s|-)([a-z])/g, function (_, a, b) { return a + b.toUpperCase(); });
  }
  function shortBounty(n) {
    if (n >= 100000000) return (n / 1000000) + 'M';
    return n.toLocaleString('en-US');
  }
  function hashPhase(id) {
    var h = 0, i;
    for (i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return (h % 628) / 100;
  }

  /* ---------- route drawing ---------- */

  function drawRoutes() {
    R.islands.forEach(function (isl) {
      var sec = document.getElementById(isl.id);
      if (!sec) return;
      var field = $('.node-field', sec);
      var route = $('.route', sec);
      if (!field || !route) return;
      var w = field.clientWidth, h = field.clientHeight;
      route.setAttribute('width', w);
      route.setAttribute('height', h);
      var pts = isl.modules.map(function (m) {
        return { x: m._x / 100 * w, y: m._y };
      });
      var d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (var i = 1; i < pts.length; i++) {
        var p0 = pts[i - 1], p1 = pts[i];
        var dx = (p1.x - p0.x) * 0.45;
        d += ' C ' + (p0.x + dx).toFixed(1) + ' ' + p0.y.toFixed(1) +
             ', ' + (p1.x - dx).toFixed(1) + ' ' + p1.y.toFixed(1) +
             ', ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1);
      }
      $('.route-under', sec).setAttribute('d', d);
      $('.route-main', sec).setAttribute('d', d);
    });
  }

  /* ---------- progress painting ---------- */

  function paintProgress(initial) {
    var next = nextModule();
    var nextId = next ? next.id : null;

    order.forEach(function (m) {
      var node = $('.node[data-id="' + m.id + '"]');
      if (!node) return;
      var cleared = isCleared(m.id);
      node.classList.toggle('cleared', cleared);
      node.classList.toggle('next', m.id === nextId);
      node.classList.toggle('locked', !cleared && m.id !== nextId);
      var face = $('.node-face', node);
      var old = $('.node-check', node);
      if (old) old.remove();
      if (cleared && !$('.node-check', node)) {
        var chk = el('span', 'node-check');
        chk.innerHTML = '<svg aria-hidden="true"><use href="#i-check"/></svg>';
        face.appendChild(chk);
      }
      var lock = $('.node-lock', node);
      if (!cleared && m.id !== nextId && !lock) {
        var lk = el('span', 'node-lock');
        lk.innerHTML = '<svg aria-hidden="true"><use href="#i-lock"/></svg>';
        face.appendChild(lk);
      } else if ((cleared || m.id === nextId) && lock) {
        lock.remove();
      }
    });

    R.capstone.treasures.forEach(function (t) {
      var row = $('.treasure[data-id="' + t.id + '"]');
      if (row) row.classList.toggle('done', isCleared(t.id));
    });

    /* ship position — one marker, docked at the current (next) node */
    var target = next || order[order.length - 1];
    if (target) {
      var isl = target._island;
      var sec = document.getElementById(isl.id);
      var field = $('.node-field', sec);
      if (shipEl.parentElement !== field) field.appendChild(shipEl);
      var w = field.clientWidth;
      if (initial) shipEl.style.transition = 'none';
      shipEl.style.left = (target._x / 100 * w) + 'px';
      shipEl.style.top = target._y + 'px';
      if (initial) { void shipEl.getBoundingClientRect(); shipEl.style.transition = ''; }
    }

    /* counters */
    var units = unitsCleared();
    var earned = bountyEarned();
    $('#rankChip').textContent = rankFor(units);
    $('#progressMini').textContent = units + ' / ' + UNITS_TOTAL;
    $('#progressFill').style.width = (units / UNITS_TOTAL * 100).toFixed(1) + '%';
    animateBounty(earned, initial);

    paintFinale();
    paintRail();
  }

  /* ---------- bounty counter ---------- */

  var shownBounty = 0;
  var bountyTimer = null;
  function animateBounty(target, instant) {
    if (bountyTimer) { clearInterval(bountyTimer); bountyTimer = null; }
    var elv = $('#bountyValue');
    if (instant) { shownBounty = target; elv.textContent = target.toLocaleString('en-US'); return; }
    var from = shownBounty, t0 = Date.now(), dur = 800;
    var board = elv.parentElement;
    if (board) {
      board.classList.add('bump');
      setTimeout(function () { board.classList.remove('bump'); }, 450);
    }
    bountyTimer = setInterval(function () {
      var p = Math.min(1, (Date.now() - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      shownBounty = Math.round(from + (target - from) * e);
      elv.textContent = shownBounty.toLocaleString('en-US');
      if (p >= 1) { clearInterval(bountyTimer); bountyTimer = null; }
    }, 16);
  }

  /* ---------- rail ---------- */

  var rail = $('#rail');
  R.islands.forEach(function (isl) {
    var item = el('button', 'rail-item');
    item.type = 'button';
    item.dataset.target = isl.id;
    item.innerHTML = '<span class="rail-dot" aria-hidden="true"></span>' +
                     '<span class="rail-label">' + esc(titleCase(isl.name)) + '</span>';
    item.addEventListener('click', function () {
      document.getElementById(isl.id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    rail.appendChild(item);
  });
  {
    var finItem = el('button', 'rail-item');
    finItem.type = 'button';
    finItem.dataset.target = 'finale';
    finItem.innerHTML = '<span class="rail-dot" aria-hidden="true"></span><span class="rail-label">Laugh Tale</span>';
    finItem.addEventListener('click', function () {
      document.getElementById('finale').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    rail.appendChild(finItem);
  }

  function paintRail() {
    $all('.rail-item', rail).forEach(function (item) {
      var id = item.dataset.target;
      var isl = R.islands.filter(function (x) { return x.id === id; })[0];
      var done = false, active = false;
      if (isl) {
        done = isl.modules.every(function (m) { return isCleared(m.id); });
      } else {
        done = R.capstone.treasures.every(function (t) { return isCleared(t.id); });
      }
      item.classList.toggle('done', done);
      item.classList.toggle('active', activeId === id);
    });
  }

  var activeId = null;
  var secObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { activeId = en.target.id; paintRail(); setTopbarAccent(accentFromActive()); }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  R.islands.forEach(function (isl) { secObserver.observe(document.getElementById(isl.id)); });
  secObserver.observe(document.getElementById('finale'));

  /* header accent follows the active island */
  var GOLD_ACCENT = '#d9a441';
  function accentFromActive() {
    if (window.scrollY < 340) return GOLD_ACCENT;
    if (activeId === 'finale' || !activeId) return GOLD_ACCENT;
    var isl = R.islands.filter(function (x) { return x.id === activeId; })[0];
    if (!isl) return GOLD_ACCENT;
    return isl.dark ? isl.theme.accent2 : isl.theme.accent;
  }
  function setTopbarAccent(color) {
    document.documentElement.style.setProperty('--topbar-accent', color);
  }
  var accTick = 0;
  window.addEventListener('scroll', function () {
    var now = Date.now();
    if (now - accTick < 140) return;
    accTick = now;
    setTopbarAccent(accentFromActive());
  }, { passive: true });
  setTopbarAccent(GOLD_ACCENT);

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
    });
  }, { threshold: 0.04 });
  $all('.island').forEach(function (s) { revealObserver.observe(s); });

  /* ---------- finale ---------- */

  var treasureList = $('#treasureList');
  R.capstone.treasures.forEach(function (t) {
    var row = el('button', 'treasure');
    row.type = 'button';
    row.dataset.id = t.id;
    row.innerHTML =
      '<span class="treasure-box" aria-hidden="true"><svg><use href="#i-check"/></svg></span>' +
      '<span class="treasure-body"><span class="treasure-title">' + esc(t.title) + '</span>' +
      '<span class="treasure-desc" style="display:block">' + esc(t.desc) + '</span></span>' +
      '<span class="treasure-bounty">' + berry(shortBounty(t.bounty)) + '</span>';
    row.setAttribute('aria-pressed', 'false');
    row.addEventListener('click', function () { toggleUnit(t, 'treasure'); });
    treasureList.appendChild(row);
  });

  function paintFinale() {
    var units = unitsCleared();
    $('#finaleStats').innerHTML =
      '<div class="finale-stat"><b>' + berry(bountyEarned().toLocaleString('en-US')) + '</b><span>bounty earned</span></div>' +
      '<div class="finale-stat"><b>' + units + ' / ' + UNITS_TOTAL + '</b><span>trials cleared</span></div>' +
      '<div class="finale-stat"><b>' + esc(rankFor(units)) + '</b><span>current rank</span></div>';
    $all('.treasure', treasureList).forEach(function (row) {
      row.setAttribute('aria-pressed', row.classList.contains('done') ? 'true' : 'false');
    });
  }

  /* ---------- hero ---------- */

  $('#heroStats').innerHTML =
    '<span class="hero-stat"><strong>' + order.length + '</strong>modules</span>' +
    '<span class="hero-stat"><strong>' + (R.islands.length + 1) + '</strong>islands</span>' +
    '<span class="hero-stat"><strong>\u2248' + hoursTotal() + 'h</strong>of work</span>' +
    '<span class="hero-stat"><strong>' + berry(bountyTotal().toLocaleString('en-US')) + '</strong>total bounty</span>';

  $('#setSail').addEventListener('click', function () {
    document.getElementById(R.islands[0].id).scrollIntoView({ behavior: 'smooth' });
  });
  $('#setSail2').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  var resumeBtn = $('#resumeBtn');
  var nm = nextModule();
  if (nm && unitsCleared() > 0) {
    resumeBtn.hidden = false;
    resumeBtn.addEventListener('click', function () {
      document.getElementById(nm._island.id).scrollIntoView({ behavior: 'smooth' });
    });
  }

  $('#resetBtn').addEventListener('click', function () {
    if (window.confirm('Reset the whole voyage? All cleared modules and treasures will be lost.')) {
      state = { modules: {}, treasures: {} };
      save();
      paintProgress(true);
      toast('The logbook is blank again. Fair winds.');
    }
  });

  $('#repoLink').setAttribute('href', R.meta.repo);

  /* ---------- drawer ---------- */

  var drawer = $('#drawer'), backdrop = $('#drawerBackdrop'), content = $('#drawerContent');
  var drawerOpen = false;
  var lastFocus = null;

  function accentFor(isl) { return isl.dark ? isl.theme.accent2 : isl.theme.accent; }

  function openDrawer(unit, kind) {
    lastFocus = document.activeElement;
    var html = '';
    if (kind === 'module') {
      var isl = unit._island;
      var cleared = isCleared(unit.id);
      var idx = order.indexOf(unit);
      content.style.setProperty('--dw-accent', accentFor(isl));
      html +=
        '<p class="dw-kicker">' + esc(titleCase(isl.name)) + ' \u00B7 ' + esc(isl.arc) + '</p>' +
        '<h3 class="dw-title" id="drawerTitle">' + esc(unit.title) + '</h3>' +
        '<div class="dw-meta">' +
          '<span class="dw-chip">\u2248 ' + unit.est + ' hours</span>' +
          '<span class="dw-chip bounty">' + berry(unit.bounty.toLocaleString('en-US')) + '</span>' +
          (cleared ? '<span class="dw-chip cleared">Cleared</span>' : '') +
        '</div>' +
        '<p class="dw-desc">' + esc(unit.desc) + '</p>' +
        '<div class="dw-section"><h4>Chart your course</h4><ul class="dw-objectives">' +
        unit.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
        '</ul></div>' +
        '<div class="dw-section"><h4>Log pose \u00B7 resources</h4><ul class="dw-resources">' +
        unit.resources.map(function (r) {
          return '<li><a class="res-link" href="' + esc(r.u) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="res-type">' + esc(r.t) + '</span>' +
            '<span><span class="res-name">' + esc(r.n) +
            ' <svg aria-hidden="true"><use href="#i-ext"/></svg></span>' +
            '<span class="res-note" style="display:block">' + esc(r.note) + '</span></span></a></li>';
        }).join('') +
        '</ul></div>' +
        '<div class="dw-checkpoint"><h4>The Trial</h4><p>' + esc(unit.checkpoint) + '</p></div>' +
        '<div class="dw-footer">' +
          '<div class="dw-nav">' +
            '<button type="button" data-nav="-1" aria-label="Previous module"' + (idx === 0 ? ' disabled' : '') + '>\u2190</button>' +
            '<button type="button" data-nav="1" aria-label="Next module"' + (idx === order.length - 1 ? ' disabled' : '') + '>\u2192</button>' +
          '</div>' +
          '<div class="dw-complete">' +
            (cleared
              ? '<button class="btn btn-ghost dw-done" disabled style="color:#2c6e49;border-color:#2c6e49">Cleared \u2014 set sail</button>' +
                '<button class="dw-undo" type="button">Undo (mark uncleared)</button>'
              : '<button class="btn btn-primary dw-clear" type="button">Mark cleared \u2014 + ' + berry(shortBounty(unit.bounty)) + '</button>') +
          '</div>' +
        '</div>';
    } else {
      var tcleared = isCleared(unit.id);
      content.style.setProperty('--dw-accent', '#d9a441');
      html +=
        '<p class="dw-kicker">Laugh Tale \u00B7 The One Piece</p>' +
        '<h3 class="dw-title" id="drawerTitle">' + esc(unit.title) + '</h3>' +
        '<div class="dw-meta"><span class="dw-chip bounty">' + berry(unit.bounty.toLocaleString('en-US')) + '</span>' +
        (tcleared ? '<span class="dw-chip cleared">Claimed</span>' : '') + '</div>' +
        '<p class="dw-desc">' + esc(unit.desc) + '</p>' +
        '<div class="dw-footer"><div class="dw-nav"></div><div class="dw-complete">' +
        (tcleared
          ? '<button class="btn btn-ghost dw-done" disabled style="color:#2c6e49;border-color:#2c6e49">Treasure claimed</button>' +
            '<button class="dw-undo" type="button">Return the treasure</button>'
          : '<button class="btn btn-primary dw-clear" type="button">Claim treasure \u2014 + ' + berry(shortBounty(unit.bounty)) + '</button>') +
        '</div></div>';
    }
    content.innerHTML = html;

    var clearBtn = $('.dw-clear', content);
    if (clearBtn) clearBtn.addEventListener('click', function () { toggleUnit(unit, kind); });
    var undoBtn = $('.dw-undo', content);
    if (undoBtn) undoBtn.addEventListener('click', function () { toggleUnit(unit, kind); });
    $all('[data-nav]', content).forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = order.indexOf(unit) + parseInt(b.dataset.nav, 10);
        if (idx >= 0 && idx < order.length) openDrawer(order[idx], 'module');
      });
    });

    drawer.hidden = false;
    backdrop.hidden = false;
    void drawer.getBoundingClientRect(); // force style flush so the slide-in transition runs
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawerOpen = true;
    document.body.style.overflow = 'hidden';
    $('.drawer-close').focus();
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawerOpen = false;
    document.body.style.overflow = '';
    setTimeout(function () { drawer.hidden = true; backdrop.hidden = true; }, 380);
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
  }

  $('#drawerClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  /* node clicks */
  islandsRoot.addEventListener('click', function (e) {
    var node = e.target.closest('.node');
    if (!node) return;
    var id = node.dataset.id;
    var mod = null;
    order.forEach(function (m) { if (m.id === id) mod = m; });
    if (mod) openDrawer(mod, 'module');
  });

  /* ---------- progress toggling ---------- */

  function toggleUnit(unit, kind) {
    var key = kind === 'module' ? 'modules' : 'treasures';
    var wasCleared = isCleared(unit.id);
    if (wasCleared) {
      delete state[key][unit.id];
      toast('Logbook updated \u2014 ' + berry(shortBounty(unit.bounty)) + ' returned.');
    } else {
      state[key][unit.id] = Date.now();
      save();
      var nodeEl = kind === 'module'
        ? $('.node[data-id="' + unit.id + '"]')
        : $('.treasure[data-id="' + unit.id + '"]');
      if (nodeEl) {
        var r = nodeEl.getBoundingClientRect();
        spawnSparks(r.left + r.width / 2, r.top + r.height / 2);
      }
      toast('Bounty raised \u2014 ' + berry(shortBounty(unit.bounty)) + ' added to your name.');
    }
    save();
    paintProgress(false);
    if (drawerOpen) openDrawer(unit, kind);
  }

  /* ---------- effects ---------- */

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  var SPARK_COLORS = ['#d9a441', '#b3402f', '#2d7f9d', '#f0cf8a', '#e7d6ae'];
  function spawnSparks(x, y) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (var i = 0; i < 14; i++) {
      var s = el('div', 'spark');
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      var ang = Math.random() * Math.PI * 2;
      var dist = 46 + Math.random() * 66;
      s.style.setProperty('--sx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--sy', (Math.sin(ang) * dist - 24) + 'px');
      document.body.appendChild(s);
      (function (n) { setTimeout(function () { n.remove(); }, 850); })(s);
    }
  }

  /* ---------- boot ---------- */

  buildAmbient(document.querySelector('.hero'), 'hero');
  buildAmbient(document.getElementById('finale'), 'finale');

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { drawRoutes(); paintProgress(true); }, 160);
  });

  drawRoutes();
  paintProgress(true);
  window.__roadmapReady = true;

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { drawRoutes(); });
  }
  window.addEventListener('load', drawRoutes);

  if (unitsCleared() === 0) {
    setTimeout(function () {
      toast('Welcome aboard. Open the first node in East Blue to begin.');
    }, 1200);
  }
})();
