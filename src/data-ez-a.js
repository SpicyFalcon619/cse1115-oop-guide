/* "Understand it" slides, part A: arrays, classes and objects, methods.
   Each idea is explained the way a good teacher would say it, simply, with the exam wording built in.
   card: n = name, a = also called, x = the explanation (HTML allowed: b, code, br). No straight single quotes inside the strings. */
var EZ = window.EZ || {};
Object.assign(EZ, {
  arrays: [
    { t: 'What an array is', cards: [
      { n: 'Array', x: 'An <b>array</b> is a row of boxes that all hold the same type of thing, all under one name. <code>int[] marks = new int[5];</code> gives you five int boxes called <code>marks[0]</code> to <code>marks[4]</code>. The number in the brackets is the <b>index</b>. Counting starts at <b>0</b>, so the last box is <code>marks.length - 1</code>. The size is fixed when you create the array and cannot change afterwards.' },
      { n: 'An array is an object', x: 'In Java an array is a real object, made with <code>new</code>. The variable <code>marks</code> does not contain the boxes. It holds an <b>arrow</b> (a <b>reference</b>) to them. Two things follow. First, <code>marks.length</code> (a field, no brackets) tells you the size. Second, <code>int[] b = marks;</code> does <b>not</b> copy the boxes: it makes <code>b</code> a second name for the same boxes. That is the Java difference from C that the slides stress: Java arrays are references and they know their own size.' }
    ] },
    { t: 'Making an array', cards: [
      { n: 'Creating and filling', x: 'There are two steps hiding in <code>int[] a = new int[10];</code>: declare the variable (<code>int[] a</code>), then create the array (<code>new int[10]</code>). If you already know the values you can do both at once: <code>int[] a = {1, 2, 3};</code>. After the declaration line you must say <code>new</code> again: <code>a = new int[]{1, 2, 3};</code>. The short form <code>a = {1, 2, 3};</code> is a <b>compile error</b> anywhere except in the declaration itself.' },
      { n: 'Default values', x: 'Java fills a new array for you. Number boxes start at <b>0</b>, boolean boxes at <b>false</b>, char boxes at the null character, and boxes that hold objects (including String) start at <b>null</b>. So <code>new int[3]</code> is three zeros, but <code>new Student[3]</code> is three empty slots, not three students.' }
    ] },
    { t: 'Going through an array', cards: [
      { n: 'The index loop', x: 'Use a <code>for</code> loop from 0 while <code>i &lt; a.length</code>. Writing <code>&lt;=</code> by mistake reads one box too far and Java stops with <b>ArrayIndexOutOfBoundsException</b>. The same error happens for index -1 or any index that is not in 0 to length - 1.' },
      { n: 'Enhanced for, or for-each', a: 'for-each', x: '<code>for (int x : nums) sum += x;</code> hands you each element in turn, from the first to the last. You cannot get the boundaries wrong, which is its advantage. Use it when you only need to read the values. When you need the position, or you want to change a box, use the index loop. For an array of objects the loop variable is a reference, so <code>s.name = "x"</code> through it does change the object.' }
    ] },
    { t: 'Arrays of objects', cards: [
      { n: 'Array of objects', x: '<code>Student[] list = new Student[2];</code> builds the row of boxes, and nothing else. Every box is <b>null</b>. The students do not exist until you write <code>list[0] = new Student("Rashid", 3.5);</code>. If you skip that and use <code>list[1].name</code>, you get a <b>NullPointerException</b>, because you are following an arrow that points nowhere. This is the trap in questions where the array is filled in a loop with <code>new</code> on every position.' }
    ] }
  ],
  'arrays-2d': [
    { t: 'A 2D array is an array of arrays', cards: [
      { n: '2D array', x: '<code>int[][] g = new int[2][3];</code> is not a flat table. It is an outer array with 2 boxes, and each box holds an arrow to its own inner array of 3 ints. So <code>g.length</code> is the number of <b>rows</b> (2), and <code>g[i].length</code> is the length of <b>row i</b> (3). The element <code>g[i][j]</code> means "go to row i, then to place j in it".' },
      { n: 'Rectangular and jagged', a: 'irregular array', x: 'Because every row is its own array, the rows are allowed to have <b>different lengths</b>. That is a <b>jagged</b> (irregular) array. You make one by giving only the first size, <code>int[][] t = new int[3][];</code>, and then building each row yourself: <code>t[0] = new int[5]; t[1] = new int[2];</code>. Until you do, each row is <b>null</b>, and <code>t[0][0]</code> would throw a NullPointerException.' }
    ] },
    { t: 'Building rows', cards: [
      { n: 'The sizes rule', x: 'When you create a 2D array you <b>must</b> give the first (leftmost) size. <code>new int[4][]</code> is fine, <code>new int[][4]</code> is a compile error. You can fill the rows with values straight away: <code>t[1] = new int[]{1, 2};</code>. What you cannot write is a size together with values, <code>new int[3]{3, 4, 5}</code>, because the compiler counts the values for you.' },
      { n: 'Initialising with braces', x: '<code>int[][] m = {{1, 2, 3}, {5, 6}};</code> creates a jagged array in one line: two rows, of length 3 and 2. This brace form is only allowed in the declaration.' }
    ] },
    { t: 'Walking a 2D array', cards: [
      { n: 'Nested loops', x: 'The outer loop picks a row, the inner loop walks along it. The inner limit must be the length of <b>that</b> row, <code>g[i].length</code>, never a fixed number. Then the same code works for rectangular and jagged arrays. Summing every element or printing row by row are the same loop with a different body.' },
      { n: 'Nested for-each', x: 'The shorter way is <code>for (int[] row : g) { for (int x : row) { ... } }</code>. The outer loop variable is a whole row, which is itself an array, so its type is <code>int[]</code>. Both forms appear in the slides and in the class code.' }
    ] }
  ],
  loops: [
    { t: 'Leaving a loop early', cards: [
      { n: 'break', x: '<b>break</b> ends the innermost loop (or switch) immediately and carries on with the line after it. In nested loops it only leaves the inner loop, so the outer loop continues with its next round.' },
      { n: 'continue', x: '<b>continue</b> does not leave the loop. It skips the rest of the current round and goes on to the next one: for a for-loop that means straight to the update part (<code>i++</code>) and then the condition test.' },
      { n: 'Labelled break', x: 'To leave more than the innermost loop, put a <b>label</b> before the outer loop or block (<code>Outer:</code>) and write <code>break Outer;</code>. Control jumps to the end of that labelled statement. In the slides the label sits on a plain block, and everything after the loops inside that block is skipped, but the line after the block still runs.' }
    ] }
  ],
  'class-object': [
    { t: 'Class and object', cards: [
      { n: 'Class', x: 'A <b>class</b> is a blueprint: it says what every object of that kind will contain and what it can do. It does not take up memory for any one student or any one bank account. It describes them. In Java it also defines a new data type, so <code>Student</code> becomes a type just like <code>int</code>.' },
      { n: 'Object', a: 'instance', x: 'An <b>object</b> is one real thing built from the blueprint, with its own values: this student, that bank account. "Object" and "instance" mean the same thing. You can build as many as you like, and each has its own separate copy of the fields.' }
    ] },
    { t: 'What a class contains', cards: [
      { n: 'Fields', a: 'instance variables, attributes, properties', x: 'The <b>fields</b> hold the data: <code>String name; double balance;</code>. Every object gets its own copy. Changing the balance of one account does not touch another.' },
      { n: 'Methods', a: 'behaviour', x: 'The <b>methods</b> are the actions: <code>deposit(double amount)</code>. Methods usually read and change the fields of the object they are called on. In OOP the data and the code that works on it live together, which is the idea of the whole subject.' }
    ] },
    { t: 'Making and using objects', cards: [
      { n: 'new and the dot', x: '<code>BankAccount acc = new BankAccount();</code> does two things. <code>new BankAccount()</code> builds the object in memory. The variable <code>acc</code> then holds an arrow to it. You reach inside with the <b>dot operator</b>: <code>acc.balance = 1000;</code> and <code>acc.deposit(2000);</code>.' },
      { n: 'Reference variable', x: 'A variable of a class type is a <b>reference</b>. It holds the address of an object, not the object. So <code>BankAccount x = acc;</code> copies the arrow: now <b>one</b> object has two names, and a change through either name shows up through the other. A new object appears only when you write <code>new</code>.' },
      { n: 'null', x: '<b>null</b> means "this variable points at no object". It is the default for any reference field or array box. Using a member through null, such as <code>acc.balance</code> when acc is null, throws <b>NullPointerException</b>. You cannot call a method on nothing.' }
    ] },
    { t: 'Default values of fields', cards: [
      { n: 'Default value', x: 'If you do not give a field a value, Java does it for you: numbers get <b>0</b> (or 0.0), boolean gets <b>false</b>, and every reference type, including String, gets <b>null</b>. So a new <code>BankAccount</code> has name null and balance 0.0. Local variables inside a method are different: Java does not give them a default, and using one before you assign it is a compile error.' }
    ] }
  ],
  constructors: [
    { t: 'What a constructor is', cards: [
      { n: 'Constructor', x: 'A <b>constructor</b> is the special block that runs automatically when you write <code>new</code>. It sets the new object up. It has the <b>same name as the class</b> and <b>no return type, not even void</b>. You never call it by name. Writing <code>new BankAccount("Rashid", "1000500", 1000.0)</code> runs the constructor whose parameters match those arguments.' },
      { n: 'Default constructor', x: 'If you write no constructor at all, Java supplies an invisible one with no parameters, which leaves every field at its default value. The moment you write <b>any</b> constructor of your own, the invisible one disappears. Then <code>new Student()</code> only works if you wrote a no-argument constructor yourself. That is behind many "does it compile?" questions.' }
    ] },
    { t: 'Overloaded constructors and this', cards: [
      { n: 'Several constructors', x: 'A class may have many constructors as long as their parameter lists differ: no arguments, a name and an id, or all four fields. This is <b>constructor overloading</b>. Java chooses by the arguments you pass. A <b>copy constructor</b> is just one that takes another object of the same class and copies its fields: <code>Student(Student s) { name = s.name; ... }</code>.' },
      { n: 'this.x = x', x: 'If a parameter has the same name as a field, the parameter wins inside the method, so <code>name = name;</code> assigns the parameter to itself and the field stays null. <code>this</code> means "the object being built or used right now", so <code>this.name = name;</code> says "the field name gets the parameter name". This is why so many exam constructors are full of <code>this</code>.' }
    ] },
    { t: 'One constructor calling another', cards: [
      { n: 'this(...)', x: 'Inside a constructor, <code>this(len, len, len);</code> calls <b>another constructor of the same class</b>, so the shorter constructors can hand the work to the full one instead of repeating it. The rule: a <code>this(...)</code> call must be the <b>first statement</b> of the constructor. That also means a constructor can contain at most one such call (it cannot have both this(...) and super(...)).' }
    ] }
  ],
  'init-order': [
    { t: 'Three ways to give a field its first value', cards: [
      { n: 'Direct assignment', x: 'Write the value where the field is declared: <code>double balance = 100.0;</code>. The simplest way, and the one to use when every object starts the same.' },
      { n: 'Instance initialisation block', x: 'A pair of braces <b>inside the class but outside any method</b>. The code in it runs for every new object. Use it when the setup needs a few lines and takes no parameters. A class can have several, and they run in the order they are written.' },
      { n: 'Constructor', x: 'The constructor is the place for values that come from outside, through its parameters. Direct assignments and blocks are used for what is the same for every object.' }
    ] },
    { t: 'What happens for one object', cards: [
      { n: 'The order for each new object', x: 'When you write <code>new</code>, Java first gives every field its default value (0, false, null). Then, from top to bottom <b>in the order they appear in the class</b>, it runs the field initialisers and the instance blocks. Only then does the body of the <b>constructor</b> run. So a block that sets <code>balance = 100</code> runs before a constructor that sets <code>balance = 5</code>, and the constructor has the last word.' },
      { n: 'With this(...)', x: 'If a constructor starts with <code>this(...)</code>, it hands over to another constructor <b>first</b>. The field initialisers and instance blocks run once, just before the body of the constructor that does not begin with this(...), which is the last one in the chain. Then the bodies finish in reverse: the innermost first, then each one that called it.' }
    ] },
    { t: 'Static code runs once', cards: [
      { n: 'Static block and static fields', x: 'Code marked <code>static</code> belongs to the class, not to any object. A <b>static block</b> and static field initialisers run <b>once</b>, when the class is loaded, which happens the first time the class is used: creating an object, calling a static method, or reading a static field. The class that holds <code>main</code> loads first, so its static blocks run <b>before main starts</b>. A second object of the same class does not run them again.' },
      { n: 'Full order in a question', x: 'To trace a program: (1) the static code of the class where main is, in order; (2) main starts; (3) each time a class is first touched, its static code runs right then; (4) for each <code>new</code>: parent first if there is one, then field initialisers and instance blocks in written order, then the constructor body, with this(...) chains going deepest first. Write the values of the variables on paper after every line.' }
    ] }
  ],
  'pass-value': [
    { t: 'Java passes a copy', cards: [
      { n: 'Pass by value', x: 'When you call a method, each parameter becomes a <b>new variable inside the method</b> that starts with a <b>copy</b> of the value you passed. In Java <b>all</b> parameters work this way: always by value, never by reference. C++ can pass a reference so the method changes your variable; Java cannot.' },
      { n: 'Primitives', x: 'For an int, double or boolean the copy is the number itself. If the method changes its parameter, only the copy changes. That is why the classic <code>swap(a, b)</code> method does nothing to the caller: it swaps its own two copies, then they vanish when the method ends.' }
    ] },
    { t: 'What happens with objects', cards: [
      { n: 'Passing an object', x: 'A variable of a class type holds an arrow, so the value that gets copied is the <b>arrow</b>. The method now has its own arrow to the <b>same object</b>. If it changes a field through that arrow, the object changes and the caller sees it: <code>test.score = newScore;</code> changes the very object <code>t</code> points to. This is "pass by value, but it behaves like pass by reference" in the slides.' },
      { n: 'Reassigning the parameter', x: 'If the method does <code>p = new Counter(99);</code> it only moves its own copy of the arrow to a new object. The caller\'s variable still points where it did. So there are two different things a method can do with an object parameter: <b>change the object</b> (the caller sees it) or <b>point the parameter somewhere else</b> (the caller does not).' }
    ] }
  ],
  varargs: [
    { t: 'Variable arguments', cards: [
      { n: 'varargs', a: 'variable-length arguments', x: 'The old way to pass "any number of values" was to build an array first and pass it. Since Java 5 you write three dots: <code>static void vaTest(int... v)</code>. Inside the method <code>v</code> is just an <code>int[]</code>, so <code>v.length</code> and the for-each loop work. Callers write <code>vaTest(10)</code>, <code>vaTest(1, 2, 3)</code>, or <code>vaTest()</code> with no arguments at all.' },
      { n: 'The two rules', x: 'A method may have normal parameters as well, but the varargs parameter must be the <b>last</b> one, and there can be only <b>one</b> varargs parameter. <code>int doIt(int a, int... vals)</code> is fine. <code>int doIt(int... vals, boolean flag)</code> and <code>int doIt(int... a, double... b)</code> are compile errors.' }
    ] }
  ],
  access: [
    { t: 'Packages', cards: [
      { n: 'Package', x: 'A <b>package</b> is a folder for related classes, like folders on your computer. It does three jobs: it organises a big project, it stops name clashes (two classes may share a name if they are in different packages), and it gives a level of protection, because some members can be limited to the same package. A class\'s full name is its package plus its name, such as <code>uiu.cse.Test</code>. You <code>import</code> a class from another package to use its short name; <code>java.lang</code> is always imported for you.' }
    ] },
    { t: 'The four access levels', cards: [
      { n: 'private', x: 'Visible only <b>inside the same class</b>. The strictest level, and the one to use for fields.' },
      { n: 'No modifier', a: 'default, package access', x: 'If you write nothing, the member is visible to every class in the <b>same package</b>, and to nobody outside it, <b>not even a subclass</b> in another package.' },
      { n: 'protected', x: 'Visible in the <b>same package</b>, and also to <b>subclasses in other packages</b>. So it is a little wider than no modifier, because it lets children outside the package in.' },
      { n: 'public', x: 'Visible <b>everywhere</b> the class itself is visible.' }
    ] },
    { t: 'Reading the table', cards: [
      { n: 'The five places', x: 'Exam questions give you a spot (same class, same package, a subclass in another package, a stranger in another package) and ask if the access works. Build the answer in order: <b>same class</b>: everything works. <b>Same package</b> (child or not): everything except private. <b>Different package, but a subclass</b>: only protected and public. <b>Different package, not a subclass</b>: only public. A top-level class itself can only be public or have no modifier.' }
    ] }
  ],
  'scope-gc': [
    { t: 'Scope and lifetime', cards: [
      { n: 'Scope', x: 'A variable is only visible inside the <b>braces</b> where it is declared, and only after the line that declares it. A variable declared inside an <code>if</code> block cannot be used in the <code>else</code>. To use it in both, declare it before the <code>if</code>. A local variable lives only while its block runs. Two variables can share a name if they are never alive at the same time (two different methods, or two separate blocks), or if one is a field and the other a local.' }
    ] },
    { t: 'Garbage collection', cards: [
      { n: 'Garbage collection', x: 'Java frees objects for you. An object becomes <b>eligible for garbage collection</b> when <b>no variable can reach it any more</b>. That happens when its last reference is pointed at something else (<code>accountR = accountK;</code>), set to null (<code>accountR = null;</code>), or disappears when a method ends and its local variables vanish. The collector runs at its own time, so you cannot say when the memory is actually freed.' }
    ] },
    { t: 'Recursion', cards: [
      { n: 'Recursion', x: 'A method that calls <b>itself</b>. Every recursive method needs two parts: a <b>stop condition</b> that returns without calling again, and a call to itself with a smaller problem. <code>factorial(n)</code> returns 1 when n &lt;= 0, otherwise <code>n * factorial(n - 1)</code>. Each call has its own frame with its own n on the stack. Recursion costs more than a loop, so use it only when it is natural.' }
    ] }
  ]
});
