/* Diagrams for the topic slides, drawn as inline SVG with the site's colours (so they follow the theme).
   Helpers: B box, C circle, L straight arrow, Q curved arrow, T text, S svg wrapper. Colour classes: s violet, w amber, a teal, g green, r red, m ghost. */
var FIG = {};
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, s, cls, anchor) { return '<text class="' + (cls || 'ft') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" dominant-baseline="central">' + esc(s) + '</text>'; }
  function B(x, y, w, h, lines, col, o) {
    o = o || {}; var l = Array.isArray(lines) ? lines : String(lines).split('|'), lh = 17, y0 = y + h / 2 - (l.length - 1) * lh / 2;
    var out = '<rect class="fb ' + (col || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r || 9) + '"/>';
    l.forEach(function (s, i) { var bold = o.bold || (i === 0 && l.length > 1 && !o.nobold) || (l.length === 1 && !o.nobold && o.bold !== false); out += '<text class="ft' + (bold ? ' ftb' : '') + (o.mono && (i > 0 || o.mono === 'all') ? ' ftm' : '') + '" x="' + (x + w / 2) + '" y="' + (y0 + i * lh) + '" text-anchor="middle" dominant-baseline="central">' + esc(s) + '</text>'; });
    return out;
  }
  function head(x2, y2, a, c) {
    var hs = 9, p1 = [x2 - hs * Math.cos(a) + hs * .5 * Math.sin(a), y2 - hs * Math.sin(a) - hs * .5 * Math.cos(a)], p2 = [x2 - hs * Math.cos(a) - hs * .5 * Math.sin(a), y2 - hs * Math.sin(a) + hs * .5 * Math.cos(a)];
    return '<polygon class="fh ' + (c || '') + '" points="' + x2 + ',' + y2 + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '"/>';
  }
  function L(x1, y1, x2, y2, c, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - Math.cos(a) * 8, by = y2 - Math.sin(a) * 8;
    return '<line class="fl ' + (c || '') + (dash ? ' dash' : '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '"/>' + head(x2, y2, a, c);
  }
  function Q(x1, y1, cx, cy, x2, y2, c, dash) {
    var a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - Math.cos(a) * 8, by = y2 - Math.sin(a) * 8;
    return '<path class="fl ' + (c || '') + (dash ? ' dash' : '') + '" d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>' + head(x2, y2, a, c);
  }
  function S(w, h, label, body) { return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '"><title>' + esc(label) + '</title>' + body + '</svg>'; }
  /* a row of array cells with the index above each */
  function cells(x, y, vals, cw, col, idx) {
    var o = '';
    vals.forEach(function (v, i) { o += B(x + i * cw, y, cw, 34, String(v), col || '', { r: 3, mono: 'all', bold: false }); if (idx !== false) o += T(x + i * cw + cw / 2, y - 10, String(i), 'fts'); });
    return o;
  }

  /* ---------- arrays ---------- */
  FIG.arrayref = function () {
    var o = B(10, 62, 130, 40, 'marks', 's', { mono: 'all', bold: false }) + T(75, 118, 'a reference variable', 'fts');
    o += L(140, 82, 214, 82, 's');
    o += cells(220, 66, [0, 0, 0, 0, 0], 56, 'a') + T(510, 83, 'new int[5]', 'ftm', 'start') + T(220, 130, 'marks.length is 5, the last index is 4', 'fts', 'start');
    o += B(10, 162, 130, 40, 'b', 's', { mono: 'all', bold: false }) + Q(140, 182, 220, 160, 300, 104, 's', true) + T(150, 218, 'int[] b = marks;  is a second name, not a copy', 'fts', 'start');
    return S(720, 236, 'The variable marks holds an arrow to an array object of five boxes numbered 0 to 4; b = marks gives a second arrow to the same boxes', o);
  };
  FIG.arraynull = function () {
    var o = B(10, 40, 130, 40, 'list', 's', { mono: 'all', bold: false }) + L(140, 60, 204, 60, 's');
    o += cells(210, 44, ['arrow', 'null', 'null'], 80, 'w');
    o += B(210, 130, 190, 54, ['Student object', 'name = Rashid'], 'g');
    o += L(250, 78, 280, 130, 'g');
    o += T(470, 52, 'Student[] list = new Student[3];', 'ftm', 'start');
    o += T(470, 78, 'list[0] = new Student(...) fills box 0 only', 'fts', 'start');
    o += T(470, 100, 'list[1].name throws NullPointerException', 'fts', 'start');
    return S(720, 204, 'An array of Student objects has three boxes; only box 0 points to a Student, the others are null', o);
  };
  FIG.jagged = function () {
    var rows = [[1, 2, 4, 6, 7], [3, -1], null, [9, 2, 6]], o = B(10, 26, 86, 140, '', 's') + T(53, 14, 't (4 rows)', 'fts');
    rows.forEach(function (r, i) {
      var y = 34 + i * 33;
      o += B(18, y, 70, 26, 't[' + i + ']', 's', { r: 3, mono: 'all', bold: false });
      if (r) { o += L(88, y + 13, 150, y + 13, 's') + cells(156, y - 2, r, 46, 'a', false) + T(156 + r.length * 46 + 12, y + 15, 'length ' + r.length, 'fts', 'start'); }
      else o += T(122, y + 14, 'null', 'ftm') + T(156, y + 14, 'row 2 was never created: t[2][0] throws NullPointerException', 'fts', 'start');
    });
    return S(720, 176, 'A jagged array t with four rows of lengths 5, 2, a row that does not exist yet, and 3', o);
  };

  /* ---------- classes and objects ---------- */
  FIG.classobj = function () {
    var o = B(10, 30, 190, 150, ['class Student', 'String name', 'double cgpa', 'void display()'], 'm');
    o += T(105, 198, 'the blueprint', 'fts');
    o += B(330, 20, 190, 70, ['name = Rashid', 'cgpa = 3.5'], 'a', { mono: true }) + B(330, 120, 190, 70, ['name = Amina', 'cgpa = 3.9'], 'a', { mono: true });
    o += L(200, 70, 326, 55, 'm', true) + L(200, 130, 326, 155, 'm', true) + T(262, 50, 'new', 'fts') + T(262, 156, 'new', 'fts');
    o += B(580, 40, 100, 30, 's1', 's', { mono: 'all', bold: false }) + L(580, 55, 524, 55, 's') + B(580, 140, 100, 30, 's2', 's', { mono: 'all', bold: false }) + L(580, 155, 524, 155, 's');
    o += T(330, 210, 'two objects, each with its own fields', 'fts', 'start');
    return S(700, 226, 'One class Student produces two objects, each with its own name and cgpa, reached through variables s1 and s2', o);
  };
  FIG.refshare = function () {
    var o = T(10, 14, 'Before', 'ft ftb', 'start');
    o += B(10, 30, 70, 30, 'r', 's', { mono: 'all', bold: false }) + L(80, 45, 160, 45, 's') + B(166, 26, 150, 38, 'Rashid', 'a');
    o += B(10, 80, 70, 30, 'k', 's', { mono: 'all', bold: false }) + L(80, 95, 160, 95, 's') + B(166, 76, 150, 38, 'Kashem', 'a');
    o += T(380, 14, 'After  r = k;', 'ft ftb', 'start');
    o += B(380, 30, 70, 30, 'r', 's', { mono: 'all', bold: false }) + B(380, 80, 70, 30, 'k', 's', { mono: 'all', bold: false });
    o += L(450, 45, 534, 86, 's') + L(450, 95, 534, 95, 's') + B(540, 76, 150, 38, 'Kashem', 'a');
    o += B(540, 22, 150, 38, 'Rashid', 'r', { bold: false }) + T(615, 72, 'no arrow left: garbage', 'fts');
    o += T(10, 144, 'The assignment copied the arrow. There is still only one Kashem object, now with two names, and Rashid has no name at all.', 'fts', 'start');
    return S(710, 160, 'After r = k both variables point to the Kashem object and the Rashid object has no reference left', o);
  };

  /* ---------- constructors and initialisation ---------- */
  FIG.ctororder = function () {
    var o = B(10, 10, 700, 52, ['Static code: once per class, the first time the class is used (before main for the main class)'], 'w', { bold: false });
    o += T(10, 90, 'new Gadget() does this, for every object:', 'ft ftb', 'start');
    o += B(10, 106, 160, 82, ['1', 'memory is made;', 'fields get 0, false, null'], 'm') + L(170, 147, 196, 147) + B(200, 106, 180, 82, ['2', 'field initialisers and', 'instance blocks, top down'], 'a') + L(380, 147, 406, 147) + B(410, 106, 140, 82, ['3', 'the constructor', 'body'], 's') + L(550, 147, 576, 147) + B(580, 106, 130, 82, ['4', 'new returns the', 'object arrow'], 'g');
    o += T(10, 214, 'With a parent class, the parent goes through 2 and 3 first. With this(...), step 2 happens before the body of the last constructor in the chain.', 'fts', 'start');
    return S(720, 232, 'Static code runs once per class; each new object gets default values, then field initialisers and instance blocks, then the constructor body', o);
  };
  FIG.thischain = function () {
    var o = T(10, 14, 'new Sum(100, 150, 300)', 'ftm', 'start');
    o += B(10, 30, 210, 54, ['Sum(int,int,int)', 'this(50, 20);'], 's') + L(220, 57, 258, 57, 's');
    o += B(262, 30, 200, 54, ['Sum(int,int)', 'this(500);'], 's') + L(462, 57, 500, 57, 's');
    o += B(504, 30, 200, 54, ['Sum(int)', 'the real work'], 'a') + T(604, 100, 'blocks run once, just before this body', 'fts');
    o += T(10, 130, 'Bodies finish in reverse order:', 'ft ftb', 'start');
    o += B(10, 150, 200, 44, ['1st: Sum(int)'], 'a') + L(210, 172, 248, 172) + B(252, 150, 200, 44, ['2nd: Sum(int,int)'], 's') + L(452, 172, 490, 172) + B(494, 150, 210, 44, ['3rd: Sum(int,int,int)'], 's');
    return S(720, 214, 'A chain of this(...) calls goes inwards to the innermost constructor, then the bodies finish from the innermost back out', o);
  };

  /* ---------- parameters and memory ---------- */
  FIG.passcopy = function () {
    var o = T(10, 16, 'Primitive: the number is copied', 'ft ftb', 'start');
    o += B(10, 34, 150, 74, ['caller', 'a = 10', 'b = 20'], 's', { mono: true }) + L(160, 71, 238, 71, 'g') + T(200, 58, 'copy', 'fts') + B(244, 34, 190, 74, ['swap(num1, num2)', 'num1 = 20', 'num2 = 10'], 'a', { mono: true });
    o += T(470, 71, 'the caller still has a = 10, b = 20', 'fts', 'start');
    o += T(10, 148, 'Object: the arrow is copied, the object is shared', 'ft ftb', 'start');
    o += B(10, 166, 120, 34, 't', 's', { mono: 'all', bold: false }) + B(10, 210, 120, 34, 'test', 'a', { mono: 'all', bold: false });
    o += L(130, 183, 250, 203, 's') + L(130, 227, 250, 216, 'g') + B(256, 186, 230, 56, ['Test object', 'score = 10, then 15'], 'g', { mono: true });
    o += T(510, 214, 'the caller sees 15', 'fts', 'start');
    return S(720, 262, 'A primitive parameter is a copy that the method can change without affecting the caller; an object parameter is a copy of the arrow, so both reach the same object', o);
  };
  FIG.gc = function () {
    var o = T(10, 14, 'accountR = accountK;', 'ftm', 'start');
    o += B(10, 32, 100, 30, 'accountR', 's', { mono: 'all', bold: false }) + L(110, 47, 214, 94, 's') + B(10, 84, 100, 30, 'accountK', 's', { mono: 'all', bold: false }) + L(110, 99, 210, 103, 's') + B(216, 84, 160, 34, 'Kashem', 'a') + B(216, 26, 160, 34, 'Rashid', 'r', { bold: false }) + T(410, 43, 'Rashid: eligible for garbage collection', 'fts', 'start');
    o += T(10, 150, 'accountK = null; accountR = null;', 'ftm', 'start');
    o += B(10, 168, 100, 30, 'accountR', 's', { mono: 'all', bold: false }) + T(150, 183, 'null', 'ftm') + B(216, 166, 160, 34, 'Kashem', 'r', { bold: false }) + T(410, 183, 'Kashem: now eligible too', 'fts', 'start');
    return S(720, 214, 'An object becomes eligible for garbage collection when no variable refers to it any more', o);
  };

  /* ---------- access ---------- */
  FIG.accessrings = function () {
    var o = '<rect class="fb w" x="6" y="6" width="708" height="206" rx="16"/><rect class="fb a" x="60" y="40" width="600" height="150" rx="14"/><rect class="fb s" x="130" y="76" width="460" height="100" rx="12"/><rect class="fb g" x="220" y="108" width="280" height="56" rx="10"/>';
    o += T(360, 24, 'public: every class everywhere', 'ft ftb') + T(360, 56, 'protected: its package, and subclasses in other packages', 'ft ftb') + T(360, 92, 'no modifier: classes in the same package only', 'ft ftb') + T(360, 136, 'private: this class only', 'ft ftb');
    return S(720, 220, 'Four nested regions: private inside no modifier inside protected inside public', o);
  };

  /* ---------- inheritance ---------- */
  FIG.inherittree = function () {
    var o = B(280, 6, 160, 38, 'Object', 'm') + L(360, 88, 360, 46, 'm', true) + B(260, 90, 200, 50, ['Animal', 'name, eat()'], 's');
    o += L(190, 190, 310, 142, 's') + L(530, 190, 410, 142, 's') + B(90, 190, 200, 50, ['Dog', 'adds fetch()'], 'a') + B(430, 190, 200, 50, ['Cat', 'adds purr()'], 'a');
    o += T(220, 160, 'extends', 'fts') + T(500, 160, 'extends', 'fts') + T(480, 112, 'every class ends at Object', 'fts', 'start');
    return S(720, 252, 'Dog and Cat extend Animal, which extends Object; a child contains everything its parent has and adds its own', o);
  };
  FIG.superorder = function () {
    var o = B(10, 20, 200, 66, ['class A', 'body runs first'], 'a') + B(260, 20, 200, 66, ['class B extends A', 'body runs second'], 's') + B(510, 20, 200, 66, ['class C extends B', 'body runs third'], 'w');
    o += L(260, 53, 214, 53, 'm') + L(510, 53, 464, 53, 'm') + T(237, 38, 'super()', 'fts') + T(487, 38, 'super()', 'fts');
    o += T(10, 118, 'new C() starts C\'s constructor, but its first act is super(), which starts B, whose first act is super(), which starts A.', 'fts', 'start');
    o += T(10, 140, 'A finishes first, then B, then C: the output reads Inside A, Inside B, Inside C.', 'fts', 'start');
    return S(720, 156, 'new C() calls super() up the chain, so the constructor bodies finish in the order A, B, C', o);
  };

  /* ---------- overloading, overriding, polymorphism ---------- */
  FIG.overvs = function () {
    var o = T(10, 14, 'Overloading: one class, same name, different parameters', 'ft ftb', 'start');
    o += B(10, 30, 300, 100, ['class OverloadDemo', 'test()', 'test(int a)', 'test(double a)'], 'a', { mono: true }) + T(340, 80, 'the compiler picks one from the arguments', 'fts', 'start');
    o += T(10, 164, 'Overriding: parent and child, same signature', 'ft ftb', 'start');
    o += B(10, 180, 200, 56, ['Parent', 'display()'], 's', { mono: true }) + B(300, 180, 240, 56, ['Child', 'display()  replaces it'], 'w', { mono: true }) + L(300, 208, 214, 208, 's') + T(257, 192, 'extends', 'fts');
    o += T(560, 208, 'the object decides which runs', 'fts', 'start');
    return S(760, 256, 'Overloading puts several same-named methods with different parameters in one class; overriding replaces a parent method in a child class', o);
  };
  FIG.polyview = function () {
    var o = B(10, 70, 170, 54, ['Animal a', 'the variable type'], 's', { mono: true }) + L(180, 97, 284, 97, 's');
    o += B(290, 20, 220, 150, ['a Bird object', 'sleep()  Bird version', 'fly()  Bird only', 'x = 12'], 'a', { mono: true });
    o += T(10, 154, 'The variable decides what you may call:', 'fts', 'start') + T(10, 174, 'a.sleep() compiles, a.fly() does not.', 'fts', 'start');
    o += T(530, 70, 'The object decides which', 'fts', 'start') + T(530, 90, 'version runs: Bird\'s sleep().', 'fts', 'start') + T(530, 118, 'Fields follow the variable:', 'fts', 'start') + T(530, 138, 'a.x reads Animal\'s x.', 'fts', 'start');
    return S(720, 190, 'A parent type variable holding a child object: the variable type decides which methods can be called, the object decides which overridden version runs', o);
  };
  FIG.binding = function () {
    var o = T(10, 14, 'The compiler', 'ft ftb', 'start') + T(380, 14, 'The running program', 'ft ftb', 'start');
    o += B(10, 30, 340, 130, ['Checks the variable type', 'Is there a method with this name', 'and these arguments in that type?', 'Overloaded, static, private and', 'final calls are settled here'], 'w', { nobold: false });
    o += L(350, 95, 378, 95, 'm') + B(380, 30, 330, 130, ['Looks at the real object', 'Which class is it?', 'Run that class\'s version', 'Overridden methods are', 'settled here: dynamic binding'], 'a');
    o += T(10, 184, 'Compile time: could you call it?   Run time: which one actually runs?', 'fts', 'start');
    return S(720, 200, 'Static binding is settled at compile time from types; dynamic binding is settled at run time from the real object', o);
  };

  /* ---------- static and final ---------- */
  FIG.staticshared = function () {
    var o = B(220, 10, 280, 64, ['Counter  (the class)', 'static int count = 3'], 'w', { mono: true });
    [['c1', 20], ['c2', 260], ['c3', 500]].forEach(function (c) { o += B(c[1], 130, 200, 60, [c[0], 'mine = 1'], 'a', { mono: true }); o += L(c[1] + 100, 130, 360, 76, 'm', true); });
    o += T(10, 104, 'count is kept once, with the class', 'fts', 'start') + T(10, 214, 'Every object has its own mine, but all three share the one count.', 'fts', 'start');
    return S(720, 232, 'One static variable count lives with the class and is shared by three objects, each with its own instance variable', o);
  };
  FIG.finalthree = function () {
    var o = B(10, 20, 220, 130, ['final variable', 'final int MAX = 100;', 'MAX = 200;  error', 'one value, for ever'], 's', { mono: true });
    o += B(250, 20, 220, 130, ['final method', 'final void show() { }', 'void show() { }  error', 'in a child class'], 'a', { mono: true });
    o += B(490, 20, 220, 130, ['final class', 'final class Vehicle { }', 'class Car extends Vehicle', 'error'], 'w', { mono: true });
    o += T(10, 176, 'Blank final: assigned once in the constructor.  Static blank final: assigned once in a static block.', 'fts', 'start');
    return S(720, 192, 'A final variable cannot be reassigned, a final method cannot be overridden, a final class cannot be extended', o);
  };
})();

