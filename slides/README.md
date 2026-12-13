# Lecture decks

Ten editable PowerPoint decks (16:9) with speaker notes on every core slide, and a PDF export of each.
Every diagram is made of native shapes and text, so it can be edited in PowerPoint, Keynote or LibreOffice.

| Lecture | Title | PowerPoint | PDF | Slides (core + appendix) | Planned minutes |
|---|---|---|---|---|---|
| 1 | Introduction to DSA and Complexity Analysis | [lecture-01.pptx](lecture-01.pptx) | [lecture-01.pdf](lecture-01.pdf) | 18 + 0 | 58 |
| 2 | Arrays and Strings | [lecture-02.pptx](lecture-02.pptx) | [lecture-02.pdf](lecture-02.pdf) | 18 + 0 | 57 |
| 3 | Hashing and Frequency Counting | [lecture-03.pptx](lecture-03.pptx) | [lecture-03.pdf](lecture-03.pdf) | 18 + 1 | 51 |
| 4 | Searching Algorithms | [lecture-04.pptx](lecture-04.pptx) | [lecture-04.pdf](lecture-04.pdf) | 18 + 3 | 53 |
| 5 | Sorting Algorithms: Fundamentals | [lecture-05.pptx](lecture-05.pptx) | [lecture-05.pdf](lecture-05.pdf) | 17 + 6 | 51 |
| 6 | Merge Sort and Divide and Conquer | [lecture-06.pptx](lecture-06.pptx) | [lecture-06.pdf](lecture-06.pdf) | 18 + 0 | 53 |
| 7 | Recursion and Backtracking | [lecture-07.pptx](lecture-07.pptx) | [lecture-07.pdf](lecture-07.pdf) | 18 + 2 | 54 |
| 8 | Linked Lists | [lecture-08.pptx](lecture-08.pptx) | [lecture-08.pdf](lecture-08.pdf) | 16 + 3 | 49 |
| 9 | Stacks and Queues | [lecture-09.pptx](lecture-09.pptx) | [lecture-09.pdf](lecture-09.pdf) | 17 + 0 | 48 |
| 10 | Trees, Traversals and Problem-Solving | [lecture-10.pptx](lecture-10.pptx) | [lecture-10.pdf](lecture-10.pdf) | 18 + 3 | 51 |

**Structure of each deck:** title, goals, motivation and intuition, concept slides with diagrams, step-by-step
dry runs, pseudocode, one implementation slide each in C, C++ and Python, complexity, common mistakes, a worked
problem, practice, and key takeaways. Appendix slides (in their own PowerPoint section) hold extra code in the
other languages and are not part of the hour.

**Planned minutes** is the sum of the per-slide times in the speaker notes. The rest of the hour is buffer for
questions. Slide-by-slide timing, what to explain, questions to ask, misconceptions and practice solutions are
in [../documentation/teaching-guide.md](../documentation/teaching-guide.md).

**Colours** mean the same thing on every slide and on the website: amber = current element, blue = compared or
target, green = finished or found, red = removed or dead end, grey = untouched.

**Fonts:** Cambria (headings), Calibri (text), Consolas (code). The PDFs were exported with LibreOffice,
which substitutes metric-compatible fonts (Caladea, Carlito) and DejaVu Sans Mono for Consolas. Line breaks can
therefore differ very slightly from PowerPoint on Windows or macOS.

Do not edit the decks by hand if you plan to regenerate them: the source is `tools/slides/` (see the main
README).
