# DSA: From Zero to Understanding

Course website, lecture decks and teaching material for a ten-lecture Student Run Course at IIT Gandhinagar.
Instructor: Janil Jain.

## Open the website

Double-click `index.html`, or open it from your browser's *File → Open*. No server, build step or internet
connection is needed: the page uses only local HTML, CSS, JavaScript and SVG, with system fonts.

To serve it over HTTP instead (useful on a phone on the same network):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

### Host it

The site is static, so any static host works: GitHub Pages, Netlify, or a web server pointed at this folder.
Upload `index.html`, `css/` and `js/`. Add `slides/` and `documentation/` if you want those downloadable too.

### Set the survey link

The survey section shows a "not configured" notice until a Google Form link is set. In `js/data.js`:

```js
survey: {
  url: "https://forms.gle/your-form-id"
}
```

Only `docs.google.com/forms/...` and `forms.gle/...` links are accepted. Keep the form anonymous: in Google
Forms → Settings → Responses, turn off *Collect email addresses* and *Limit to 1 response* (which requires
sign-in), and do not ask for names or roll numbers. The website itself collects nothing; the button only
opens the form in a new tab. That link is the site's only external dependency.

## What is here

```text
dsa-course/
├── index.html                 the website (single page)
├── css/style.css              design system: tokens, layout, diagram colours
├── js/
│   ├── data.js                course text: lectures, outcomes, FAQ, survey link  ← edit this
│   ├── code-data.js           C, C++ and Python programs (generated)
│   ├── visualizers.js         the 18 Visual Lab visualisations
│   └── main.js                page rendering, Visual Lab controls, code explorer
├── slides/
│   ├── lecture-01.pptx … lecture-10.pptx   editable decks with speaker notes
│   ├── lecture-01.pdf  … lecture-10.pdf    PDF exports
│   └── README.md              list of decks
├── documentation/
│   ├── course-outline.md      the final syllabus and materials
│   ├── teaching-guide.md      slide-by-slide timing, notes and practice solutions (generated)
│   └── code-reference.md      every program in three languages, with output (generated)
├── code/
│   ├── c/  cpp/  python/      the 18 reference programs per language
│   └── topics.json            pseudocode, key points and language notes per topic
└── tools/                     scripts that build and check everything
```

## The Visual Lab

Eighteen visualisations, one or more per lecture, all with the same controls and colour language:
amber is the current element, blue the element it is compared with (or the target), green finished or
found, red removed or a dead end, grey untouched.

Each one has a short explanation, an SVG diagram, Reset / Previous / Play / Next controls with a speed
setting, a caption for every step, a complexity table and an example. Most accept your own input. The
*Pseudocode and code* tab shows the same algorithm as pseudocode and in C, C++ or Python; the language choice
is remembered. Keyboard: ← and → step, space plays or pauses. Animations are switched off when the system
asks for reduced motion.

Link straight to one visualisation with `index.html#viz-<id>`, for example `index.html#viz-merge`.
The ids are `complexity`, `arrays`, `strings`, `hashing`, `linear`, `binary`, `bubble`, `selection`,
`insertion`, `merge`, `recursion`, `backtracking`, `linkedlist`, `stack`, `queue`, `trees`, `bst`, `problem`.

## Editing

| To change | Edit | Then run |
|---|---|---|
| Page text, lectures, FAQ, survey link | `js/data.js` | nothing |
| A visualisation | `js/visualizers.js` | `node tools/test/site-test.js` |
| A program, or its pseudocode and notes | `code/<lang>/<topic>.*`, `code/topics.json` | `python3 tools/build_code.py` |
| Slides or speaker notes | `tools/slides/decks-a.js`, `decks-b.js`, `notes-extra.js` | build the slides (below) |

`build_code.py` compiles every C and C++ program with warnings as errors, runs all three versions, checks
that their outputs match, and regenerates `js/code-data.js`, `documentation/code-reference.md` and
`tools/code-cores.json` (the excerpts shown on slides). Marker comments such as `// [core:merge]` select
those excerpts and are removed from what students see.

### Build the slides

Needs Node.js 18 or later, and LibreOffice for the PDF export.

```bash
npm --prefix tools/slides install
```

```bash
NODE_PATH=tools/slides/node_modules node tools/slides/build.js
```

```bash
python3 tools/build_guide.py
```

```bash
cd slides && soffice --headless --convert-to pdf lecture-*.pptx
```

`build.js` warns if a lecture plans more than 60 minutes. It also writes
`tools/slides/out/slide-plan.json`, which `build_guide.py` turns into `documentation/teaching-guide.md`, so the
guide always matches the speaker notes. Dry-run tables on the slides are computed by `tools/slides/sim.js`,
not typed by hand.

The deck colours are set directly on every shape, so the decks look the same everywhere. If the variable
`PPTX_APPLY_THEME` points to an `apply_theme.js` script that writes theme colours into a deck, the build also
uses it; otherwise PowerPoint's theme palette keeps Office's defaults, which only affects colours you add later.

Fonts: Cambria for headings, Calibri for text and Consolas for code. All three ship with Microsoft Office.

## Checks

```bash
node tools/test/site-test.js
```

This opens `index.html` from disk in headless Chromium with every network request blocked. For each of the
18 visualisations it steps through every frame (checking each step has a caption and every shape stays inside
the diagram), uses Previous, Reset, Play and Pause, and opens the code in all three languages. It then runs the
interactive operations (custom inputs, invalid inputs, push/pop, insert/delete, traversals), checks the
navigation, curriculum links, FAQ and survey placeholder, and repeats the main checks at phone width (390 px),
including that the page does not scroll sideways. It fails on any JavaScript error or warning. It needs
Playwright with Chromium (`npm i -g playwright` and `npx playwright install chromium`, if not already
installed); pass a folder name to also save screenshots.

```bash
python3 tools/build_code.py
```

Compiles and runs all 54 programs and compares their output.