var FIGS = {
  arrays: [{ id: 'arrayref', t: 'An array is a row of boxes behind an arrow', after: 'What an array is', lead: 'The variable is only the arrow. The boxes are the object.' }, { id: 'arraynull', t: 'An array of objects starts empty', after: 'Arrays of objects', lead: 'Making the array does not make any students.' }],
  'arrays-2d': [{ id: 'jagged', t: 'A jagged array drawn out', after: 'Building rows', lead: 'Each row is its own array. A row that was never created is null.' }],
  'class-object': [{ id: 'classobj', t: 'One class, many objects', after: 'Class and object' }, { id: 'refshare', t: 'Copying a reference shares the object', after: 'Making and using objects', lead: 'This picture is the key to every reference question.' }],
  constructors: [{ id: 'thischain', t: 'A this(...) chain, drawn', after: 'One constructor calling another', lead: 'Calls go inwards, bodies finish outwards.' }],
  'init-order': [{ id: 'ctororder', t: 'What new does, in order', after: 'What happens for one object' }],
  'pass-value': [{ id: 'passcopy', t: 'What is copied', after: 'What happens with objects', lead: 'The number is copied for a primitive. The arrow is copied for an object.' }],
  access: [{ id: 'accessrings', t: 'The four levels as nested regions', after: 'The four access levels', lead: 'Each region contains the narrower ones inside it.' }],
  'scope-gc': [{ id: 'gc', t: 'Becoming garbage', after: 'Garbage collection' }],
  inheritance: [{ id: 'inherittree', t: 'A family of classes', after: 'The Object class' }],
  super: [{ id: 'superorder', t: 'Constructors run from the top down', after: 'The parent is built first' }],
  overriding: [{ id: 'overvs', t: 'Overloading and overriding drawn', after: 'Overriding is decided at run time' }],
  polymorphism: [{ id: 'polyview', t: 'The variable and the object', after: 'Two checks, two different questions', lead: 'Two different things decide two different questions.' }, { id: 'binding', t: 'Compile time and run time', after: 'Static and dynamic binding' }],
  static: [{ id: 'staticshared', t: 'One count, many objects', after: 'static means the class owns it' }],
  final: [{ id: 'finalthree', t: 'The three places for final', after: 'final on a method and on a class' }]
};
if (typeof module !== 'undefined') module.exports = { FIG: FIG, FIGS: FIGS };
