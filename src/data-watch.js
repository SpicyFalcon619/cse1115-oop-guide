/* Which traced programs and which simulators appear in each topic's deck.
   WATCH: page id -> slides of the "Watch it run" part (ids are keys of TRACES).
   LABS:  page id -> slides of the "Try it" part (widget name, data attributes). */
var WATCH = {
  arrays: [{ t: 'Default values and the null trap', lead: 'Step through it and watch the boxes appear. The last line fails, and the player shows why.', ids: ['t-array-defaults'] }],
  'arrays-2d': [{ t: 'A jagged array and a rectangular one, run', lead: 'Watch each row being created as its own object.', ids: ['t-array-jagged', 't-twod-grid'] }],
  loops: [{ t: 'break, labelled break and continue, run', ids: ['t-break-plain', 't-break-labeled', 't-continue'] }],
  'class-object': [{ t: 'References in action', lead: 'Follow the colours: the same colour is the same object. Watch r = k and what happens to the Rashid object.', ids: ['t-refs'] }],
  constructors: [{ t: 'Constructors, this and chaining, run', lead: 'Pick a program from the list. The caption says which constructor is running and why.', ids: ['t-ctor-kinds', 't-this-shadow', 't-ctor-chain'] }],
  'init-order': [
    { t: 'The order for each object', lead: 'Watch the field initialiser, then the block, then the constructor body, twice.', ids: ['t-init-three'] },
    { t: 'Static code runs once', lead: 'The amber lines are static code. Count how many times each runs.', ids: ['t-static-order', 't-static-student'] },
    { t: 'Real exam programs', lead: 'Past-paper code, traced by the real Java debugger. Predict the output first, then press Next line.', ids: ['p261-q3', 'p251-q1a', 'p243-q4', 'p253-q2'] }
  ],
  'pass-value': [{ t: 'Pass by value, run', lead: 'Compare the call stack in the three programs: what does the new frame get?', ids: ['t-swap-prim', 't-pass-obj', 't-pass-reassign'] }],
  varargs: [{ t: 'varargs, run', ids: ['t-varargs'] }],
  'scope-gc': [{ t: 'Garbage collection, run', lead: 'Dashed, faded objects have no references left.', ids: ['t-gc'] }, { t: 'Recursion, run', lead: 'One frame per call on the stack.', ids: ['t-recursion'] }],
  inheritance: [{ t: 'A child using its parent, run', ids: ['t-super-vars'] }],
  super: [{ t: 'Constructors up the family, run', lead: 'Count the frames on the stack while the constructors run.', ids: ['t-super-order', 't-super-explicit', 't-super-abc'] }],
  'object-class': [{ t: '== against equals(), run', ids: ['t-equals'] }],
  encapsulation: [{ t: 'The class guards its data, run', ids: ['t-encaps'] }],
  overloading: [{ t: 'Overloading, run', lead: 'Which method does each call pick?', ids: ['t-overload', 't-overload-pick'] }],
  overriding: [{ t: 'Overriding, run', ids: ['t-override', 't-super-vars'] }],
  polymorphism: [{ t: 'Subclass polymorphism, run', lead: 'Notice that the variable p holds a Child but p.x still reads the parent’s x.', ids: ['t-upcast', 't-cast-error', 't-hetero'] }],
  static: [{ t: 'static, run', lead: 'Watch the Static area box: one count shared by everybody.', ids: ['t-static-counter', 't-static-student', 't-static-method', 't-static-order'] }],
  final: [{ t: 'final, run', ids: ['t-final-blank'] }]
};

var LABS = {};
if (typeof module !== 'undefined') module.exports = { WATCH: WATCH, LABS: LABS };
