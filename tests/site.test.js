/* Site integrity: every question points at a real answer, marks add up, every slide data entry matches a real page. */
var fs = require('fs'), path = require('path'), vm = require('vm'), fail = 0;
var root = path.join(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); fail++; } }
var ctx = { module: undefined, console: console, window: {} }; ctx.window = ctx; vm.createContext(ctx);
['data-traces.js', 'data-answers.js', 'data-compile.js', 'data-papers.js', 'data-ez-a.js', 'data-ez-b.js', 'data-cmp.js', 'data-watch.js', 'figs.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, 'src', f), 'utf8'), ctx, { filename: f }); });
var g = function (n) { return vm.runInContext(n, ctx); }, T = g('TRACES'), A = g('ANSWERS'), P = g('PAPERS'), EZ = g('EZ'), CMP = g('CMP'), FIGS = g('FIGS'), FIG = g('FIG'), W = g('WATCH');
var html = fs.readdirSync(path.join(root, 'src', 'pages')).map(function (f) { return fs.readFileSync(path.join(root, 'src', 'pages', f), 'utf8'); }).join('\n');
var pages = (html.match(/<article class="page" id="([^"]+)"/g) || []).map(function (s) { return /id="([^"]+)"/.exec(s)[1]; });
ok(P.length === 8, 'eight papers');
P.forEach(function (p) {
  var total = p.parts.reduce(function (a, x) { return a + x.m; }, 0); ok(total === 30, p.id + ' marks add to 30 (got ' + total + ')');
  p.parts.forEach(function (x) {
    var id = p.id + ' Q' + x.n; ok(x.q && x.m && x.tags && x.tags.length, id + ' is well formed');
    (x.a.list || [x.a]).forEach(function (a) { ok(a.trace || a.ans || a.html, id + ' has an answer'); if (a.trace) ok(T[a.trace], id + ' trace exists'); if (a.ans) ok(A[a.ans], id + ' answer exists'); });
    if (x.prog) ok(T[x.prog], id + ' program exists');
  });
});
Object.keys(EZ).forEach(function (k) { ok(pages.indexOf(k) >= 0, 'EZ page exists: ' + k); EZ[k].forEach(function (z) { z.cards.forEach(function (c) { ok(c.n && c.x && c.x.length > 40, k + ' card ' + c.n); }); }); });
Object.keys(CMP).forEach(function (k) { ok(pages.indexOf(k) >= 0, 'CMP page exists: ' + k); CMP[k].forEach(function (c) { c.rows.forEach(function (r) { ok(r.length === c.head.length, k + ' ' + c.t + ' row width'); }); ok(c.pick, k + ' ' + c.t + ' has a pick line'); }); });
Object.keys(FIGS).forEach(function (k) { FIGS[k].forEach(function (f) { ok(typeof FIG[f.id] === 'function' && FIG[f.id]().indexOf('NaN') < 0, k + ' figure ' + f.id); ok(!f.after || EZ[k].some(function (z) { return z.t === f.after; }), k + ' figure follows a real slide: ' + f.after); }); });
Object.keys(W).forEach(function (k) { ok(pages.indexOf(k) >= 0, 'WATCH page exists: ' + k); W[k].forEach(function (w) { w.ids.forEach(function (i) { ok(T[i], 'trace exists: ' + i); }); }); });
Object.keys(T).forEach(function (k) { ok(T[k].steps.length > 0 && T[k].files.length > 0, 'trace has steps: ' + k); });
console.log(P.length + ' papers, ' + Object.keys(T).length + ' traces, ' + Object.keys(A).length + ' answers, ' + pages.length + ' pages checked');
console.log(fail ? fail + ' failed' : 'all checks pass'); process.exit(fail ? 1 : 0);
