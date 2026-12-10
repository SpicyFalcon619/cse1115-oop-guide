/* "Understand it" slides, part B: the OOP principles (lecture 4, the 22-mark deck).
   Same rules as part A. */
var EZ = window.EZ || {};
Object.assign(EZ, {
  inheritance: [
    { t: 'What inheritance is', cards: [
      { n: 'Inheritance', x: '<b>Inheritance</b> lets a new class take over the fields and methods of an existing class and then add its own. The existing class is the <b>superclass</b> (parent, base class). The new one is the <b>subclass</b> (child, derived class). You write <code>class Child extends Parent { }</code> and a Child object can use everything non-private that Parent has. The reason is <b>reuse</b>: write the common code once, and organise classes in families, like Animal, with Dog and Cat below it.' },
      { n: 'What does and does not come across', x: 'A Child <b>inherits the fields and methods</b> of Parent, and each Child object contains its own copy of the parent\'s non-static fields. <b>Private</b> members are still inside the object, but the child\'s code cannot touch them directly: it needs a getter. And <b>constructors are not inherited</b>. A child must write its own and call the parent\'s with <code>super(...)</code>, the next page\'s topic.' }
    ] },
    { t: 'Kinds of inheritance', cards: [
      { n: 'Single, multilevel, hierarchical', x: '<b>Single</b>: one parent, one child. <b>Multilevel</b>: a chain, where a child is itself the parent of another class (Device, Electronics, SmartPhone). <b>Hierarchical</b>: one parent with several children (Shape with Circle and Square). All three are fine in Java.' },
      { n: 'Multiple inheritance', x: '<b>Multiple</b> inheritance is one child with two parents. Java <b>does not allow it for classes</b>: <code>class C extends A, B</code> is a compile error. <b>Hybrid</b> inheritance is a mix that includes multiple inheritance, so it is not allowed with classes either. (Interfaces give Java a safe way to get the same effect; that is a final-half topic.)' }
    ] },
    { t: 'The Object class', cards: [
      { n: 'Object', x: 'Every class in Java extends <code>java.lang.Object</code> without you writing it, either directly or through its parents. That is why <b>every object</b> has methods such as <code>toString()</code>, <code>equals(Object)</code>, <code>hashCode()</code> and <code>getClass()</code>, even in a class that never declared them. The next-but-one page is about the two you will override.' }
    ] }
  ],
  super: [
    { t: 'The super keyword', cards: [
      { n: 'super', x: '<code>super</code> is how a child class talks to its <b>immediate parent</b>. It has three uses. <code>super.name</code> reaches the parent\'s field when the child has one with the same name. <code>super.message()</code> runs the parent\'s version of a method that the child has replaced. And <code>super(...)</code> calls the <b>parent\'s constructor</b>.' }
    ] },
    { t: 'The parent is built first', cards: [
      { n: 'Implicit super()', x: 'A child object contains a parent part, and the parent part must be built first. So <b>the first thing every constructor does is call a parent constructor</b>. If you write nothing, the compiler quietly inserts <code>super();</code> as the first line. That is why constructors run from the top of the family down: for <code>new C()</code> where C extends B extends A, the order of the bodies is <b>A, then B, then C</b>.' },
      { n: 'When the parent has no no-argument constructor', x: 'The invisible <code>super();</code> only works if the parent has a constructor with no parameters. If the parent has only <code>Vehicle(String name)</code>, then <code>Bike() { }</code> does not compile ("implicit super constructor Vehicle() is undefined"). The fix is to call it yourself with an argument: <code>super("Bike");</code>. The call must be the <b>first statement</b> of the constructor.' }
    ] },
    { t: 'super and this together', cards: [
      { n: 'this(...) versus super(...)', x: '<code>this(...)</code> calls another constructor of the <b>same</b> class. <code>super(...)</code> calls a constructor of the <b>parent</b>. Each must be the first statement, so a constructor can use only one of them. If a constructor starts with <code>this(...)</code>, the super call happens in the constructor that it eventually reaches.' }
    ] }
  ],
  'object-class': [
    { t: 'toString()', cards: [
      { n: 'toString()', x: 'Gives the text version of an object. It is called for you whenever an object is printed (<code>System.out.println(seat)</code>) or joined to a string. The inherited version prints the class name, an @ and a hash code, like <code>Seat@1b6d3586</code>, which is useless. Override it to return something readable: <code>public String toString() { return "R" + row + "-S" + number; }</code>. It is declared <code>public</code> and returns a String.' }
    ] },
    { t: 'equals()', cards: [
      { n: 'equals() and ==', x: '<code>==</code> on two objects asks "are these the <b>same object</b>?", i.e. do the two arrows point at the same place. The inherited <code>equals</code> does exactly the same, as the slide says: it uses ==. Two separate <code>Point(1, 2)</code> objects are therefore not equal, although they hold the same numbers. If you want "same contents", <b>override equals</b>.' },
      { n: 'Overriding equals', x: 'The signature must be exactly <code>public boolean equals(Object o)</code>. The usual body: return false if <code>o</code> is not a Point (check with <code>instanceof</code>), cast it, and compare the fields: <code>return x == p.x &amp;&amp; y == p.y;</code>. If you change the parameter type to Point you have written an <b>overload</b>, not an override, and the real equals is still the old one. (Good practice also overrides <code>hashCode</code> together with equals, but the exam asks for equals and toString.)' }
    ] }
  ],
  encapsulation: [
    { t: 'What encapsulation is', cards: [
      { n: 'Encapsulation', x: '<b>Encapsulation</b> means wrapping the data and the code that works on it together in a class, and <b>hiding the data</b> from the outside. Think of a capsule: you use the buttons, not the machinery. The tool Java gives you is <b>access modifiers</b>. The standard recipe: make the fields <code>private</code> and provide <code>public</code> methods to read and change them.' },
      { n: 'Getter and setter', x: 'A <b>getter</b> returns a private field (<code>getBalance()</code>). A <b>setter</b> changes it (<code>setBalance(double b)</code>). They look like extra work, but they are what lets the class stay in control, as the next slide shows.' }
    ] },
    { t: 'Why it is worth it', cards: [
      { n: 'Benefits', x: 'Four benefits from the slides: it <b>hides complexity</b> from the user of the class; you can <b>add logic when a field changes</b>, such as refusing a negative age in <code>setAge</code>; the class is <b>easy to maintain</b>, since you can change the inside without breaking the callers; and you can make a field <b>read-only</b> (a getter and no setter) or <b>write-only</b> (a setter and no getter).' },
      { n: 'In the exam', x: 'You will see it as "the price must not be accessed directly from outside the class" or "you cannot change the access modifiers": that means <code>private</code> fields plus public getters and setters. And errors where main writes <code>f1.seatNumber = 32;</code> on a private field: the fix is a setter, never making the field public.' }
    ] }
  ],
  overloading: [
    { t: 'Same name, different parameters', cards: [
      { n: 'Overloading', x: '<b>Method overloading</b> is having several methods with the <b>same name in the same class</b>, as long as their parameters differ in <b>number, type or order</b>. The slides call that list, together with the name, the <b>signature</b>. <code>test()</code>, <code>test(int a)</code> and <code>test(double a)</code> can live side by side. The return type is <b>not</b> part of the signature, so two methods that differ only in return type are a compile error.' },
      { n: 'Which one is called', x: 'The compiler picks from the arguments you wrote: <code>ob.test(10)</code> finds the int version, <code>ob.test(123.25)</code> the double version. This is decided <b>when the program is compiled</b>, so it is called <b>static binding</b> (early binding). If there is no exact match, Java widens the argument (int to double) before giving up.' }
    ] },
    { t: 'Constructor overloading', cards: [
      { n: 'Overloaded constructors', x: 'Constructors can be overloaded in exactly the same way: <code>Box(double w, double h, double d)</code> and <code>Box(double len)</code>. Most real classes have several. They can call each other with <code>this(...)</code>: <code>Box(double len) { this(len, len, len); }</code>.' }
    ] }
  ],
  overriding: [
    { t: 'Replacing a parent\'s method', cards: [
      { n: 'Overriding', x: '<b>Overriding</b> is when a child class writes its own version of a method that its parent already has. A Child object then uses the child\'s version, and the parent\'s is hidden. To keep a little of the old behaviour, call <code>super.display();</code> inside the new version first. Put <code>@Override</code> above the method: the compiler then checks that you really are overriding and have not mistyped the name.' },
      { n: 'The rules', x: 'The method in the child must have the <b>same name and same parameter list</b> (the signature) and the <b>same return type</b>. Its access may be the <b>same or wider</b> (a public parent method cannot become package-level in the child). A <b>static</b> method cannot be overridden. A <b>final</b> method cannot be overridden. Change the parameters and you have written an overload, not an override.' }
    ] },
    { t: 'Overriding is decided at run time', cards: [
      { n: 'Dynamic binding', a: 'late binding', x: 'When a method is overridden, Java cannot know at compile time which version will run, because that depends on which <b>object</b> is actually there. So the choice is made <b>while the program runs</b>, from the real object, not the type of the variable. That is <b>dynamic binding</b>. Compare overloading, chosen at compile time from the arguments: that is the main contrast question.' }
    ] }
  ],
  polymorphism: [
    { t: 'One call, many behaviours', cards: [
      { n: 'Polymorphism', x: '<b>Poly</b> means many and <b>morph</b> means form. Polymorphism is being able to treat objects of different classes in the same way and have each do the right thing for what it is. The phrase from the slides: "one interface, multiple methods". The slides list three kinds in this course: <b>method overriding</b>, <b>method overloading</b> and <b>subclass polymorphism</b>.' },
      { n: 'Subclass polymorphism', x: 'A <b>parent type variable can hold a child object</b>: <code>Animal a = new Bird();</code>. There is one real object, a Bird, and the variable <code>a</code> is just a view of it as an Animal. If you call an overridden method through the parent variable, the <b>child\'s</b> version runs. This is what lets one loop over a <code>Shape[]</code> call <code>draw()</code> and get circles, rectangles and triangles.' }
    ] },
    { t: 'Two checks, two different questions', cards: [
      { n: 'Compile time: the variable type', x: 'First the compiler looks at the <b>type of the variable</b>, and asks "does that type have this method?". <code>Animal a = new Bird(); a.fly();</code> does not compile, because Animal has no <code>fly()</code>, even though the object is a Bird. What you may call is decided by the variable.' },
      { n: 'Run time: the object type', x: 'Then, when the program runs, Java looks at the <b>real object</b> and runs <i>its</i> version of an overridden method. <code>a.sleep()</code> runs Bird\'s sleep if Bird overrides it. <b>Which method may be called: the variable. Which version runs: the object.</b> One more catch: this applies to <b>methods</b> only. <b>Fields are not overridden</b>, so <code>p.x</code> uses the variable\'s type: a Parent variable holding a Child still reads Parent\'s x.' }
    ] },
    { t: 'Casting and instanceof', cards: [
      { n: 'Upcast and downcast', x: 'Moving up the family (Child to Parent) is automatic. Moving down needs an <b>explicit cast</b>: <code>((Bird) a).fly();</code>. The compiler lets any cast through between related classes, but at run time the object must really be that type. If it is not, you get <b>ClassCastException</b>: a Horse object cannot be cast to Bird.' },
      { n: 'instanceof', x: 'To avoid that, test first: <code>if (a instanceof Bird) ((Bird) a).fly();</code>. <code>instanceof</code> is true if the object is of that class or any subclass of it. Another way is <code>a.getClass().getName().equals("Bird")</code>, which only matches the exact class.' }
    ] },
    { t: 'Static and dynamic binding', cards: [
      { n: 'Binding', x: '<b>Binding</b> is connecting a method call to a method body. <b>Static</b> (early) binding is settled by the compiler. It applies to <b>static, private and final</b> methods, because none of them can be overridden, and to overloaded methods. <b>Dynamic</b> (late) binding is settled at run time, and applies to <b>overridden</b> methods.' },
      { n: 'Why it helps', x: 'Polymorphism lets you write <code>drawShape(Shape s) { s.draw(); }</code> once. When someone adds a new <code>Square</code> class later, nothing in that method changes: it simply works. That is the benefit the slides give: you deal with generalities and let the run-time handle the specifics, so the program is easy to extend.' }
    ] }
  ],
  static: [
    { t: 'static means the class owns it', cards: [
      { n: 'static', x: '<code>static</code> makes a member belong to the <b>class</b> instead of to each object. There is exactly one copy, created when the class is loaded, shared by everything. You can reach it with the class name and no object at all: <code>Student.courseName</code>.' },
      { n: 'Static variable', x: 'One copy for the whole class. A counter is the classic use: <code>static int count = 0;</code> with <code>count++</code> in the constructor counts how many objects have been made, because every object shares it. In contrast an ordinary instance variable like <code>int mine</code> is separate in each object.' }
    ] },
    { t: 'Static methods and blocks', cards: [
      { n: 'Static method', x: 'Can be called without creating an object. Because no object is involved, it can <b>only use other static members</b>: reading an instance field like <code>id</code> inside a static method is a compile error, and <code>this</code> and <code>super</code> cannot be used. That is the answer to "why is main static?": the JVM must start the program before any object exists.' },
      { n: 'Static block', x: 'A block marked <code>static { ... }</code> runs <b>once</b>, when the class is first loaded, and <b>before main</b> if it belongs to the main class. It is the place to set up static variables that need more than one line. It can throw exceptions.' }
    ] },
    { t: 'Common mix-ups', cards: [
      { n: 'Calling it through an object', x: 'Java allows <code>obj1.total</code> or <code>c1.Counter()</code> for a static member, but it still means the single class-level variable or method. That is why in the exam, after <code>t2.count += 10</code>, <b>all</b> variables show the same count. Never think of it as t2\'s own count.' },
      { n: 'static versus instance code', x: 'Static code runs once per class. Instance blocks and constructors run once per <b>object</b>. A static method cannot see instance fields, but an instance method can use static fields freely.' }
    ] }
  ],
  final: [
    { t: 'final on a variable', cards: [
      { n: 'final variable', x: '<code>final int MAX = 100;</code> is a <b>constant</b>: the value can be set once and never reassigned. Trying <code>MAX = 200;</code> is a compile error. Constants are written in capitals by convention.' },
      { n: 'Blank final', x: 'A final variable that you do not give a value at its declaration is a <b>blank final</b>. It must be given its value <b>exactly once</b>, and for an instance field the place is the <b>constructor</b>: <code>final String STUDENT_ID;</code> then <code>this.STUDENT_ID = id;</code>. Every object may have a different value, but each can set it only once. Forgetting to set it anywhere is a compile error.' },
      { n: 'Static blank final', x: 'A <code>static final</code> variable with no value is set once in a <b>static block</b>, not in a constructor, because it belongs to the class and is set when the class loads. <code>static final int MAX; static { MAX = 500; }</code>.' }
    ] },
    { t: 'final on a method and on a class', cards: [
      { n: 'final method', x: 'A <code>final</code> method <b>cannot be overridden</b>. A child that tries to write its own <code>show()</code> gets a compile error. It can still be called and inherited. Use it when the parent\'s version must never be replaced.' },
      { n: 'final class', x: 'A <code>final</code> class <b>cannot be extended</b>: <code>class Car extends Vehicle</code> is an error if Vehicle is final. Its methods are never overridden, so the compiler knows them in advance.' },
      { n: 'final on an object variable', x: '<code>final</code> on a reference only stops the <b>variable</b> from pointing somewhere else. The object it points to can still change. <code>final Student s = new Student(); s.name = "x";</code> is fine, but <code>s = new Student();</code> is not.' }
    ] }
  ]
});
