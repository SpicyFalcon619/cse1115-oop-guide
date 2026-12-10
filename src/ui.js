(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var sims = {};
  var WIDGETS = window.OOP_WIDGETS || {};
  /* ---------------- pages ---------------- */
  var pages = $$('article.page'), sims = {}, current = null;
  var groups = [];
  function buildNav() {
    var n = 0;
    pages.forEach(function (p) {
      n++; p.dataset.num = n;
      var g = groups.filter(function (x) { return x.name === p.dataset.group; })[0];
      if (!g) { g = { name: p.dataset.group, tag: '', pages: [] }; groups.push(g); }
      g.pages.push(p);
    });
    $('#groups').innerHTML = groups.map(function (g, i) { return '<a href="#' + g.pages[0].id + '" data-g="' + i + '">' + g.name + (g.tag ? '<span class="ct' + (g.tag === 'CT1' ? ' t1' : '') + '">' + g.tag + '</span>' : '') + '</a>'; }).join('');
    pages.forEach(function (p, i) {
      var prev = pages[i - 1], next = pages[i + 1], pg = document.createElement('nav'); pg.className = 'pager'; pg.setAttribute('aria-label', 'Page');
      pg.innerHTML = (prev ? '<a href="#' + prev.id + '"><span>&#8592; PREVIOUS</span><b>' + prev.dataset.title + '</b></a>' : '') + (next ? '<a class="nx" href="#' + next.id + '"><span>NEXT &#8594;</span><b>' + next.dataset.title + '</b></a>' : '');
      if (p.dataset.skip !== '1') {
        var db = document.createElement('button'); db.type = 'button'; db.className = 'btn donebtn'; db.dataset.done = p.id; p.appendChild(db);
      }
      p.appendChild(pg);
    });
  }
  function buildSub(p) {
    var g = groups.filter(function (x) { return x.name === p.dataset.group; })[0];
    $$('#groups a').forEach(function (a) {
      var on = groups[+a.dataset.g] === g; a.setAttribute('aria-current', String(on));
      if (on) { var t = $('#groups'); t.scrollTo({ left: a.offsetLeft - t.clientWidth / 2 + a.clientWidth / 2 }); }
    });
    var hero = $('header.hero', p);
    if (hero && !$('.chips', hero) && g.pages.length > 1) {
      var ch = document.createElement('nav'); ch.className = 'chips'; ch.setAttribute('aria-label', 'Pages in ' + g.name);
      ch.innerHTML = g.pages.map(function (q) { return '<a href="#' + q.id + '" data-p="' + q.id + '"' + (q === p ? ' aria-current="page"' : '') + '><span class="n">' + String(q.dataset.num).padStart(2, '0') + '</span>' + q.dataset.title + (q.dataset.skip === '1' ? '' : '<span class="ok" aria-hidden="true"></span>') + '</a>'; }).join('');
      hero.appendChild(ch);
    }
    refreshDone();
  }
  function doneSet() { try { return JSON.parse(store('cse1115-done') || '{}'); } catch (e) { return {}; } }
  function refreshDone() {
    var d = doneSet(), cnt = 0, tot = 0;
    $$('.chips a[data-p]').forEach(function (a) { var on = !!d[a.dataset.p]; a.classList.toggle('done', on); });
    pages.forEach(function (p) { if (p.dataset.skip !== '1') { tot++; if (d[p.id]) cnt++; } });
    $$('button[data-done]').forEach(function (b) { var on = !!d[b.dataset.done]; b.classList.toggle('on', on); b.innerHTML = on ? '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Understood' : 'Mark this page as understood'; });
    $('#progT').textContent = cnt + '/' + tot; refreshRoute(); $('#progB').style.width = (tot ? cnt / tot * 100 : 0) + '%';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-done]'); if (b) { var d = doneSet(); d[b.dataset.done] = !d[b.dataset.done]; store('cse1115-done', JSON.stringify(d)); refreshDone(); }
  });
  /* ---------- page heroes: numbered kicker, meta line, actions, and a plate ---------- */
  var META = {
    start: '29 pages &middot; about 10 hours with practice', midterm: '10 min',
    arrays: '20 min', 'arrays-2d': '25 min', loops: '15 min',
    'class-object': '20 min', constructors: '30 min', 'init-order': '35 min',
    'pass-value': '25 min', varargs: '10 min', access: '30 min', 'scope-gc': '15 min',
    inheritance: '20 min', super: '25 min', 'object-class': '25 min', encapsulation: '20 min', overloading: '20 min', overriding: '25 min', polymorphism: '35 min', static: '30 min', final: '20 min',
    'q-topic': 'any time', 'q-trimester': 'any time', 'q-last5': '2 h', trace: 'any time', drills: 'any time', compile: '20 min', compare: '30 min', cheat: '10 min'
  };
  var ROUTE = [
    { k: 'Ar', t: 'Arrays', to: 'arrays', pages: ['arrays', 'arrays-2d', 'loops'] },
    { k: 'Cl', t: 'Classes', to: 'class-object', pages: ['class-object', 'constructors', 'init-order'] },
    { k: 'Me', t: 'Methods', to: 'pass-value', pages: ['pass-value', 'varargs', 'access', 'scope-gc'] },
    { k: 'In', t: 'Inheritance', to: 'inheritance', pages: ['inheritance', 'super', 'object-class'] },
    { k: 'Po', t: 'Polymorphism', to: 'encapsulation', pages: ['encapsulation', 'overloading', 'overriding', 'polymorphism'] },
    { k: 'St', t: 'static, final', to: 'static', pages: ['static', 'final'] },
    { k: 'Q', t: 'Questions', to: 'q-topic', pages: ['q-topic', 'q-trimester', 'q-last5'] },
    { k: '30', t: 'Practice', to: 'trace', pages: ['trace', 'drills', 'compile', 'compare', 'cheat'] }
  ];
  function routeSVG() {
    var d = doneSet(), W = 92 + (ROUTE.length - 1) * 72, H = 250, xs = [], o = '<svg class="ill route" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The midterm as a route">';
    ROUTE.forEach(function (r, i) { xs.push([46 + i * 72, i % 2 ? 150 : 70]); });
    o += '<g class="d">';
    for (var i = 0; i < ROUTE.length - 1; i++) o += '<path style="--i:' + i + '" d="M' + xs[i][0] + ' ' + xs[i][1] + ' L' + xs[i + 1][0] + ' ' + xs[i + 1][1] + '"/>';
    o += '</g>';
    ROUTE.forEach(function (r, i) {
      var n = r.pages.filter(function (p) { return d[p]; }).length, st = n === r.pages.length ? 'done' : n ? 'open' : '', x = xs[i][0], y = xs[i][1];
      if (i === ROUTE.length - 1) st += ' goal';
      o += '<a href="#' + r.to + '" class="rnode ' + st + '"><circle cx="' + x + '" cy="' + y + '" r="22"/>' + (i === ROUTE.length - 1 ? '<circle class="ring" cx="' + x + '" cy="' + y + '" r="27"/>' : '') +
        '<text class="k" x="' + x + '" y="' + (y + 1) + '">' + r.k + '</text><text class="s" x="' + x + '" y="' + (y + (i % 2 ? 42 : -32)) + '">' + r.t + '</text>' +
        '<text class="c" x="' + x + '" y="' + (y + (i % 2 ? 56 : -46)) + '">' + n + '/' + r.pages.length + '</text></a>';
    });
    o += '<path id="routepath" class="rpath" d="M' + xs.map(function (x) { return x[0] + ' ' + x[1]; }).join(' L') + '"/><circle class="trav" r="6"><animateMotion dur="11s" repeatCount="indefinite" rotate="auto"><mpath href="#routepath"/></animateMotion></circle>';
    return o + '</svg>';
  }
  function box(x, y, w, h, i, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="--i:' + i + '"/>'; }
  var PLATES = {
    'class-object': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="One class, two objects"><g class="d">' + box(30, 50, 150, 120, 0) + box(300, 30, 190, 66, 1, 'o') + box(300, 124, 190, 66, 2, 'o') + '<path d="M180 90 H300 M180 130 H300" style="--i:3"/><path class="t" d="M286 82 L300 90 L286 98 M286 122 L300 130 L286 138" style="--i:4"/></g><g class="f"><text class="s" x="105" y="96" text-anchor="middle">class Student</text><text class="s" x="105" y="118" text-anchor="middle">the blueprint</text><text class="s ox" x="395" y="68" text-anchor="middle">s1: Rashid, 3.5</text><text class="s ox" x="395" y="162" text-anchor="middle">s2: Amina, 3.9</text><text class="s" x="240" y="82" text-anchor="middle">new</text></g></svg>', 'One blueprint, as many objects as you like. Each object keeps its own copy of the fields.'],
    constructors: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="new makes memory, then runs initialisers, then the constructor"><g class="d">' + box(20, 70, 130, 80, 0) + box(195, 70, 130, 80, 1) + box(370, 70, 130, 80, 2, 'o') + '<path d="M150 110 H195 M325 110 H370" style="--i:3"/><path class="t" d="M180 100 L195 110 L180 120 M355 100 L370 110 L355 120" style="--i:4"/></g><g class="f"><text class="s" x="85" y="106" text-anchor="middle">memory with</text><text class="s" x="85" y="124" text-anchor="middle">default values</text><text class="s" x="260" y="106" text-anchor="middle">field initialisers</text><text class="s" x="260" y="124" text-anchor="middle">and blocks</text><text class="s ox" x="435" y="115" text-anchor="middle">constructor body</text></g></svg>', 'What new really does, in order. Most output-tracing questions are this picture with numbers in it.'],
    'init-order': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Static code once, then per object"><g class="d">' + box(20, 30, 480, 54, 0, 'o') + box(20, 110, 150, 80, 1) + box(185, 110, 150, 80, 2) + box(350, 110, 150, 80, 3) + '<path d="M95 84 V110 M260 84 V110 M425 84 V110" style="--i:4"/></g><g class="f"><text class="s ox" x="260" y="62" text-anchor="middle">static code: once, when the class is first used</text><text class="s" x="95" y="150" text-anchor="middle">1 parent first</text><text class="s" x="260" y="150" text-anchor="middle">2 initialisers</text><text class="s" x="425" y="150" text-anchor="middle">3 constructor</text></g></svg>', 'Static code runs once. For every new object: the parent, then the initialisers, then the constructor body.'],
    'pass-value': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A method receives a copy"><g class="d">' + box(30, 40, 170, 140, 0) + box(320, 40, 170, 140, 1, 'o') + '<path d="M200 110 H320" style="--i:2"/><path class="t" d="M306 100 L320 110 L306 120" style="--i:3"/></g><g class="f"><text class="s" x="115" y="76" text-anchor="middle">caller</text><text class="s" x="115" y="116" text-anchor="middle">a = 10</text><text class="s" x="115" y="140" text-anchor="middle">b = 20</text><text class="s ox" x="405" y="76" text-anchor="middle">method</text><text class="s ox" x="405" y="116" text-anchor="middle">num1 = 10</text><text class="s ox" x="405" y="140" text-anchor="middle">num2 = 20</text><text class="s" x="260" y="98" text-anchor="middle">copies</text></g></svg>', 'The method works on copies. For an object, the copy is of the arrow, so both arrows reach the same object.'],
    access: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Four access levels as nested rings"><g class="d"><ellipse cx="260" cy="110" rx="240" ry="100" style="--i:0"/><ellipse cx="260" cy="110" rx="180" ry="76" style="--i:1"/><ellipse cx="260" cy="110" rx="120" ry="52" style="--i:2"/><ellipse cx="260" cy="110" rx="58" ry="26" class="o" style="--i:3"/></g><g class="f"><text class="s" x="260" y="22" text-anchor="middle">public: everyone</text><text class="s" x="260" y="56" text-anchor="middle">protected: package and subclasses</text><text class="s" x="260" y="88" text-anchor="middle">no modifier: package</text><text class="s ox" x="260" y="114" text-anchor="middle">private</text></g></svg>', 'Each level contains the one inside it. Wider rings let more code in.'],
    inheritance: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A parent class with two children"><g class="d">' + box(185, 20, 150, 56, 0, 'o') + box(60, 140, 150, 56, 1) + box(310, 140, 150, 56, 2) + '<path d="M135 140 V108 H260 V76 M385 140 V108 H260" style="--i:3"/></g><g class="f"><text class="s ox" x="260" y="52" text-anchor="middle">Animal</text><text class="s" x="135" y="172" text-anchor="middle">Dog</text><text class="s" x="385" y="172" text-anchor="middle">Cat</text><text class="s" x="270" y="124" text-anchor="start">extends</text></g></svg>', 'A child class gets everything of its parent, and adds its own. Java allows one parent only.'],
    polymorphism: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A parent type reference holding a child object"><g class="d">' + box(30, 80, 150, 60, 0) + box(300, 40, 190, 140, 1, 'o') + '<path d="M180 110 H300" style="--i:2"/><path class="t" d="M286 100 L300 110 L286 120" style="--i:3"/></g><g class="f"><text class="s" x="105" y="116" text-anchor="middle">Animal a</text><text class="s ox" x="395" y="84" text-anchor="middle">a Dog object</text><text class="s ox" x="395" y="112" text-anchor="middle">sleep(): Dog’s</text><text class="s ox" x="395" y="138" text-anchor="middle">fetch(): Dog only</text></g></svg>', 'The variable type decides what you may call. The real object decides which version runs.'],
    static: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="One shared static variable and three objects"><g class="d">' + box(160, 20, 200, 60, 0, 'o') + box(30, 130, 130, 60, 1) + box(195, 130, 130, 60, 2) + box(360, 130, 130, 60, 3) + '<path d="M95 130 V100 H260 V80 M260 130 V80 M425 130 V100 H260" style="--i:4"/></g><g class="f"><text class="s ox" x="260" y="56" text-anchor="middle">Counter.count = 3</text><text class="s" x="95" y="166" text-anchor="middle">c1</text><text class="s" x="260" y="166" text-anchor="middle">c2</text><text class="s" x="425" y="166" text-anchor="middle">c3</text></g></svg>', 'One static variable belongs to the class and is shared by every object.'],
    final: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="final on a variable, a method and a class"><g class="d">' + box(20, 60, 140, 100, 0) + box(190, 60, 140, 100, 1) + box(360, 60, 140, 100, 2, 'o') + '</g><g class="f"><text class="s" x="90" y="100" text-anchor="middle">final variable</text><text class="s" x="90" y="128" text-anchor="middle">no new value</text><text class="s" x="260" y="100" text-anchor="middle">final method</text><text class="s" x="260" y="128" text-anchor="middle">no override</text><text class="s ox" x="430" y="100" text-anchor="middle">final class</text><text class="s ox" x="430" y="128" text-anchor="middle">no subclass</text></g></svg>', 'Three places for final, three different promises.'],
    'arrays-2d': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A jagged array: rows of length 5, 2 and 3"><g class="d">' + box(30, 30, 300, 40, 0) + box(30, 90, 120, 40, 1) + box(30, 150, 180, 40, 2, 'o') + '<path d="M90 30 V70 M150 30 V70 M210 30 V70 M270 30 V70 M90 90 V130 M90 150 V190 M150 150 V190" style="--i:3"/></g><g class="f"><text class="s" x="350" y="54" text-anchor="start">row 0: 5 numbers</text><text class="s" x="170" y="114" text-anchor="start">row 1: 2 numbers</text><text class="s ox" x="230" y="174" text-anchor="start">row 2: 3 numbers</text></g></svg>', 'A 2D array is an array of arrays, so every row can have its own length.']
  };
  function autoPlate() { return null; }

  var plateNo = 0;
  function buildHero(p) {
    var h = $('header.hero', p); if (!h || h.__done) return; h.__done = 1;
    var left = document.createElement('div'); left.className = 'hl';
    while (h.firstChild) left.appendChild(h.firstChild);
    h.appendChild(left);
    var eb = $('.eyebrow', left);
    if (eb) eb.outerHTML = '<p class="kick"><span class="num">' + String(p.dataset.num).padStart(2, '0') + '</span><span>' + eb.innerHTML + '</span></p>';
    if (META[p.id]) { var m = document.createElement('p'); m.className = 'meta'; m.innerHTML = META[p.id]; var ld = $('.lede', left); (ld || left.lastChild).insertAdjacentElement('afterend', m); }
    var acts = document.createElement('div'); acts.className = 'acts';
    if ($('.sim', p)) acts.innerHTML += '<button type="button" class="hbtn cream" data-jump="sim">Step through it</button>';
    if (p.dataset.skip !== '1') acts.innerHTML += '<button type="button" class="hbtn line" data-done="' + p.id + '"></button>';
    if (acts.innerHTML) (($('.meta', left) || $('.lede', left)) || left.lastChild).insertAdjacentElement('afterend', acts);
    addField(h);
    var pl = p.id === 'start' ? [routeSVG(), 'The midterm as a route, from arrays to the exam. Each stop fills in as you mark pages understood: amber when started, green when done.'] : PLATES[p.id] || autoPlate(p);
    if (pl) {
            h.classList.add('has-plate');
      var f = document.createElement('figure'); f.className = 'plate';
      f.innerHTML = '<div class="pin">' + pl[0] + '</div><figcaption><b>Plate ' + String(p.dataset.num).padStart(2, '0') + '.</b> ' + pl[1] + '</figcaption>';
      h.appendChild(f);
      var ill = $('.ill', f); if (ill) { $$('.d *', ill).forEach(function (e) { e.setAttribute('pathLength', '1'); }); ill.classList.remove('inking'); void ill.getBoundingClientRect(); ill.classList.add('inking'); }
    }
  }
  function refreshRoute() { var s = $('#start .plate .pin'); if (s) s.innerHTML = routeSVG(); }
  document.addEventListener('click', function (e) {
    var j = e.target.closest('[data-jump]'); if (!j) return;
    var pg = j.closest('.page'), t = $('.sim', pg); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- motion: a live search behind every title band ---------- */
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function SearchField(hero) {
    var cv = document.createElement('canvas'); cv.className = 'field'; cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.firstChild);
    this.cv = cv; this.hero = hero; this.ctx = cv.getContext('2d'); this.t0 = 0; this.reset();
  }
  SearchField.prototype.reset = function () {
    var r = this.hero.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, r.width); this.h = Math.max(200, r.height);
    this.cv.width = this.w * dpr; this.cv.height = this.h * dpr; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cols = Math.ceil(this.w / 120), rows = Math.ceil(this.h / 110), N = [], E = [];
    for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) N.push({ x: (i + .5) * this.w / cols + (Math.random() - .5) * 60, y: (j + .5) * this.h / rows + (Math.random() - .5) * 50, d: Infinity });
    N.forEach(function (a, ia) {
      var near = N.map(function (b, ib) { return [ib, Math.hypot(a.x - b.x, a.y - b.y)]; }).filter(function (x) { return x[0] !== ia; }).sort(function (x, y) { return x[1] - y[1]; }).slice(0, 3);
      near.forEach(function (n) { if (n[1] < 190 && !E.some(function (e) { return (e[0] === ia && e[1] === n[0]) || (e[1] === ia && e[0] === n[0]); })) E.push([ia, n[0]]); });
    });
    var adj = N.map(function () { return []; }); E.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
    var s = Math.floor(Math.random() * N.length); N[s].d = 0; var q = [s];
    while (q.length) { var u = q.shift(); adj[u].forEach(function (v) { if (N[v].d === Infinity) { N[v].d = N[u].d + 1; q.push(v); } }); }
    this.N = N; this.E = E; this.max = Math.max.apply(null, N.map(function (n) { return n.d === Infinity ? 0 : n.d; })); this.t0 = performance.now();
  };
  SearchField.prototype.draw = function (now) {
    var c = this.ctx, N = this.N, step = 520, t = RM ? this.max + .9 : (now - this.t0) / step, wave = t, fade = this.max + 4;
    if (!RM && t > fade + 3) { this.reset(); return; }
    c.clearRect(0, 0, this.w, this.h);
    this.E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]], lit = Math.min(a.d, b.d) < wave - .4 && Math.max(a.d, b.d) <= wave;
      c.strokeStyle = lit ? 'rgba(183,160,255,' + (t > fade ? .28 * Math.max(0, 1 - (t - fade) / 3) : .28) + ')' : 'rgba(238,242,243,.07)';
      c.lineWidth = lit ? 1.4 : 1; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
    });
    N.forEach(function (n) {
      var k = wave - n.d, r = 3.2, col = 'rgba(238,242,243,.14)';
      if (n.d === 0) r = 5;
      if (k >= 0 && k < 1) { col = 'rgba(183,160,255,' + (.85 - k * .4) + ')'; r = 4 + (1 - k) * 4; c.beginPath(); c.arc(n.x, n.y, 10 + k * 18, 0, 7); c.strokeStyle = 'rgba(183,160,255,' + (.35 * (1 - k)) + ')'; c.lineWidth = 1.2; c.stroke(); }
      else if (k >= 1) col = 'rgba(102,189,177,' + (t > fade ? .45 * Math.max(0, 1 - (t - fade) / 3) : .45) + ')';
      c.fillStyle = col; c.beginPath(); c.arc(n.x, n.y, r, 0, 7); c.fill();
    });
  };
  var fields = [], rafOn = false;
  function tick(now) {
    var any = false;
    fields.forEach(function (f) { if (!f.hero.closest('.page').hidden && f.hero.getBoundingClientRect().bottom > 0) { f.draw(now); any = true; } });
    if (any && !RM && !document.hidden && !CALM()) requestAnimationFrame(tick); else rafOn = false;
  }
  function CALM() { return document.documentElement.classList.contains('calm'); }
  function wakeFields() { if (!rafOn) { rafOn = true; requestAnimationFrame(tick); } }
  function addField(hero) { var f = new SearchField(hero); fields.push(f); wakeFields(); }
  window.addEventListener('scroll', wakeFields, { passive: true });
  document.addEventListener('visibilitychange', wakeFields);
  window.addEventListener('resize', function () { fields.forEach(function (f) { if (!f.hero.closest('.page').hidden) f.reset(); }); });
  function enterPage(p) {
    p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
    var f = fields.filter(function (x) { return x.hero.closest('.page') === p; })[0];
    if (f) { f.reset(); } wakeFields();
  }

  document.addEventListener('pointermove', function (e) {
    if (RM || e.pointerType !== 'mouse') return;
    var pl = e.target.closest && e.target.closest('header.hero'); var f = pl && $('.plate', pl); if (!f) return;
    var r = pl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    f.style.transform = 'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg) translateY(-4px)';
  });
  document.addEventListener('pointerout', function (e) { if (e.target.closest && e.target.matches('header.hero') && !e.relatedTarget?.closest?.('header.hero')) { var f = $('.plate', e.target); if (f) f.style.transform = ''; } });
  function show() {
    var id = location.hash.replace('#', '') || 'start', p = document.getElementById(id);
    if (!p || !p.classList.contains('page')) { id = 'start'; p = document.getElementById(id); }
    pages.forEach(function (x) { x.hidden = x !== p; });
    buildSub(p); buildHero(p); refreshDone(); enterPage(p);
    lastY = 0; setHidden(false); setTimeout(adaptNav, 80);
    $$('[data-widget]', p).forEach(function (el) { if (!el.__w && WIDGETS[el.dataset.widget]) { el.__w = 1; WIDGETS[el.dataset.widget](el); } });
    if (current !== id) { window.scrollTo(0, 0); requestAnimationFrame(function () { window.scrollTo(0, 0); }); setTimeout(function () { window.scrollTo(0, 0); }, 60); current = id; }
  }

  /* ---------------- theme ---------------- */
  function calmInit() {
    var btn = $('#calmBtn'); if (!btn) return;
    var ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="7" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="8" cy="17" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M6.4 6.6l4.2-1.2M13.5 5.6l4.1 2.6M5.8 8.4l1.6 7.1M9.6 17.2l5.8.7M18.6 10.5l-1.2 6"/></svg>';
    var OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="7" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="8" cy="17" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M3.5 3.5l17 17"/></svg>';
    function paint() {
      var c = CALM(); btn.innerHTML = c ? OFF : ON; btn.setAttribute('aria-pressed', c ? 'true' : 'false');
      btn.setAttribute('aria-label', c ? 'Turn background animation on' : 'Turn background animation off');
      btn.title = c ? 'Background: off' : 'Background: on';
    }
    if (store('cse1115-calm') === '1') document.documentElement.classList.add('calm');
    btn.addEventListener('click', function () {
      var c = !CALM(); document.documentElement.classList.toggle('calm', c); store('cse1115-calm', c ? '1' : '0'); paint();
      if (!c) wakeFields();
    });
    paint();
  }
  function themeInit() {
    var t = store('cse1115-theme'); if (t === 'light' || t === 'dark' || t === 'black') document.documentElement.setAttribute('data-theme', t);
    var btn = $('#themeBtn'), mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    function cur() { return document.documentElement.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }
    var BLACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
    var NEXT = { light: 'dark', dark: 'black', black: 'light' }, NAME = { light: 'paper', dark: 'dark', black: 'charcoal' };
    function paint() {
      var nx = NEXT[cur()] || 'dark';
      btn.innerHTML = nx === 'light' ? SUN : nx === 'black' ? BLACK : MOON;
      btn.setAttribute('aria-label', 'Switch to ' + NAME[nx] + ' theme');
      btn.title = 'Theme: ' + NAME[cur()] + ' (next: ' + NAME[nx] + ')';
    }
    btn.addEventListener('click', function () {
      var nx = NEXT[cur()] || 'dark'; document.documentElement.setAttribute('data-theme', nx); store('cse1115-theme', nx); paint();
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', paint);
    paint();
  }
  /* ---------- floating nav: adapts to what is behind it, hides on scroll down ---------- */
  var topBar = $('.top'), handle = $('.nav-handle'), lastY = 0, ticking = false;
  function setHidden(h) { topBar.classList.toggle('hide', h); document.body.classList.toggle('nav-off', h); }
  function adaptNav() {
    var r = topBar.getBoundingClientRect(); if (r.bottom < 0) return;
    var y = r.top + r.height / 2, d = 0, l = 0;
    for (var i = 0; i < 7; i++) {
      var x = r.left + r.width * (i + .5) / 7;
      var el = (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []).filter(function (e) { return !topBar.contains(e) && e !== handle && e !== document.documentElement && e !== document.body; })[0];
      if (!el) continue;
      if (el.closest('header.hero, .code')) d++; else l++;
    }
    topBar.classList.toggle('light', d === 0 && l > 0);
    topBar.classList.toggle('scrolled', window.scrollY > 10);
  }
  function onScroll() {
    var y = window.scrollY;
    if (y < 90) setHidden(false);
    else if (Math.abs(y - lastY) > 6) { if (y > lastY) { if (!topBar.matches(':hover') && !topBar.querySelector(':focus-visible')) setHidden(true); } else setHidden(false); }
    if (Math.abs(y - lastY) > 6 || y < 90) lastY = y;
    adaptNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', adaptNav);
  handle.addEventListener('click', function () { setHidden(false); lastY = window.scrollY; });
  topBar.addEventListener('focusin', function () { setHidden(false); });
  buildNav(); themeInit(); calmInit();
  window.addEventListener('hashchange', show); show();
})();
