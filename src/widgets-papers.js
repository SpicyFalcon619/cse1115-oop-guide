/* The real questions: inside each topic (topicq), by topic (qtopic), and by trimester (qpaper). */
(function () {
  var TOPIC_NAME = {}; Q_TOPICS.forEach(function (t) { TOPIC_NAME[t[0]] = t[1]; });
  function paras(q) { return q.split('\n').map(function (l) { return '<p>' + oEsc(l) + '</p>'; }).join(''); }
  function files(list) { return list.map(function (f) { return '<div class="qfile"><b>' + oEsc(f.n) + '</b>' + oCode(f.src) + '</div>'; }).join(''); }
  function progCode(id) { var T = TRACES[id]; return T ? '<div class="qprog"><span class="qlbl">The program</span>' + files(T.files) + '</div>' : ''; }
  function unit(a) {
    var o = '';
    if (a.lbl) o += '<h4 class="qa-l">' + oEsc(a.lbl) + '</h4>';
    if (a.html) o += '<div class="write-in">' + a.html + '</div>';
    if (a.trace) {
      var T = TRACES[a.trace];
      if (a.code) o += '<span class="qlbl">The complete answer</span>' + files(T.files);
      o += '<span class="qlbl">Output</span>' + oCode(T.out.replace(/\n$/, '') + (T.exception ? '\n(then throws ' + T.exception.replace(/^java\.lang\./, '').replace(/ \(.*$/, '') + ')' : ''), 'qout');
    }
    if (a.ans) {
      var A = ANSWERS[a.ans];
      o += '<span class="qlbl">A complete answer that compiles and runs</span>' + files(A.files) + (A.input ? '<span class="qlbl">Input given</span>' + oCode(A.input.replace(/\n$/, ''), 'qout') : '') + '<span class="qlbl">Output</span>' + oCode(A.out.replace(/\n$/, ''), 'qout');
      if (A.note) o += '<p class="qnote"><b>Note.</b> ' + oEsc(A.note) + '</p>';
    }
    if (a.why && a.why.length) o += '<span class="qlbl">Why</span><ul>' + a.why.map(function (w) { return '<li>' + oEsc(w) + '</li>'; }).join('') + '</ul>';
    if (a.marks && a.marks.length) o += '<span class="qlbl">Where the marks go</span><ul class="qm">' + a.marks.map(function (w) { return '<li>' + oEsc(w) + '</li>'; }).join('') + '</ul>';
    if (a.note) o += '<p class="qnote"><b>Note.</b> ' + oEsc(a.note) + '</p>';
    if (a.trace) o += '<details class="tr-more" data-ids="' + a.trace + '"><summary>Watch it run, line by line</summary><div class="tr-host"></div></details>';
    return o;
  }
  function answer(a) { return a.list ? a.list.map(unit).join('<hr class="qsep">') : unit(a); }
  function question(part) {
    var o = paras(part.q);
    if (part.prog) o += progCode(part.prog);
    if (part.given) o += '<div class="qprog"><span class="qlbl">The code that comes with the question</span>' + oCode(part.given) + '</div>';
    return o;
  }
  function block(paper, part, withPaper) {
    var src = (withPaper ? paper.name + ' (' + paper.code + '), ' : '') + 'Q' + part.n;
    return '<div class="qq"><div class="qq-h"><span class="qq-src">' + oEsc(src) + '</span><span><span class="qq-m">' + part.m + ' marks &middot; ' + oEsc(part.lbl || TOPIC_NAME[part.t]) + '</span></span></div>' +
      '<div class="qq-body">' + question(part) + '</div><details class="exam"><summary>Answer</summary><div class="in">' + answer(part.a) + '</div></details></div>';
  }
  window.oQBlock = block;
  /* the line-by-line player opens inside an answer only when asked for */
  document.addEventListener('toggle', function (e) {
    var d = e.target; if (!d || !d.classList || !d.classList.contains('tr-more') || !d.open || d.__w) return;
    d.__w = 1; var host = d.querySelector('.tr-host'); host.dataset.ids = d.dataset.ids; OOP_WIDGETS.tracer(host);
  }, true);

  OOP_WIDGETS.topicq = function (el) {
    var tag = el.dataset.topic, out = '', n = 0;
    PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.tags.indexOf(tag) >= 0) { out += block(p, pt, true); n++; } }); });
    el.innerHTML = n ? '<p class="qp-sum">' + n + ' question' + (n === 1 ? '' : 's') + ' from the past midterms that use this topic, newest first. Try each one on paper before you open the answer.</p>' + out : '<p class="qp-sum">No past midterm has asked this directly yet. Learn it from the slides above, because it can still appear.</p>';
  };

  OOP_WIDGETS.qtopic = function (el) {
    var cur = Q_TOPICS[0][0];
    function count(tag) { var c = 0; PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.tags.indexOf(tag) >= 0) c++; }); }); return c; }
    function draw() {
      var out = '', n = 0;
      PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.tags.indexOf(cur) >= 0) { out += block(p, pt, true); n++; } }); });
      el.innerHTML = '<div class="qp-bar" role="tablist">' + Q_TOPICS.map(function (t) { return '<button type="button" class="sc-o' + (t[0] === cur ? ' on' : '') + '" data-q="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + oEsc(t[1]) + ' (' + count(t[0]) + ')</button>'; }).join('') + '</div>' +
        '<p class="qp-sum">' + n + ' questions use this topic, newest first. A question can appear under more than one topic. Write each one on paper, then open the answer.</p>' + out;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button[data-q]'); if (b) { cur = b.dataset.q; draw(); } });
    draw();
  };

  OOP_WIDGETS.qpaper = function (el) {
    var last = +el.dataset.last || 0, list = last ? PAPERS.slice(0, last) : PAPERS, cur = 0;
    function matrix() {
      var rows = Q_TOPICS.map(function (t) {
        return '<tr><td>' + oEsc(t[1]) + '</td>' + list.map(function (p) { var n = p.parts.filter(function (pt) { return pt.tags.indexOf(t[0]) >= 0; }).length; return '<td>' + (n ? '<span class="qp-dot"></span> ' + n : '<span class="qp-off">&ndash;</span>') + '</td>'; }).join('') + '</tr>';
      }).join('');
      return '<div class="scroll"><table class="qp-grid"><thead><tr><th>Questions that use&hellip;</th>' + list.map(function (p) { return '<th>' + p.code + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    function draw() {
      var p = list[cur], total = p.parts.reduce(function (a, pt) { return a + pt.m; }, 0);
      el.innerHTML = (last ? '<h3>What repeated in the last ' + last + ' trimesters</h3>' + matrix() + '<p class="qp-sum">Every paper has one output-tracing question with static blocks, instance blocks and constructors, a design-a-class or complete-the-subclass question, and a polymorphism question. Now work through each paper below.</p>' : '') +
        '<div class="qp-bar" role="tablist">' + list.map(function (q, i) { return '<button type="button" class="sc-o' + (i === cur ? ' on' : '') + '" data-p="' + i + '" aria-pressed="' + (i === cur) + '">' + oEsc(q.name) + ' (' + q.code + ')</button>'; }).join('') + '</div>' +
        '<h3>' + oEsc(p.name) + ' (' + p.code + ') &middot; ' + total + ' marks</h3>' +
        p.parts.map(function (pt) { return block(p, pt, false); }).join('');
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button[data-p]'); if (b) { cur = +b.dataset.p; draw(); } });
    draw();
  };
})();
