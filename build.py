"""Build the site into dist/index.html.

The page is one self-contained HTML file: styles, pages and scripts from src/
are inlined, so it opens straight from disk or from any static host.
Run:  python build.py
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
DIST = os.path.join(ROOT, "dist")

STYLES = ["style.css", "oop.css"]
SCRIPTS = ["data-traces.js", "data-answers.js", "data-compile.js", "data-papers.js", "data-ez-a.js", "data-ez-b.js", "data-cmp.js", "data-watch.js", "figs.js",
           "widgets-core.js", "widgets-trace.js", "widgets-labs.js", "widgets-papers.js", "widgets-compare.js", "ui.js", "deck.js"]

REPO = "https://spicyfalcon619.github.io/cse1115-oop-guide/"
TITLE = "CSE 1115 Object Oriented Programming Guide"

FAVICON = (
    "data:image/svg+xml,"
    "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E"
    "%3Ccircle cx='16' cy='16' r='15' fill='%23B7A0FF'/%3E"
    "%3Cpath d='M11 10l-4 6 4 6M21 10l4 6-4 6M18 8l-4 16' stroke='%23231A3A' stroke-width='2.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E"
    "%3C/svg%3E"
)

HEAD = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{TITLE}</title>
<meta name="description" content="A step-by-step midterm study guide for CSE 1115 Object Oriented Programming in Java: arrays, classes and constructors, parameter passing, access modifiers, inheritance, polymorphism, static and final, explained simply, with a line-by-line program tracer driven by the real Java debugger, the real past-paper questions with answers, and a mock midterm.">
<meta name="theme-color" content="#231A3A">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="Every idea explained simply, a tracer that replays real Java runs step by step, the real questions from eight past midterms with verified answers, and simulators to practise in.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{TITLE}">
<meta property="og:url" content="{REPO}">
<meta property="og:image" content="https://raw.githubusercontent.com/SpicyFalcon619/cse1115-oop-guide/main/docs/screenshots/start.png">
<meta property="og:image:alt" content="The start page of the CSE 1115 Object Oriented Programming midterm guide">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="Every idea explained simply, a tracer that replays real Java runs step by step, and the real questions from eight past midterms with verified answers.">
<meta name="twitter:image" content="https://raw.githubusercontent.com/SpicyFalcon619/cse1115-oop-guide/main/docs/screenshots/start.png">
<link rel="canonical" href="{REPO}">
<link rel="icon" href="{FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap">
<style>
  [hidden] {{ display: none !important; }}
  img {{ max-width: 100%; }}
"""


def read(name):
    with open(os.path.join(SRC, name), encoding="utf-8") as f:
        return f.read()


def pages():
    folder = os.path.join(SRC, "pages")
    return "\n".join(read(os.path.join("pages", n)) for n in sorted(os.listdir(folder)) if n.endswith(".html"))


def build():
    strip = lambda js: re.sub(r"^if \(typeof module !== 'undefined'\) module\.exports = .*$", "", js, flags=re.M)
    scripts = "\n".join(strip(read(n)) for n in SCRIPTS if os.path.exists(os.path.join(SRC, n)))
    html = (
        HEAD
        + "\n".join(read(n) for n in STYLES if os.path.exists(os.path.join(SRC, n)))
        + "</style>\n</head>\n<body>\n"
        + read("shell.html")
        + pages()
        + "\n</main>\n<script>\n"
        + scripts
        + "\n</script>\n</body>\n</html>\n"
    )
    os.makedirs(DIST, exist_ok=True)
    out = os.path.join(DIST, "index.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    ids = re.findall(r'\sid="([^"]+)"', html)
    dupes = sorted({i for i in ids if ids.count(i) > 1})
    if dupes:
        raise SystemExit(f"duplicate element ids: {dupes}")
    print(f"built {out} ({len(html):,} bytes)")


if __name__ == "__main__":
    build()
