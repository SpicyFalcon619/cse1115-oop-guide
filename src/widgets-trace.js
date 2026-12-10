/* The trace player. It replays a real run of a Java program (recorded by tools/Tracer.java from the actual JVM):
   the line about to run, the call stack with its local variables, every object on the heap, every static field,
   and the output so far. Nothing here is guessed: the data in TRACES comes from the debugger. */
(function () {
  var NCOL = 8;
  function esc(s) { return oEsc(s); }
  function resolve(T) {
    if (T._r) return T._r;
    var cur = {}, out = [];
    T.steps.forEach(function (s) {
      ['s', 'st', 'h', 'o'].forEach(function (k) { if (s[k] !== undefined) cur[k] = s[k]; });
      out.push({ l: s.l, f: s.f, end: s.end, x: s.x, s: cur.s || [], st: cur.st || {}, h: cur.h || {}, o: cur.o || '' });
    });
    T._r = out; return out;
  }
  function lines(T, fi) { var f = T.files[fi]; return f._l || (f._l = f.src.replace(/\n$/, '').split('\n')); }
  function fileIndex(T, name) { for (var i = 0; i < T.files.length; i++) if (T.files[i].n === name) return i; return 0; }
  function ref(id, extra) { return '<span class="rf c' + ((id - 1) % NCOL) + '" data-r="' + id + '"' + (extra || '') + '><i></i>#' + id + '</span>'; }
  function val(v) { return typeof v === 'number' ? ref(v) : '<span class="vl' + (v === 'null' ? ' nl' : '') + '">' + esc(v) + '</span>'; }
  function frameKey(f, depth) { return depth + ':' + f.m; }

  /* a short, plain sentence about what the current step is */
  function describe(T, R, i) {
    var s = R[i], p = i ? R[i - 1] : null;
    if (s.end) return 'The program has finished. Everything it printed is in the output box.';
    var fr = s.s, top = fr[fr.length - 1]; if (!top) return '';
    var fi = fileIndex(T, s.f), kinds = T.files[fi].k || '', kind = kinds[s.l - 1] || '.', text = (lines(T, fi)[s.l - 1] || '').trim();
    var cls = top.m.split('.')[0], name = top.m.slice(cls.length + 1), pf = p ? p.s : [], parts = [];
    if (s.x) return 'An exception is thrown here: <b>' + esc(s.x.replace(/^java\.lang\./, '').replace(/ \(.*$/, '')) + '</b>. Nothing after this line runs, because nobody catches it.';
    if (fr.length > pf.length) {
      if (name === '<clinit>') parts.push('The class <b>' + esc(cls) + '</b> is used for the first time, so Java loads it and runs its static code now: static fields and static blocks, top to bottom, <b>once only</b>.');
      else if (name === '<init>') {
        if (/^(this|super)\s*\(/.test(text)) parts.push('A constructor of <b>' + esc(cls) + '</b> starts. Its first statement is <code>' + esc(text.replace(/;$/, '')) + '</code>.');
        else parts.push('A constructor of <b>' + esc(cls) + '</b> starts. Before its own statements, Java runs the hidden <code>super()</code>, then the field initialisers and instance blocks of ' + esc(cls) + '.');
      } else parts.push('The method <b>' + esc(name) + '</b> of ' + esc(cls) + ' is called. It gets a new frame on the stack with its own copy of the arguments.');
    } else if (fr.length < pf.length) {
      var gone = pf[pf.length - 1], gn = gone.m.split('.').slice(1).join('.');
      parts.push((gn === '<init>' ? 'The constructor of <b>' + esc(gone.m.split('.')[0]) + '</b>' : gn === '<clinit>' ? 'The static code of <b>' + esc(gone.m.split('.')[0]) + '</b>' : 'The method <b>' + esc(gone.m) + '</b>') + ' has finished, and its frame is gone. Back in <b>' + esc(top.m) + '</b>.');
    } else if (i === 0) {
      parts.push('The program starts here, at the first line of <b>main</b>.');
    } else {
      if (kind === 'f') parts.push('A <b>field initialiser</b>: it runs before the constructor body, in the order the fields are written.');
      else if (kind === 'I') parts.push('An <b>instance initialiser block</b>: it runs for every new object, before the constructor body.');
      else if (kind === 'S' || kind === 's') parts.push('Static code: it runs once, when the class is loaded.');
      else if (name === '<init>' && kind === 'c' && /\)\s*\{?$/.test(text) && /^[\w\s]*\w+\s*\(/.test(text)) parts.push('Back in the constructor body after the parent constructor and the initialisers have run.');
    }
    if (!parts.length) parts.push('About to run line ' + s.l + '.');
    if (p && s.o.length > p.o.length && s.o.indexOf(p.o) === 0) parts.push('The line before this one printed <code>' + esc(s.o.slice(p.o.length).replace(/\n$/, '')).replace(/\n/g, '</code> then <code>') + '</code>.');
    return parts.join(' ');
  }

  function fieldRows(list, prevList, kindCls) {
    return list.map(function (f, k) {
      var pv = prevList && prevList[k], chg = prevList ? (!pv || pv[1] !== f[1]) : false;
      return '<div class="mr' + (chg ? ' chg' : '') + '"><span class="mn">' + esc(f[0]) + (f[2] && kindCls === 'obj' ? '<small>' + esc(f[2]) + '</small>' : '') + '</span><span class="mv">' + val(f[1]) + '</span></div>';
    }).join('');
  }

  function memory(T, R, i) {
    var s = R[i], p = i ? R[i - 1] : null, o = '';
    /* call stack, newest frame on top */
    var fr = s.s.slice().reverse(), pfr = p ? p.s : [];
    o += '<section class="tb"><h4>Call stack <small>newest call on top</small></h4>';
    if (!fr.length) o += '<p class="tb-e">Empty: no method is running.</p>';
    fr.forEach(function (f, k) {
      var depth = s.s.length - 1 - k, pf = pfr[depth], same = pf && pf.m === f.m, vars = f.v.filter(function (v) { return !(v[0] === 'args' && f.m.slice(-5) === '.main'); });
      var isNew = !same;
      o += '<div class="fr' + (k === 0 ? ' cur' : '') + (isNew ? ' new' : '') + '"><div class="frh"><b>' + esc(f.m.replace('<init>', 'constructor').replace('<clinit>', 'static code')) + '</b><span>line ' + f.l + '</span></div>';
      if (f.t) o += '<div class="mr"><span class="mn">this</span><span class="mv">' + val(f.t) + '</span></div>';
      vars.forEach(function (v, vi) {
        var pv = same ? pf.v.filter(function (q) { return q[0] === v[0]; })[0] : null, chg = same ? (!pv || pv[1] !== v[1]) : true;
        o += '<div class="mr' + (chg && k === 0 ? ' chg' : '') + '"><span class="mn">' + esc(v[0]) + '<small>' + esc(v[2]) + '</small></span><span class="mv">' + val(v[1]) + '</span></div>';
      });
      if (!vars.length && !f.t) o += '<div class="mr dim">no variables</div>';
      o += '</div>';
    });
    o += '</section>';
    /* heap */
    var ids = Object.keys(s.h).map(Number).filter(function (id) { var q = s.h[id]; return !(q.c === 'String[]' && q.a && !q.a.length); }).sort(function (a, b) { return a - b; });
    o += '<section class="tb"><h4>Objects <small>the heap: made by <code>new</code></small></h4>';
    if (!ids.length) o += '<p class="tb-e">No objects yet.</p>';
    o += '<div class="hp">';
    ids.forEach(function (id) {
      var ob = s.h[id], po = p && p.h[id], isNew = !po, inner = '', nx = R[i + 1] && R[i + 1].h[id], gone = ob.g && !(nx && !nx.g);
      if (ob.a) {
        inner = '<div class="ar">' + ob.a.map(function (v, k) { var pv = po && po.a ? po.a[k] : undefined, chg = po && po.a ? pv !== v : false; return '<div class="ac' + (chg ? ' chg' : '') + '"><i>' + k + '</i>' + val(v) + '</div>'; }).join('') + (ob.more ? '<div class="ac"><i>…</i>+' + ob.more + ' more</div>' : '') + '</div>';
        if (!ob.a.length) inner = '<p class="tb-e">no elements</p>';
      } else if (ob.f) inner = fieldRows(ob.f, po && po.f, 'obj');
      else inner = '<p class="tb-e">a library object</p>';
      o += '<div class="ob c' + ((id - 1) % NCOL) + (gone ? ' gone' : '') + (isNew && !gone ? ' new' : '') + '" data-id="' + id + '"><div class="oh"><i></i><b>#' + id + '</b> <span>' + esc(ob.c) + '</span>' + (gone ? '<em>no references left, so it is eligible for garbage collection</em>' : '') + '</div>' + inner + '</div>';
    });
    o += '</div></section>';
    /* statics */
    var names = Object.keys(s.st).filter(function (c) { return s.st[c].f.length; });
    var pst = p ? p.st : {};
    o += '<section class="tb"><h4>Static area <small>one copy per class, shared by all objects</small></h4>';
    if (!names.length) o += '<p class="tb-e">No class with static variables has been loaded yet.</p>';
    names.forEach(function (c) {
      var cs = s.st[c], pc = pst[c], loadedNow = !pc;
      o += '<div class="sc' + (loadedNow ? ' new' : '') + '"><div class="sh"><b>' + esc(c) + '</b><span class="' + (cs.i ? 'ini' : 'pend') + '">' + (cs.i ? 'initialised' : 'static code not finished') + '</span></div>' + fieldRows(cs.f, pc && pc.f, 'static') + '</div>';
    });
    o += '</section>';
    return o;
  }

  OOP_WIDGETS.tracer = function (el) {
    var ids = el.dataset.ids === '*' ? Object.keys(TRACES).sort(function (a, b) { var g = function (x) { return x.indexOf('t-') === 0 ? 0 : x.indexOf('pp-') === 0 ? 2 : 1; }; return g(a) - g(b) || (a < b ? -1 : 1); }) : (el.dataset.ids || '').split(',').filter(function (x) { return TRACES[x]; });
    if (!ids.length) { el.textContent = 'No traces: ' + el.dataset.ids; return; }
    var cur = 0, i = 0, timer = null, T, R, wid = 'tr' + Math.random().toString(36).slice(2, 7);
    var multi = ids.length > 1;
    el.innerHTML = '<div class="card wd tr">' +
      '<div class="wd-bar">' + (multi ? '<label class="f">PROGRAM <select data-t="sel" aria-label="Choose a program">' + ids.map(function (id, k) { var g = el.dataset.ids === '*' ? (id.indexOf('t-') === 0 ? 'Lecture examples' : id.indexOf('pp-') === 0 ? 'Practice sheet' : 'Past paper code') : '', pg = k ? (el.dataset.ids === '*' ? (ids[k - 1].indexOf('t-') === 0 ? 'Lecture examples' : ids[k - 1].indexOf('pp-') === 0 ? 'Practice sheet' : 'Past paper code') : '') : null; return (g && g !== pg ? (k ? '</optgroup>' : '') + '<optgroup label="' + g + '">' : '') + '<option value="' + k + '">' + esc(TRACES[id].title) + '</option>'; }).join('') + (el.dataset.ids === '*' ? '</optgroup>' : '') + '</select></label>' : '<b class="tr-title" data-t="title"></b>') + '<span class="sc-sp"></span><button class="btn" type="button" data-t="reset">Start again</button></div>' +
      '<p class="tr-note" data-t="note"></p>' +
      '<div class="tr-grid"><div class="tr-left"><div class="tr-tabs" data-t="tabs" role="tablist"></div><div class="tr-code" data-t="code" tabindex="0" aria-label="The program"></div>' +
      '<p class="tr-leg"><span class="lw"><i></i>static code: runs once</span><span class="la"><i></i>field initialisers and instance blocks: every new object</span><span class="ls"><i></i>the line about to run</span></p><div class="tb out"><h4>Output so far</h4><pre class="tr-out" data-t="out" aria-live="polite"></pre></div></div>' +
      '<div class="tr-right"><div class="tr-cap" data-t="cap" aria-live="polite"></div><div class="tr-mem" data-t="mem"></div></div></div>' +
      '<div class="tr-ctl"><button class="btn" type="button" data-t="first" aria-label="First step">&#9198;</button><button class="btn" type="button" data-t="prev">&#8592; Back</button><button class="btn pri" type="button" data-t="next">Next line &#8594;</button><button class="btn" type="button" data-t="play">Play</button><input type="range" min="0" max="0" value="0" data-t="slide" aria-label="Step"><span class="tr-n" data-t="n"></span><button class="btn" type="button" data-t="last" aria-label="Last step">&#9197;</button></div></div>';
    var X = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-t]'), function (x) { X[x.dataset.t] = x; });
    var fileSel = 0;
    function load(k) {
      cur = k; T = TRACES[ids[k]]; R = resolve(T); i = 0; stop();
      if (X.title) X.title.textContent = T.title;
      X.note.textContent = T.note || '';
      X.slide.max = R.length - 1;
      X.tabs.innerHTML = T.files.length > 1 ? T.files.map(function (f, q) { return '<button type="button" role="tab" data-f="' + q + '">' + esc(f.n) + '</button>'; }).join('') : '';
      X.tabs.hidden = T.files.length < 2;
      fileSel = 0; drawCode(); draw();
    }
    function drawCode() {
      var f = T.files[fileSel], ks = f.k || '';
      X.code.innerHTML = '<ol>' + lines(T, fileSel).map(function (t, n) { return '<li data-l="' + (n + 1) + '" class="k' + (ks[n] || '.').replace('.', 'o') + '"><span class="ln">' + (n + 1) + '</span><code>' + (esc(t) || ' ') + '</code></li>'; }).join('') + '</ol>';
      Array.prototype.forEach.call(X.tabs.children, function (b, q) { b.setAttribute('aria-selected', String(q === fileSel)); b.classList.toggle('on', q === fileSel); });
    }
    function draw() {
      var s = R[i], p = i ? R[i - 1] : null;
      if (!s.end && s.f !== undefined) { var fi = fileIndex(T, s.f); if (fi !== fileSel) { fileSel = fi; drawCode(); } }
      var prevLi = X.code.querySelector('li.cur'); if (prevLi) prevLi.classList.remove('cur');
      if (!s.end) {
        var li = X.code.querySelector('li[data-l="' + s.l + '"]');
        if (li) { li.classList.add('cur'); var box = X.code, top = li.offsetTop - box.clientHeight / 2 + li.clientHeight / 2; if (li.offsetTop < box.scrollTop + 10 || li.offsetTop > box.scrollTop + box.clientHeight - 40) box.scrollTop = Math.max(0, top); }
      }
      X.cap.innerHTML = describe(T, R, i);
      X.mem.innerHTML = memory(T, R, i);
      var shown = s.o, prevO = p ? p.o : '';
      X.out.innerHTML = shown ? (shown.indexOf(prevO) === 0 && prevO ? esc(prevO) + '<mark>' + esc(shown.slice(prevO.length)) + '</mark>' : esc(shown)) : '<span class="dim">nothing printed yet</span>';
      X.slide.value = i; X.n.textContent = 'step ' + (i + 1) + ' of ' + R.length;
      X.first.disabled = X.prev.disabled = i === 0; X.next.disabled = X.last.disabled = i === R.length - 1;
      if (s.end || i === R.length - 1) stop();
    }
    function go(n) { i = Math.max(0, Math.min(R.length - 1, n)); draw(); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } if (X.play) X.play.textContent = 'Play'; }
    function play() { if (timer) { stop(); return; } if (i >= R.length - 1) i = 0; X.play.textContent = 'Pause'; timer = setInterval(function () { if (i >= R.length - 1) { stop(); return; } go(i + 1); }, 750); draw(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button,li[data-l],.rf'); if (!b) return;
      var d = b.dataset;
      if (d.t === 'next') go(i + 1); else if (d.t === 'prev') go(i - 1); else if (d.t === 'first' || d.t === 'reset') { stop(); go(0); } else if (d.t === 'last') go(R.length - 1); else if (d.t === 'play') play();
      else if (d.f !== undefined && b.closest('.tr-tabs')) { fileSel = +d.f; drawCode(); draw(); }
      else if (b.tagName === 'LI') { var l = +d.l, from = i + 1, k; for (k = 0; k < R.length; k++) { var q = (from + k) % R.length; if (!R[q].end && R[q].l === l && fileIndex(T, R[q].f) === fileSel) { go(q); break; } } }
    });
    el.addEventListener('input', function (e) { if (e.target.dataset.t === 'slide') { stop(); go(+e.target.value); } });
    el.addEventListener('change', function (e) { if (e.target.dataset.t === 'sel') load(+e.target.value); });
    el.addEventListener('keydown', function (e) { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); } });
    el.addEventListener('mouseover', function (e) { var r = e.target.closest('.rf'); if (!r) return; Array.prototype.forEach.call(el.querySelectorAll('.ob[data-id="' + r.dataset.r + '"]'), function (o) { o.classList.add('hl'); }); });
    el.addEventListener('mouseout', function (e) { var r = e.target.closest('.rf'); if (!r) return; Array.prototype.forEach.call(el.querySelectorAll('.ob.hl'), function (o) { o.classList.remove('hl'); }); });
    load(0);
  };
  window.oopMemory = { resolve: resolve, describe: describe, memory: memory };
})();
