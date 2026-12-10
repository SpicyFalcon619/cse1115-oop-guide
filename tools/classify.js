/* Labels every line of a Java source file by what kind of code it is, so the trace player can say
   "this is a static block" or "this is a field initialiser" instead of just "line 7".
   One character per line:  c constructor   m method   S static block   I instance block
                            s static field with initialiser   f instance field with initialiser   . anything else */
function classify(src) {
  var text = src, n = text.length, i = 0, line = 0;
  var kinds = src.split('\n').map(function () { return '.'; });
  var stack = [], classNames = [], hdr = '', hdrStart = -1;
  function top() { return stack.length ? stack[stack.length - 1] : { k: 'file' }; }
  function mark(a, b, k) { for (var x = a; x <= b; x++) if (kinds[x] === '.') kinds[x] = k; }
  function inBody(k) { return k === 'S' || k === 'I' || k === 'c' || k === 'm'; }
  function startHdr() { if (hdrStart < 0) hdrStart = line; }
  var MODS = /\b(public|private|protected|final|abstract|synchronized)\b/g;

  while (i < n) {
    var ch = text[i];
    if (ch === '\n') { line++; i++; hdr += ' '; continue; }
    if (ch === '/' && text[i + 1] === '/') { while (i < n && text[i] !== '\n') i++; continue; }
    if (ch === '/' && text[i + 1] === '*') { i += 2; while (i < n && !(text[i] === '*' && text[i + 1] === '/')) { if (text[i] === '\n') line++; i++; } i += 2; continue; }
    if (ch === '"' || ch === "'") {
      var q = ch; startHdr(); hdr += 'x'; i++;
      while (i < n && text[i] !== q) { if (text[i] === '\\') i++; if (text[i] === '\n') line++; i++; }
      i++;
      var tq = top(); if (inBody(tq.k)) mark(line, line, tq.k);
      continue;
    }
    if (ch === '{') {
      var h = hdr.replace(/\s+/g, ' ').trim(), t = top(), kind = 'other';
      if (t.k === 'class' || t.k === 'file') {
        if (/\b(class|interface|enum|record)\b/.test(h)) {
          kind = 'class';
          var m = /\bclass\s+(\w+)/.exec(h); classNames.push(m ? m[1] : '');
        } else if (h === 'static') kind = 'S';
        else if (h === '') kind = 'I';
        else if (h.indexOf('(') >= 0 && h.indexOf('=') < 0) {
          var id = /(\w+)\s*\(/.exec(h), before = id ? h.slice(0, h.indexOf(id[0])) : '';
          var named = id && classNames.length && id[1] === classNames[classNames.length - 1];
          kind = named && before.replace(MODS, '').trim() === '' ? 'c' : 'm';
        } else kind = 'init';
      }
      stack.push({ k: kind });
      var from = hdrStart < 0 ? line : hdrStart;
      if (inBody(kind)) mark(from, line, kind);
      hdr = ''; hdrStart = -1; i++; continue;
    }
    if (ch === '}') {
      var t2 = stack.pop();
      if (t2 && t2.k === 'class') classNames.pop();
      if (t2 && inBody(t2.k)) mark(line, line, t2.k);
      hdr = ''; hdrStart = -1; i++; continue;
    }
    if (ch === ';') {
      var t3 = top();
      if (t3.k === 'class' && hdrStart >= 0 && hdr.indexOf('=') >= 0) mark(hdrStart, line, /\bstatic\b/.test(hdr) ? 's' : 'f');
      else if (inBody(t3.k)) mark(line, line, t3.k);
      hdr = ''; hdrStart = -1; i++; continue;
    }
    if (!/\s/.test(ch)) startHdr();
    hdr += ch; i++;
    var tp = top(); if (inBody(tp.k) && !/\s/.test(ch)) mark(line, line, tp.k);
  }
  return kinds.join('');
}
if (typeof module !== 'undefined') module.exports = classify;
