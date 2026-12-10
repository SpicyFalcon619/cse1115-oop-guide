# CSE 1115 Object Oriented Programming: midterm guide

**A step-by-step study guide for the CSE 1115 midterm at United International University, in Java. Every idea is explained simply with the exam wording built in, real Java programs replay line by line, and the real questions from eight past midterms come with answers that were compiled and run.**

### [Open the guide: spicyfalcon619.github.io/cse1115-oop-guide](https://spicyfalcon619.github.io/cse1115-oop-guide/)

[![Live site](https://img.shields.io/badge/live%20site-open%20the%20guide-6A45D6)](https://spicyfalcon619.github.io/cse1115-oop-guide/)
[![Test and deploy](https://github.com/SpicyFalcon619/cse1115-oop-guide/actions/workflows/pages.yml/badge.svg)](https://github.com/SpicyFalcon619/cse1115-oop-guide/actions/workflows/pages.yml)
![Pages](https://img.shields.io/badge/pages-28-B7A0FF)
![Traced programs](https://img.shields.io/badge/traced%20programs-74-5A3EA8)
![Past questions](https://img.shields.io/badge/past%20questions-36-2D766E)
![Verified answers](https://img.shields.io/badge/verified%20answers-26-2A7A4B)
![Comparison tables](https://img.shields.io/badge/comparison%20tables-29-A4640A)

It needs nothing else: no lecture slides, no sign-up, no install. Open the link and start at the first topic.

![The start page](docs/screenshots/start.png)

## Quick links for the exam

| I want to&hellip; | Go to |
| --- | --- |
| Learn a topic from zero | [Arrays](https://spicyfalcon619.github.io/cse1115-oop-guide/#arrays), [Classes and constructors](https://spicyfalcon619.github.io/cse1115-oop-guide/#class-object), [Parameter passing and access](https://spicyfalcon619.github.io/cse1115-oop-guide/#pass-value), [Inheritance](https://spicyfalcon619.github.io/cse1115-oop-guide/#inheritance), [Polymorphism](https://spicyfalcon619.github.io/cse1115-oop-guide/#polymorphism), [static](https://spicyfalcon619.github.io/cse1115-oop-guide/#static), [final](https://spicyfalcon619.github.io/cse1115-oop-guide/#final) |
| Beat the "write the output" question | [Initialisation order](https://spicyfalcon619.github.io/cse1115-oop-guide/#init-order), then the [output drills](https://spicyfalcon619.github.io/cse1115-oop-guide/#drills) |
| Step through any program | [Trace lab](https://spicyfalcon619.github.io/cse1115-oop-guide/#trace) |
| See the real exam questions | [By topic](https://spicyfalcon619.github.io/cse1115-oop-guide/#q-topic), [by trimester](https://spicyfalcon619.github.io/cse1115-oop-guide/#q-trimester), [the last five trimesters](https://spicyfalcon619.github.io/cse1115-oop-guide/#q-last5) |
| Practise the "find the error" questions | [Does it compile?](https://spicyfalcon619.github.io/cse1115-oop-guide/#compile) |
| Judge between two lookalike ideas | [All comparisons](https://spicyfalcon619.github.io/cse1115-oop-guide/#compare) |
| Revise the night before | [Revision sheet](https://spicyfalcon619.github.io/cse1115-oop-guide/#cheat) |

## How each topic is taught

All the slides of a topic are visible by default, so you can scroll through them or jump with the numbered buttons. A switch at the top shows one slide at a time instead, and the choice is remembered. Each topic has up to five parts:

1. **Understand it**: one idea per card, explained simply the way a teacher would say it, plus a drawn diagram wherever a picture helps (17 of them: an array behind its arrow, a jagged array, one class and many objects, a `this(...)` chain, parameter copies, the four access levels, constructors running down a family, the variable against the object, and more).
2. **Watch it run**: real Java programs replayed one line at a time (see below).
3. **Compare**: side-by-side tables (29): constructor against method, overloading against overriding, `==` against `equals`, static against instance, the three uses of `final`, and more.
4. **Exam details**: the fuller tables and exactly what the exam asks.
5. **Finish**: In short, Check yourself, and the real exam questions on that topic.

![A topic: each idea explained simply](docs/screenshots/understand.png)

![A diagram: the variable decides what you may call, the object decides what runs](docs/screenshots/diagram.png)

![Side-by-side comparisons](docs/screenshots/compare.png)

## The tracer

The part that is different from a normal study guide. Pick any of the 74 programs (lecture examples, the code from past papers, the practice sheet and 25 drills) and press **Next line**. For every line you see the call stack with its variables, every object on the heap (the same colour is the same object, and a faded object has no references left), the **static area**, and the output so far. Lines of static code, field initialisers and instance blocks are tinted, and a caption says what is happening: *a class is used for the first time, so its static code runs once*, *a constructor starts and first runs the hidden super()*.

Nothing in it is hand-made. `tools/Tracer.java` runs each program under the Java debugger interface and records every step, and the generator refuses to build if the recorded output differs from a plain run. So the "write the output" answers are what Java really prints.

![Stepping through a constructor program](docs/screenshots/tracer.png)

## What is inside

| Topic | What it covers |
| --- | --- |
| Arrays | 1D arrays, 2D and jagged arrays, arrays of objects and the null trap, `break`, `continue` and labelled `break` |
| Classes | Class, object, references and `null`, constructors, `this`, `this(...)`, copy constructors, the three ways to initialise a field, instance blocks, and the full order things run in |
| Methods | Pass by value (primitives and objects), varargs, packages, the four access modifiers and the chart, plus scope, garbage collection and recursion |
| Principles | Inheritance, `super` and constructor order, `toString` and `equals`, encapsulation, overloading, overriding, subclass polymorphism, casting and `instanceof`, static and dynamic binding, `static` (variable, method, block) and `final` (variable, blank final, method, class) |
| Questions | All eight midterms, Spring 2024 to Summer 2026, with answers, plus a table of what repeats in the last five |
| Practice | 25 output drills, 47 compile-or-not items with the real javac message, the trace lab, a revision sheet |

It follows the four new-outline lecture decks only. Lecture 1, the set-up part of lecture 2, and everything after the midterm (abstract classes, interfaces, exceptions, GUI, files, collections, threads) are left out.

![What repeated in the last five trimesters](docs/screenshots/questions.png)

## Honest notes on the content

- No paper came with an official solution. Every model answer is a program that was compiled and run, and where the paper printed an expected output, the program produces exactly it (`tools/gen-answers.js` fails otherwise).
- Some printed questions contradict themselves, and the answer says so instead of quietly fixing it: Spring 2025 Q2 expects output the given code cannot produce, Fall 2024 Q2's `Vehicle` does not compile, Fall 2025 Q4 names a method two different ways, Fall 2025 Q5(b) calls methods through a parent variable without the cast it needs, and Spring 2024 Q2 refers to highlighted code that is not visible in the text.
- Compilation is pinned to Java 17 rules. Newer Java (22 and later) lets statements come before `this(...)` and `super(...)`, which your course teaches as an error.
- The "does it compile?" results and every trace were produced by running real Java, not typed by hand.
- If your lecturer words something differently from the guide, trust the lecturer.

## Build and test

```
python build.py                 # writes dist/index.html
node tests/site.test.js         # every question points at a real answer, marks add to 30, every figure and trace resolves

# regenerate the recorded data (needs a JDK, 17 or newer)
node tools/gen-traces.js        # runs every program in java/ under the debugger
node tools/gen-answers.js       # compiles and runs every model answer, checks it against the paper
node tools/gen-compile.js       # runs the compile-or-not items through javac
node tools/gen-drills.js        # rewrites the 25 drill programs (seeded, so the same ones every time)
```

Pushing to `main` runs the workflow: tests, build, then deploy to GitHub Pages. The whole site is one self-contained HTML file with no dependencies to install.

## Layout

```
src/shell.html          page frame and navigation
src/pages/*.html        the lessons (each beat becomes a slide)
src/deck.js             turns lessons into slide decks
src/data-ez-*.js        the plain-language explanation cards
src/data-cmp.js         the side-by-side comparison tables
src/figs.js             the diagrams, drawn as SVG that follows the theme
src/data-papers.js      every question of the eight papers, pointing at its answer
src/data-traces.js      generated: every recorded run (do not edit)
src/data-answers.js     generated: the verified model answers (do not edit)
src/data-compile.js     generated: the real javac results (do not edit)
src/widgets-*.js        the tracer, the question browsers, the comparison browser
java/                   every program in the guide: t-* lectures, p* past papers, d-* drills, ans-* answers
tools/Tracer.java       the debugger-based recorder
tools/gen-*.js          the generators
docs/screenshots/       the images used in this README
```

Progress ticks and the theme are stored in your own browser only.

## Related

- [CSE 3421 Software Engineering guide](https://spicyfalcon619.github.io/cse3421-se-guide/): process models, Git, API, security and refactoring, with simulators.
- [CSE 3811 Artificial Intelligence guide](https://spicyfalcon619.github.io/cse3811-ai-guide/): search, CSP and games with visualisers and solved midterms.
- [CSE 3313 Computer Architecture guide](https://spicyfalcon619.github.io/cse3313-ca-guide/): MIPS, performance and arithmetic, with runnable listings.

Made by [Ahmad Maruf Hossain](https://github.com/SpicyFalcon619), CSE, United International University.
