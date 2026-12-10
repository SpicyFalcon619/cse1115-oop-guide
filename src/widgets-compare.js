/* Side-by-side comparison tables: inside each deck (Compare part) and on the All comparisons page. */
function oCmpHTML(c) {
  var o = c.lead ? '<p class="sl-lead">' + oEsc(c.lead) + '</p>' : '';
  o += '<div class="scroll cmp"><table class="cmp-t cols' + c.head.length + '"><thead><tr>' + c.head.map(function (h) { return '<th scope="col">' + oEsc(h) + '</th>'; }).join('') + '</tr></thead><tbody>';
  o += c.rows.map(function (r) { return '<tr><th scope="row">' + oEsc(r[0]) + '</th>' + r.slice(1).map(function (x) { return '<td>' + oEsc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
  o += '</tbody></table></div>';
  if (c.pick) o += '<p class="cmp-pick"><b>How to tell them apart</b>' + oEsc(c.pick) + '</p>';
  return o;
}
OOP_WIDGETS.compare = function (el) {
  var TOPICS = [
    ['Arrays', ['arrays', 'arrays-2d', 'loops']],
    ['Classes', ['class-object', 'constructors', 'init-order']],
    ['Methods', ['pass-value', 'varargs', 'access', 'scope-gc']],
    ['Inheritance', ['inheritance', 'super', 'object-class', 'encapsulation']],
    ['Polymorphism', ['overloading', 'overriding', 'polymorphism']],
    ['static and final', ['static', 'final']]
  ], cur = 0;
  function draw() {
    var out = '';
    TOPICS[cur][1].forEach(function (id) { (CMP[id] || []).forEach(function (c) { out += '<section class="cmp-blk"><h3>' + oEsc(c.t) + '</h3>' + oCmpHTML(c) + '</section>'; }); });
    el.innerHTML = '<div class="qp-bar" role="tablist">' + TOPICS.map(function (t, i) { return '<button type="button" class="sc-o' + (i === cur ? ' on' : '') + '" data-c="' + i + '" aria-pressed="' + (i === cur) + '">' + oEsc(t[0]) + '</button>'; }).join('') + '</div>' + out;
  }
  el.addEventListener('click', function (e) { var b = e.target.closest('button[data-c]'); if (b) { cur = +b.dataset.c; draw(); } });
  draw();
};
