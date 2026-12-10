/* Static pre-run material: the drills and the compile-or-not items, each with its real, recorded answer. */
OOP_WIDGETS.drills = function (el) {
  var ids = Object.keys(TRACES).filter(function (k) { return k.indexOf('d-') === 0; }).sort();
  el.innerHTML = '<p class="qp-sum">' + ids.length + ' drills. Write the output on paper, then open the answer. The output is what real Java printed.</p>' + ids.map(function (id) {
    var T = TRACES[id];
    return '<div class="qq"><div class="qq-h"><span class="qq-src">' + oEsc(T.title) + '</span></div><div class="qq-body"><p>' + oEsc(T.note) + '</p>' + T.files.map(function (f) { return '<div class="qfile"><b>' + oEsc(f.n) + '</b>' + oCode(f.src) + '</div>'; }).join('') + '</div><details class="exam"><summary>Answer</summary><div class="in"><span class="qlbl">Output</span>' + oCode(T.out.replace(/\n$/, ''), 'qout') + '<details class="tr-more" data-ids="' + id + '"><summary>Watch it run, line by line</summary><div class="tr-host"></div></details></div></details></div>';
  }).join('');
};
OOP_WIDGETS.compile = function (el) {
  var topic = el.dataset.topic, list = COMPILE.filter(function (c) { return !topic || c.topic === topic; });
  el.innerHTML = '<p class="qp-sum">' + list.length + ' short programs. Decide if each compiles, then open the answer. Every result was produced by the real Java compiler (Java 17 rules).</p>' + list.map(function (c) {
    var res = c.ok ? (c.crash ? 'Compiles, but throws ' + oEsc(c.crash.replace(/ \(.*$/, '')) + ' when it runs.' : 'Compiles and runs. Output: <code>' + oEsc((c.out || '').trim() || '(nothing printed)').replace(/\n/g, ' / ') + '</code>') : 'Does not compile. javac says: <code>' + oEsc(c.msg) + '</code> (line ' + c.line + ')';
    return '<div class="qq"><div class="qq-h"><span class="qq-src">' + oEsc(c.title) + '</span></div><div class="qq-body">' + oCode(c.code) + '</div><details class="exam"><summary>Answer</summary><div class="in"><p><b>' + res + '</b></p><p>' + oEsc(c.why) + '</p></div></details></div>';
  }).join('');
};
