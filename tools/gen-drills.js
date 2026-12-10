/* Writes fresh output-tracing drills into java/d-*. Each is a small random variant of a question shape the midterms keep asking
   (static block, instance block and constructor; this() chains; aliasing and a static budget; constructors in a family; passing arrays).
   The numbers are random but seeded, so the same drills come out every time. tools/gen-traces.js then runs them for real,
   so the answer to every drill is whatever Java prints. Usage: node tools/gen-drills.js */
var fs = require('fs'), path = require('path');
var JAVA = path.join(__dirname, '..', 'java');
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var R = rng(20261210);
function n(a, b) { return a + Math.floor(R() * (b - a + 1)); }

var TEMPLATES = [
  { key: 't1', title: 'static block, instance block and constructor', note: 'The shape of Spring 2026 Q3 and the practice sheet: one static block, an instance block and a constructor all changing a shared count and a per-object id. Two objects, a third name for the first, and static changed through an object.',
    make: function () {
      var c0 = n(0, 4), i0 = n(1, 9), s = n(1, 4), b = n(2, 6), k = n(2, 8), j = n(1, 5), m = n(5, 12), q = n(2, 9);
      return { main: 'Main', files: { 'Main.java':
        'class Counter {\n    static int count = ' + c0 + ';\n    int id = ' + i0 + ';\n\n    static {\n        count += ' + s + ';\n        System.out.println("static block");\n    }\n\n    {\n        count += ' + b + ';\n        id += count;\n        System.out.println("instance block");\n    }\n\n    Counter() {\n        count += ' + k + ';\n        id += ' + j + ';\n        System.out.println("constructor");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Counter t1 = new Counter();\n        Counter t2 = new Counter();\n        Counter t3 = t1;\n        t2.count += ' + m + ';\n        t3.id += ' + q + ';\n        System.out.println("t1: " + t1.count + " " + t1.id);\n        System.out.println("t2: " + t2.count + " " + t2.id);\n        System.out.println("t3: " + t3.count + " " + t3.id);\n    }\n}\n' } };
    } },
  { key: 't2', title: 'a this(...) chain with two instance blocks', note: 'The shape of Summer and Fall 2024 Q4: three constructors that call each other with this(...), and two instance blocks. Remember: the blocks run once, just before the innermost constructor body.',
    make: function () {
      var a = n(10, 40), b = n(2, 9) * 100, c = n(10, 30) * 10, d = n(3, 9) * 10, e = n(11, 20), f = n(21, 40), g = n(41, 60), p = n(2, 9) * 10, q = n(2, 9) * 10, r = n(2, 9) * 10;
      return { main: 'Sum', files: { 'Sum.java':
        'public class Sum {\n    int x, y, z;\n\n    {\n        System.out.println(x + y + z);\n    }\n\n    {\n        x = ' + e + ';\n        y = ' + f + ';\n        z = ' + g + ';\n        System.out.println(x + y + z);\n    }\n\n    public Sum(int x) {\n        this.x = x;\n        System.out.println(x + y + z);\n    }\n\n    public Sum(int x, int y) {\n        this(' + b + ');\n        this.x = x;\n        this.y = y;\n        System.out.println(x + y + z);\n    }\n\n    public Sum(int x, int y, int z) {\n        this(' + a + ', ' + d + ');\n        this.x = x;\n        this.y = y;\n        this.z = z;\n        System.out.println(x + y + z);\n    }\n\n    public static void main(String[] args) {\n        Sum s = new Sum(' + p + ', ' + q + ', ' + r + ');\n        System.out.println("done");\n    }\n}\n' } };
    } },
  { key: 't3', title: 'aliases, a static budget and a method that returns its argument', note: 'The shape of Summer 2026 Q2: e3 = e1 gives two names for one object, promote() changes the object it receives and returns it, and a static budget is shared by everybody.',
    make: function () {
      var bud = n(20, 90) * 100, s0 = n(1, 5) * 100, up = n(2, 5) * 25, cut1 = n(1, 4) * 50, cut2 = n(1, 3) * 25, s1 = n(2, 8) * 50, add = n(5, 20), padd = n(2, 6) * 25, bump = n(2, 9);
      return { main: 'Main', files: {
        'Employee.java': 'public class Employee {\n    static int budget = ' + bud + ';\n    int salary = ' + s0 + ';\n\n    Employee() {\n        System.out.println("no-arg constructor");\n        salary += ' + up + ';\n        budget -= ' + cut1 + ';\n    }\n\n    Employee(int s) {\n        System.out.println("one-arg constructor");\n        salary = s;\n        budget -= ' + cut2 + ';\n    }\n\n    static Employee promote(Employee e) {\n        e.salary += ' + padd + ';\n        budget += ' + bump + ';\n        return e;\n    }\n}\n',
        'Main.java': 'public class Main {\n    public static void main(String[] args) {\n        Employee e1 = new Employee();\n        Employee e2 = new Employee(' + s1 + ');\n        Employee e3 = e1;\n        e3.salary += ' + add + ';\n        Employee e4 = Employee.promote(e2);\n        e4.salary += ' + add + ';\n        e2 = Employee.promote(e1);\n        System.out.println("e1=" + e1.salary + " e2=" + e2.salary + " e3=" + e3.salary + " e4=" + e4.salary);\n        System.out.println("budget=" + Employee.budget + " " + e1.budget);\n    }\n}\n' }, order: ['Employee.java', 'Main.java'] };
    } },
  { key: 't4', title: 'constructors in a family, and an overridden method called too early', note: 'Inheritance and initialisation together. Watch what show() prints when the PARENT constructor calls it: the child’s field has not been given its value yet.',
    make: function () {
      var x = n(2, 9), y = n(1, 5), z = n(3, 9), add = n(1, 4);
      return { main: 'Main', files: { 'Main.java':
        'class A {\n    static int n = ' + x + ';\n    int v = ' + y + ';\n\n    static {\n        System.out.println("A static");\n    }\n\n    {\n        v += n;\n        System.out.println("A block, v = " + v);\n    }\n\n    A() {\n        System.out.println("A()");\n        show();\n    }\n\n    void show() {\n        System.out.println("A.show v = " + v);\n    }\n}\n\nclass B extends A {\n    int w = ' + z + ';\n\n    static {\n        System.out.println("B static");\n    }\n\n    B() {\n        System.out.println("B()");\n        w += v + ' + add + ';\n    }\n\n    void show() {\n        System.out.println("B.show w = " + w);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new B();\n        A a = new B();\n        a.show();\n    }\n}\n' } };
    } },
  { key: 't5', title: 'passing an array and an int to methods', note: 'Pass by value with an array: changing an element is seen by the caller, pointing the parameter at a new array is not, and an int is only ever a copy.',
    make: function () {
      var u = n(1, 9), v = n(1, 9), w = n(2, 9), p = n(10, 40), q = n(10, 40), x = n(2, 9);
      return { main: 'Main', files: { 'Main.java':
        'public class Main {\n    static void change(int[] a, int x) {\n        a[0] = a[0] + x;\n        x = x + 100;\n    }\n\n    static void reset(int[] a) {\n        a = new int[]{' + p + ', ' + q + '};\n        a[1] = a[1] + 1;\n    }\n\n    static int twice(int x) {\n        x = x * 2;\n        return x;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {' + u + ', ' + v + '};\n        int n = ' + w + ';\n        change(arr, n);\n        System.out.println(arr[0] + " " + n);\n        reset(arr);\n        System.out.println(arr[0] + " " + arr[1]);\n        int m = twice(n + ' + x + ');\n        System.out.println(m + " " + n);\n    }\n}\n' } };
    } }
];
var PER = 5, made = 0;
/* remove old drills first */
fs.readdirSync(JAVA).filter(function (d) { return /^d-t\d-\d$/.test(d); }).forEach(function (d) { fs.rmSync(path.join(JAVA, d), { recursive: true, force: true }); });
TEMPLATES.forEach(function (t, ti) {
  for (var k = 1; k <= PER; k++) {
    var g = t.make(), dir = path.join(JAVA, 'd-' + t.key + '-' + k); fs.mkdirSync(dir, { recursive: true });
    Object.keys(g.files).forEach(function (f) { fs.writeFileSync(path.join(dir, f), g.files[f]); });
    var meta = { title: 'Drill ' + (ti + 1) + '.' + k + ': ' + t.title, main: g.main, note: t.note };
    if (g.order) meta.order = g.order;
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta));
    made++;
  }
});
console.log(made + ' drills written to java/d-*');
