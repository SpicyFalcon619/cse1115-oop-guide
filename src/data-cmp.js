/* Side-by-side comparisons. page id -> slides. head = column titles (first cell is the row label), rows = [label, ...cells], pick = one line to tell them apart.
   Rule: no straight single quotes inside the strings; use typographic ones. */
var CMP = {
  arrays: [
    { t: 'An array of numbers against an array of objects', head: ['', 'int[] marks = new int[3]', 'Student[] list = new Student[3]'], rows: [
      ['What each box holds', 'A number', 'An arrow to a Student object, or null'],
      ['Value right after new', '0, 0, 0', 'null, null, null'],
      ['Ready to use?', 'Yes, you can add to marks[0] straight away', 'No: every box still needs list[i] = new Student(...)'],
      ['The usual mistake', 'Index out of range', 'NullPointerException from using an empty box']
    ], pick: 'If the boxes hold primitives, they are ready. If they hold objects, the array is just empty slots until you fill them.' },
    { t: 'Ways to write an array, legal and illegal', head: ['Code', 'Compiles?', 'Why'], rows: [
      ['int[] a = new int[5];', 'Yes', 'Five zeros'],
      ['int[] a = {1, 2, 3};', 'Yes', 'Brace list in the declaration'],
      ['a = new int[]{4, 5};', 'Yes', 'Brace list with new, after the declaration'],
      ['a = {4, 5};', 'No', 'The bare brace list is allowed only in the declaration'],
      ['int[] a = new int[3]{1, 2, 3};', 'No', 'A size and values together: the compiler counts the values itself']
    ], pick: 'A bare list of values in braces needs either the declaration line, or new int[] in front of it.' }
  ],
  'arrays-2d': [
    { t: 'Rectangular against jagged', head: ['', 'Rectangular', 'Jagged (irregular)'], rows: [
      ['How you create it', 'new int[4][5]', 'new int[4][] and then each row separately'],
      ['Row lengths', 'All the same', 'Each row can differ'],
      ['Right after new', 'Every row exists, full of zeros', 'Every row is null until you create it'],
      ['Loop limit for a row', 'a[i].length (or a fixed 5)', 'Must be a[i].length'],
      ['The mistake to watch', 'Mixing up rows and columns', 'a[0][0] before a[0] exists: NullPointerException']
    ], pick: 'Only the first size is compulsory. Give the second too and every row is built the same size. Leave it out and you build each row yourself.' }
  ],
  loops: [
    { t: 'Four ways to leave or skip', head: ['', 'break', 'continue', 'break Label', 'return'], rows: [
      ['What it ends', 'The innermost loop or switch', 'Only this round', 'The labelled loop or block', 'The whole method'],
      ['Then continues at', 'The line after that loop', 'The next round of the same loop', 'The line after the labelled statement', 'The caller'],
      ['In nested loops', 'Outer loop carries on', 'Outer loop unaffected', 'Leaves all the nested loops at once', 'Leaves everything']
    ], pick: 'break leaves, continue skips, a labelled break leaves several loops at once.' }
  ],
  'class-object': [
    { t: 'Class against object', head: ['', 'Class', 'Object'], rows: [
      ['What it is', 'A blueprint', 'One real thing built from it'],
      ['How many', 'One definition', 'As many as you create with new'],
      ['Holds values?', 'No (except static ones)', 'Yes: its own copy of every field'],
      ['Example', 'Student', 'new Student("Rashid", 3.5)']
    ], pick: 'The class is the cookie cutter, the objects are the cookies.' },
    { t: 'A primitive variable against a reference variable', head: ['', 'int a = 5;', 'Student s = new Student();'], rows: [
      ['What the variable holds', 'The value 5 itself', 'An arrow to an object'],
      ['b = a (or t = s)', 'Copies the number: two independent values', 'Copies the arrow: two names for one object'],
      ['Default when it is a field', '0', 'null'],
      ['Can it be null?', 'No', 'Yes, and using a member through null throws NullPointerException']
    ], pick: 'Assignment between objects shares the object. Only new makes a second one.' }
  ],
  constructors: [
    { t: 'A constructor against a method', head: ['', 'Constructor', 'Method'], rows: [
      ['Name', 'Exactly the class name', 'Any name'],
      ['Return type', 'None, not even void', 'Required (void if nothing)'],
      ['How it runs', 'Automatically at new', 'Only when you call it'],
      ['Inherited by a subclass?', 'No', 'Yes, if not private'],
      ['Purpose', 'Set the new object up', 'Do work on an existing object']
    ], pick: 'No return type and the same name as the class: it is a constructor. Put a return type in front and it becomes an ordinary method that happens to share the class name.' },
    { t: 'name = name against this.name = name', head: ['', 'name = name;', 'this.name = name;'], rows: [
      ['Left side means', 'The parameter', 'The field of this object'],
      ['Right side means', 'The parameter', 'The parameter'],
      ['What it does', 'Assigns the parameter to itself: nothing changes', 'Copies the parameter into the field'],
      ['Result', 'The field stays null or 0', 'The field is set']
    ], pick: 'When a parameter and a field share a name, you need this. to reach the field.' }
  ],
  'init-order': [
    { t: 'Static block, instance block and constructor', head: ['', 'Static block', 'Instance block', 'Constructor'], rows: [
      ['Written as', 'static { ... }', '{ ... } in the class', 'ClassName(...) { ... }'],
      ['Runs', 'Once, when the class is first used', 'Every new object, before the constructor body', 'Every new object, after the initialisers'],
      ['Can use', 'Static members only', 'Everything', 'Everything, and its parameters'],
      ['Runs before main?', 'Yes, for the main class', 'No, only when an object is made', 'No, only when an object is made']
    ], pick: 'Static is once per class. The other two are once per object, and the constructor body comes last.' }
  ],
  'pass-value': [
    { t: 'What the method receives', head: ['', 'A primitive (int)', 'An object (Counter)'], rows: [
      ['The value copied', 'The number', 'The arrow'],
      ['Method changes the parameter', 'Caller unaffected', 'Caller unaffected if it points the parameter at a new object'],
      ['Method changes a field through it', 'Not possible', 'The caller sees the change, because it is the same object'],
      ['Real effect', 'Behaves like a copy', 'Behaves like shared access']
    ], pick: 'Both are passed by value. With an object the value is an arrow, so the object itself is shared.' },
    { t: 'Java against C++ for swap(a, b)', head: ['', 'C++ swap(int&amp; a, int&amp; b)', 'Java swap(int a, int b)'], rows: [
      ['What is passed', 'The variable itself, by reference', 'A copy of the value'],
      ['Caller after the call', 'a and b swapped', 'a and b unchanged'],
      ['Java has this?', 'Not applicable: Java has no pass by reference', 'Yes, this is the only way']
    ], pick: 'If an exam says "Java is pass by reference", it is wrong: say pass by value, where the value of an object variable is a reference.' }
  ],
  varargs: [
    { t: 'An array parameter against varargs', head: ['', 'void f(int[] v)', 'void f(int... v)'], rows: [
      ['Inside the method', 'v is an int[]', 'v is an int[]'],
      ['The caller must', 'Build an array first: f(new int[]{1, 2})', 'Just list values: f(1, 2) or f()'],
      ['With no values', 'Pass an empty array', 'Call with nothing'],
      ['Position', 'Anywhere', 'Last parameter only, and only one']
    ], pick: 'Same thing inside; varargs is shorter for the caller.' }
  ],
  access: [
    { t: 'The access chart', lead: 'The chart from the lecture deck. Yes means the code in that row can use the member.', head: ['Who is asking', 'private', 'no modifier', 'protected', 'public'], rows: [
      ['Same class', 'Yes', 'Yes', 'Yes', 'Yes'],
      ['Same package, subclass', 'No', 'Yes', 'Yes', 'Yes'],
      ['Same package, not a subclass', 'No', 'Yes', 'Yes', 'Yes'],
      ['Different package, subclass', 'No', 'No', 'Yes', 'Yes'],
      ['Different package, not a subclass', 'No', 'No', 'No', 'Yes']
    ], pick: 'Read it from the right: public is everyone. Protected adds children elsewhere to the package. No modifier is the package only. Private is the class only.' }
  ],
  'scope-gc': [
    { t: 'A local variable against a field', head: ['', 'Local variable', 'Field (instance variable)'], rows: [
      ['Declared', 'Inside a method or block', 'Inside the class, outside methods'],
      ['Lives', 'While its block runs', 'As long as its object exists'],
      ['Default value', 'None: you must assign it before use', '0, false or null'],
      ['Visible', 'Only in its block, after the declaration', 'In the whole class (and further, by access level)']
    ], pick: 'A local belongs to a block. A field belongs to an object.' }
  ],
  inheritance: [
    { t: 'The kinds of inheritance', head: ['Kind', 'Shape', 'Example', 'In Java?'], rows: [
      ['Single', 'One parent, one child', 'Dog extends Animal', 'Yes'],
      ['Multilevel', 'A chain', 'Device, Electronics, SmartPhone', 'Yes'],
      ['Hierarchical', 'One parent, many children', 'Shape with Circle and Square', 'Yes'],
      ['Multiple', 'One child, two parents', 'class C extends A, B', 'No, for classes'],
      ['Hybrid', 'A mix that includes multiple', 'Diamond shapes', 'No, for classes']
    ], pick: 'A class has at most one extends. Anything with two parents is not allowed.' }
  ],
  super: [
    { t: 'this against super', head: ['', 'this', 'super'], rows: [
      ['Refers to', 'The current object', 'The parent part of the current object'],
      ['Variable', 'this.x: this class\'s x', 'super.x: the parent\'s x'],
      ['Method', 'this.show(): this class\'s version', 'super.show(): the parent\'s version'],
      ['Constructor call', 'this(...): another constructor here', 'super(...): the parent\'s constructor'],
      ['Position of the call', 'First statement', 'First statement']
    ], pick: 'this looks at the current class, super looks one level up.' },
    { t: 'Constructor order in a family', head: ['', 'Written code', 'What really runs'], rows: [
      ['Child() with no super call', 'Child() { print("child"); }', 'super() first (hidden), then the print'],
      ['Parent has only Parent(String)', 'Child() { }', 'Compile error: implicit super() does not exist'],
      ['Fixed', 'Child() { super("x"); }', 'Parent("x") first, then Child\'s body'],
      ['new C() in A, B, C', 'C extends B extends A', 'A body, then B body, then C body']
    ], pick: 'Parents are always completed before their children start.' }
  ],
  'object-class': [
    { t: '== against equals()', head: ['', '==', 'equals() not overridden', 'equals() overridden'], rows: [
      ['Compares', 'The two arrows', 'The two arrows (it uses ==)', 'Whatever you write, usually the fields'],
      ['Two separate Point(1, 2)', 'false', 'false', 'true'],
      ['Same object twice', 'true', 'true', 'true'],
      ['For primitives', 'Compares values', 'Not available', 'Not available']
    ], pick: 'Without your own equals, "equal" means "the same object".' },
    { t: 'toString() before and after overriding', head: ['', 'Not overridden', 'Overridden'], rows: [
      ['println(obj) shows', 'Seat@1b6d3586 (class name and hash code)', 'Whatever you return, such as R1-S2(VIP)'],
      ['Who calls it', 'println and string joining, automatically', 'The same'],
      ['Header', 'Inherited from Object', 'public String toString()']
    ], pick: 'If printing an object gives ClassName@number, toString was never overridden.' }
  ],
  encapsulation: [
    { t: 'A public field against a private field with getter and setter', head: ['', 'public int age;', 'private int age; getAge(), setAge()'], rows: [
      ['Anyone can read it', 'Yes', 'Through getAge()'],
      ['Anyone can set it', 'Yes, any value', 'Through setAge(), which can refuse bad values'],
      ['Can you make it read-only?', 'No', 'Yes: leave out the setter'],
      ['Can you change the inside later?', 'Hard, every user depends on it', 'Easy, only the methods change']
    ], pick: 'Private fields and public methods give the class control over its own data.' }
  ],
  overloading: [
    { t: 'Overloading against overriding', lead: 'The most-asked comparison in the topic.', head: ['', 'Overloading', 'Overriding'], rows: [
      ['Where', 'In the same class (or inherited)', 'Parent and child class'],
      ['Name', 'Same', 'Same'],
      ['Parameters', 'Must be different', 'Must be the same'],
      ['Return type', 'May differ, not used to tell them apart', 'Must be the same'],
      ['Decided', 'At compile time, from the arguments (static binding)', 'At run time, from the object (dynamic binding)'],
      ['Purpose', 'Several ways to call "the same action"', 'Replace the parent\'s behaviour']
    ], pick: 'Different parameters, same class: overloading. Same signature, child replaces parent: overriding.' }
  ],
  overriding: [
    { t: 'What can and cannot be overridden', head: ['Member', 'Overridden by a child?', 'What happens instead'], rows: [
      ['Normal method', 'Yes', 'The child\'s version runs for child objects'],
      ['static method', 'No', 'The child\'s same-named static method hides it; chosen by the variable type'],
      ['final method', 'No', 'Compile error'],
      ['private method', 'No', 'The child has an unrelated method of its own'],
      ['Field', 'No', 'The child\'s same-named field hides it; chosen by the variable type'],
      ['Constructor', 'No (not inherited)', 'The child writes its own']
    ], pick: 'Only ordinary instance methods are overridden. Everything else is hidden, and hiding follows the variable type.' }
  ],
  polymorphism: [
    { t: 'Variable type against object type', head: ['', 'Variable type (left of the =)', 'Object type (after new)'], rows: [
      ['Example', 'Animal a', 'new Bird()'],
      ['Decides', 'Which methods and fields you may name', 'Which version of an overridden method runs'],
      ['Checked', 'At compile time', 'At run time'],
      ['Error if wrong', 'Compile error: method undefined for the type', 'ClassCastException (bad downcast)']
    ], pick: 'The variable says what you may ask. The object decides how it answers.' },
    { t: 'Upcasting against downcasting', head: ['', 'Upcast', 'Downcast'], rows: [
      ['Direction', 'Child to parent', 'Parent to child'],
      ['Written', 'Animal a = new Bird();', '(Bird) a'],
      ['Needs a cast?', 'No, automatic', 'Yes, explicit'],
      ['Can fail?', 'Never', 'ClassCastException if the object is not that type'],
      ['Protect it with', 'Nothing needed', 'if (a instanceof Bird)']
    ], pick: 'Going up is always safe. Going down needs a promise from you, and the run time checks it.' },
    { t: 'Static against dynamic binding', head: ['', 'Static (early) binding', 'Dynamic (late) binding'], rows: [
      ['Decided', 'By the compiler', 'While the program runs'],
      ['Applies to', 'Overloaded, static, private and final methods', 'Overridden methods'],
      ['Decided by', 'Types written in the code', 'The real object'],
      ['Speed', 'Fixed in advance', 'A small look-up at run time']
    ], pick: 'If the method cannot be overridden, the compiler already knows which one it is.' },
    { t: 'instanceof against getClass()', head: ['', 'x instanceof Bird', 'x.getClass().getName().equals("Bird")'], rows: [
      ['True for a Bird', 'Yes', 'Yes'],
      ['True for a subclass of Bird', 'Yes', 'No: it is the exact class only'],
      ['Typical use', 'Guarding a downcast', 'Needing the exact class']
    ], pick: 'instanceof asks "is it a Bird, or any kind of Bird?". getClass asks "is it exactly a Bird?".' }
  ],
  static: [
    { t: 'static members against instance members', head: ['', 'static', 'instance (no modifier)'], rows: [
      ['Belongs to', 'The class', 'Each object'],
      ['Copies', 'One, shared', 'One per object'],
      ['Reached with', 'ClassName.member (or an object, same variable)', 'An object: obj.member'],
      ['Static method can use it?', 'Yes', 'No: no object, no this'],
      ['Instance method can use it?', 'Yes', 'Yes'],
      ['Created', 'When the class loads', 'Each new']
    ], pick: 'Static is the class\'s, one for everybody. Without static, every object has its own.' }
  ],
  final: [
    { t: 'final on a variable, a method and a class', head: ['', 'final variable', 'final method', 'final class'], rows: [
      ['What it forbids', 'Giving it a new value', 'Overriding it in a subclass', 'Extending the class'],
      ['Error if you try', 'Cannot assign a value to final variable', 'Cannot override the final method', 'Cannot inherit from final class'],
      ['Set where', 'At the declaration, in a constructor (blank final), or a static block (static blank final)', 'n/a', 'n/a'],
      ['Still allowed', 'Using it as many times as you like', 'Calling and inheriting it', 'Creating objects and calling methods']
    ], pick: 'final always means "no more changes", and what it applies to decides what cannot change.' },
    { t: 'final against static', head: ['', 'final', 'static'], rows: [
      ['Means', 'Cannot be changed again', 'Belongs to the class, one shared copy'],
      ['Applies to', 'Variable, method, class', 'Variable, method, block (and nested class)'],
      ['Together', 'static final int MAX = 100; is a shared constant', 'The two are combined for class constants']
    ], pick: 'They answer different questions: static is "whose is it?", final is "can it change?".' }
  ]
};
if (typeof module !== 'undefined') module.exports = { CMP: CMP };
