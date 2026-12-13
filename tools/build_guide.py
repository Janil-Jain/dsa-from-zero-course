#!/usr/bin/env python3
"""Write documentation/teaching-guide.md from tools/slides/out/slide-plan.json.

The slide plan is produced by tools/slides/build.js from the same data that
writes each slide's speaker notes, so the guide and the decks always agree.
Usage (from dsa-course/): python3 tools/build_guide.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
plan = json.loads((ROOT / "tools" / "slides" / "out" / "slide-plan.json").read_text())

out = [
    "# Instructor guide",
    "",
    "*DSA: From Zero to Understanding* · Student Run Course, IIT Gandhinagar · Instructor: Janil Jain",
    "",
    "This guide is generated from the lecture decks (`tools/build_guide.py`). The same text appears in each",
    "slide's speaker notes in `slides/lecture-NN.pptx`. Edit the decks' source in `tools/slides/decks-a.js` and",
    "`tools/slides/decks-b.js`, rebuild, and regenerate this file; do not edit it by hand.",
    "",
    "## How to use it",
    "",
    "- Each lecture has a slide-by-slide table with a suggested time. The planned total is at most 60 minutes;",
    "  whatever is left is buffer for questions and for slides that take longer than expected.",
    "- **Explain** says what to get across, **Ask** gives a question for the class, **Watch for** names a common",
    "  misconception, and **Answer** gives the solution when a slide poses a problem.",
    "- Slides marked *appendix* are optional (extra code in other languages). They are not part of the 60 minutes.",
    "- The three implementation slides per lecture are timed short on purpose: spend most of that time on the",
    "  language the class uses most; the others are there for reference.",
    "- Practice solutions are at the end of each lecture's section. Students see only the questions.",
    "- The website's Visual Lab animates every algorithm in the course. It is useful for live demos and for",
    "  students revising afterwards.",
    "",
    "## Timing overview",
    "",
    "| Lecture | Title | Core slides | Planned minutes | Buffer |",
    "|---|---|---|---|---|",
]
for k in sorted(plan, key=int):
    L = plan[k]
    core = [s for s in L["slides"] if s["kind"] != "appendix"]
    out.append(f"| {L['num']} | {L['title']} | {len(core)} | {L['minutes']} | {60 - L['minutes']} |")
out.append("")

for k in sorted(plan, key=int):
    L = plan[k]
    out += [f"## Lecture {L['num']}: {L['title']}", "", f"Planned time: {L['minutes']} minutes of 60. File: `slides/lecture-{int(L['num']):02d}.pptx`.", "",
            "| # | Slide | Min | Notes |", "|---|---|---|---|"]
    elapsed = 0
    for s in L["slides"]:
        n = s.get("notes") or {}
        if s["kind"] == "appendix":
            out.append(f"| {s['n']} | {s['title']} *(appendix)* | – | Optional. |")
            continue
        m = n.get("min", 0)
        elapsed += m
        parts = []
        for key, lab in (("say", "Explain"), ("ask", "Ask"), ("watch", "Watch for"), ("answer", "Answer")):
            if n.get(key):
                parts.append(f"**{lab}:** {n[key]}")
        cell = "<br>".join(parts).replace("|", "\\|") or "Present the slide as written."
        out.append(f"| {s['n']} | {s['title'].replace('|', '/')} | {m} (→{elapsed}) | {cell} |")
    out += ["", "### Practice questions and solutions", ""]
    for i, q in enumerate(L.get("practice", [])):
        out += [f"**{chr(97 + i)}. {q['q']}**", "", q["a"], ""]

(ROOT / "documentation" / "teaching-guide.md").write_text("\n".join(out) + "\n")
print("wrote documentation/teaching-guide.md")
