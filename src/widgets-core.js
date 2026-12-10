/* Shared helpers and the widget table that ui.js and deck.js read. */
window.OOP_WIDGETS = {};
function oEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function oStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
function oCode(src, cls) { return '<pre class="rf-code' + (cls ? ' ' + cls : '') + '" tabindex="0">' + oEsc(src) + '</pre>'; }
/* a shuffled copy */
function oShuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
