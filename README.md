# CSE 1115 Object Oriented Programming: midterm guide

A step-by-step study guide for the CSE 1115 midterm (UIU), built only from the four new-outline lecture decks (Java basics, class and object, OOP principles).

- **Understand it:** every topic explained simply, with diagrams and side-by-side comparisons.
- **Watch it run:** 74 Java programs replayed line by line (call stack, objects, static fields, output), recorded from the real Java debugger (`tools/Tracer.java`).
- **Real questions:** all 8 past midterms (Spring 2024 to Summer 2026) with answers. Every model answer is a program compiled and run with Java 17 rules, and its output equals the output printed in the paper.
- **Practice:** 25 output drills and 47 "does it compile?" items, each with the real recorded result.

## Build and test

```
python build.py              # writes dist/index.html
node tests/site.test.js      # data integrity
node tools/gen-traces.js     # re-run every program in java/ (needs a JDK)
node tools/gen-answers.js    # re-verify the model answers
node tools/gen-compile.js    # re-run the compile-or-not items
```

## Honest notes

No paper had an official solution. Where a printed question contradicts itself (wrong expected output, missing quotes), the answer says so. Compilation is pinned to Java 17 because newer Java relaxes the first-statement rule for `this(...)` and `super(...)`.
