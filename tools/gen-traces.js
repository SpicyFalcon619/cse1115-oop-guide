/* Builds src/data-traces.js. For every folder in java/ it compiles the program with debug information, runs it for real,
   then runs it again under tools/Tracer.java to record every executed line. Nothing in a trace is typed by hand.
   Usage: node tools/gen-traces.js            (all programs, using the cache)
          node tools/gen-traces.js id id ...  (only those)
          node tools/gen-traces.js --fresh    (ignore the cache) */
var fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
var ROOT = path.join(__dirname, '..'), JAVA = path.join(ROOT, 'java'), BUILD = path.join(ROOT, 'tools', '.build'), CACHE = path.join(ROOT, 'tools', '.cache');
var work = path.join(os.tmpdir(), 'oopg'); fs.mkdirSync(work, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true }); fs.mkdirSync(CACHE, { recursive: true });
var fresh = process.argv.indexOf('--fresh') >= 0, want = process.argv.slice(2).filter(function (a) { return a[0] !== '-'; });

function sh(cmd, opts) { try { return cp.execSync(cmd, Object.assign({ stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 28 }, opts || {})).toString(); } catch (e) { e.message = String(e.stderr || e.message).slice(0, 1500); throw e; } }
var tracerSrc = fs.readFileSync(path.join(ROOT, 'tools', 'Tracer.java'), 'utf8');
sh('javac -d "' + BUILD + '" "' + path.join(ROOT, 'tools', 'Tracer.java') + '"');

function harness(main) {
  return 'import java.io.*;\npublic class Harness {\n    public static String out = "";\n    static class Cap extends OutputStream {\n        public void write(int b) { if (b != 13) out = out + (char) (b & 0xFF); }\n' +
    '        public void write(byte[] b, int off, int len) { out = out + new String(b, off, len, java.nio.charset.StandardCharsets.UTF_8).replace(\"\\r\", \"\"); }\n    }\n' +
    '    public static void main(String[] args) throws Throwable {\n        System.setOut(new PrintStream(new Cap(), true, "UTF-8"));\n        ' + main + '.main(new String[0]);\n        finish();\n    }\n' +
    '    static void finish() {\n        out = out;\n    }\n}\n';
}

var classify = require('./classify.js');

function build(id) {
  var dir = path.join(JAVA, id), meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'));
  var files = fs.readdirSync(dir).filter(function (f) { return /\.java$/.test(f); }).sort();
  if (meta.order) files = meta.order;
  var srcs = files.map(function (f) { return { n: f, src: fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').replace(/\s+$/, '') + '\n' }; });
  var key = crypto.createHash('sha1').update(tracerSrc + JSON.stringify(meta) + srcs.map(function (s) { return s.n + s.src; }).join('|') + 'k3r17').digest('hex');
  var cf = path.join(CACHE, id + '.json');
  if (!fresh && fs.existsSync(cf)) { var c = JSON.parse(fs.readFileSync(cf, 'utf8')); if (c.key === key) return c.entry; }
  var wd = path.join(work, id); fs.rmSync(wd, { recursive: true, force: true }); fs.mkdirSync(wd, { recursive: true });
  srcs.forEach(function (s) { fs.writeFileSync(path.join(wd, s.n), s.src); });
  fs.writeFileSync(path.join(wd, 'Harness.java'), harness(meta.main));
  sh('javac --release 17 -g -encoding UTF-8 -d "' + wd + '" ' + files.concat(['Harness.java']).map(function (f) { return '"' + path.join(wd, f) + '"'; }).join(' '));
  var real = '', realErr = '';
  try { real = sh('java -cp "' + wd + '" ' + meta.main, { input: meta.input || '' }); } catch (e) { real = String(e.stdout || ''); realErr = String(e.stderr || ''); }
  var raw = sh('java -cp "' + BUILD + '" Tracer "' + wd + '" ' + meta.main + ' ' + (meta.max || 700));
  var t = JSON.parse(raw.trim());
  var steps = [], prev = {};
  t.steps.forEach(function (s) {
    var o = { l: s.l };
    if (s.f !== undefined) o.f = s.f; if (s.end) o.end = 1; if (s.x) o.x = s.x;
    ['s', 'st', 'h', 'o'].forEach(function (k) { var j = JSON.stringify(s[k]); if (j !== prev[k]) { o[k] = s[k]; prev[k] = j; } });
    steps.push(o);
  });
  var lastOut = t.steps.length ? t.steps[t.steps.length - 1].o : '';
  var entry = { id: id, title: meta.title, main: meta.main, note: meta.note || '', files: srcs.map(function (s) { return { n: s.n, src: s.src, k: classify(s.src) }; }), out: real, steps: steps };
  if (t.exception) entry.exception = t.exception;
  real = real.replace(/\r/g, ''); entry.out = real;
  if (!meta.exception && lastOut !== real) throw new Error(id + ': traced output differs from the real run\n--- traced\n' + lastOut + '\n--- real\n' + real);
  if (!meta.exception && realErr && /Exception|Error/.test(realErr)) throw new Error(id + ' threw unexpectedly:\n' + realErr);
  fs.writeFileSync(cf, JSON.stringify({ key: key, entry: entry }));
  return entry;
}

var ids = fs.readdirSync(JAVA).filter(function (d) { return d.indexOf('ans-') !== 0 && fs.existsSync(path.join(JAVA, d, 'meta.json')); }).sort();
var all = {}, n = 0, bad = 0;
ids.forEach(function (id) {
  if (want.length && want.indexOf(id) < 0) { var cf = path.join(CACHE, id + '.json'); if (fs.existsSync(cf)) all[id] = JSON.parse(fs.readFileSync(cf, 'utf8')).entry; return; }
  try { all[id] = build(id); n++; console.log('ok  ', id, all[id].steps.length + ' steps'); } catch (e) { bad++; console.log('FAIL', id, String(e.message || e).split('\n').slice(0, 12).join('\n')); }
});
var js = '/* Generated by tools/gen-traces.js from the programs in java/. Do not edit by hand. */\nvar TRACES = ' + JSON.stringify(all) + ';\nif (typeof module !== \'undefined\') module.exports = { TRACES: TRACES };\n';
if (!want.length || bad === 0) fs.writeFileSync(path.join(ROOT, 'src', 'data-traces.js'), js);
console.log(n + ' traced, ' + bad + ' failed, ' + Object.keys(all).length + ' in data-traces.js (' + Math.round(js.length / 1024) + ' KB)');
process.exit(bad ? 1 : 0);
