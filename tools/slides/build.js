// Builds slides/lecture-NN.pptx for all ten lectures, plus
// tools/slides/out/slide-plan.json, which build_guide.py turns into the
// instructor guide. Usage (from dsa-course/):
//   npm --prefix tools/slides install      (once; installs pptxgenjs)
//   node tools/slides/build.js             (all decks)
//   node tools/slides/build.js 3 7         (only lectures 3 and 7)
"use strict";
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const L = require("./lib");

const ROOT = path.resolve(__dirname, "..", "..");
const CORES = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "code-cores.json"), "utf8"));
const COURSE = { title: "DSA: From Zero to Understanding", instructor: "Janil Jain", institution: "IIT Gandhinagar" };

function core(topic, lang, name) {
  const t = CORES[topic];
  if (!t || !t[lang]) throw new Error(`no code for ${topic}/${lang}`);
  const c = t[lang][name || "main"];
  if (c == null) throw new Error(`no core ${topic}/${lang}/${name}`);
  return c;
}

function makeDeck(num, title) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = COURSE.instructor;
  pres.company = COURSE.institution;
  pres.title = `Lecture ${num}: ${title}`;
  pres.subject = COURSE.title;
  pres.theme = { headFontFace: L.F.head, bodyFontFace: L.F.body };
  L.defineLayouts(pres, `Lecture ${num}  ·  ${title}`);
  const plan = [];
  let section = null;

  const EXTRA = (require("./notes-extra")[num] || {});
  function record(s, t, notes, kind) {
    if (EXTRA[t] && notes && !notes.say) notes = Object.assign({}, EXTRA[t], notes);
    if (notes) s.addNotes(L.notesText(notes));
    plan.push({ n: plan.length + 1, title: t, kind: kind || "core", section, notes: notes || null });
  }
  const D = {
    pres, L, core, num,
    section(name) { section = name; pres.addSection({ title: name }); },
    title(o, notes) {
      notes = Object.assign({ say: "Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab." }, notes);
      const s = pres.addSlide({ masterName: "DSA_TITLE", sectionTitle: section });
      s.addText(`LECTURE ${num} OF 10`, { placeholder: "eyebrow" });
      s.addText(o.title, { placeholder: "title" });
      s.addText(o.sub, { placeholder: "sub" });
      record(s, o.title, notes, "title");
      return s;
    },
    divider(t, sub, notes, kind) {
      const s = pres.addSlide({ masterName: "DSA_SECTION", sectionTitle: section });
      s.addText(t, { placeholder: "title" });
      if (sub) s.addText(sub, { placeholder: "sub" });
      record(s, t, notes, kind || "core");
      return s;
    },
    slide(t, draw, notes, kind) {
      const s = pres.addSlide({ masterName: "DSA_CONTENT", sectionTitle: section });
      s.addText(t, { placeholder: "title" });
      draw(s, pres, L);
      record(s, t, notes, kind);
      return s;
    },
    code(t, lang, src, side, notes, kind) {
      if (notes && !notes.say && kind !== "appendix") notes = Object.assign({ say: "Map each line back to the pseudocode rather than reading the syntax aloud. " + (side || []).join(" ") }, notes);
      return D.slide(t, (s, p) => {
        const langName = { c: "C", cpp: "C++", python: "Python" }[lang];
        src = src.replace(/\n{3,}/g, "\n\n");
        const lines = src.split("\n"), maxLen = Math.max(...lines.map((l) => l.length));
        // Consolas is about 0.55 em wide; 0.6 leaves room for substitutes.
        const fit = (w, h) => Math.min(16, Math.floor((w * 72) / (0.6 * maxLen)), Math.floor((h * 72) / (1.18 * lines.length)));
        const sideLayout = side && fit(7.9, 4.85) >= 13;
        const codeW = sideLayout ? 8.3 : L.W - 2 * L.M;
        const codeH = side && !sideLayout ? 4.45 : 5.15;
        const size = Math.max(10, fit(codeW - 0.4, codeH - 0.3));
        L.label(s, langName, { x: L.M, y: 1.3, w: 3 });
        L.code(s, p, src, { x: L.M, y: 1.65, w: codeW, h: codeH, size, lang });
        if (sideLayout) {
          L.label(s, "Notes", { x: L.M + codeW + 0.35, y: 1.3, w: 3 });
          L.bullets(s, side, { x: L.M + codeW + 0.35, y: 1.7, w: L.W - L.M - (L.M + codeW + 0.35), h: 5.0, fontSize: 15, gap: 10 });
        } else if (side) {
          L.text(s, side.join("   \u00b7   "), { x: L.M, y: 6.2, w: L.W - 2 * L.M, h: 0.6, fontSize: 14, color: L.C.ink2 });
        }
      }, notes, kind);
    },
    async write() {
      const file = path.join(ROOT, "slides", `lecture-${String(num).padStart(2, "0")}.pptx`);
      await pres.writeFile({ fileName: file });
      return { file, plan };
    }
  };
  return D;
}

async function main() {
  const only = process.argv.slice(2).map(Number);
  const decks = require("./decks");
  fs.mkdirSync(path.join(ROOT, "slides"), { recursive: true });
  const outDir = path.join(__dirname, "out");
  fs.mkdirSync(outDir, { recursive: true });
  const planFile = path.join(outDir, "slide-plan.json");
  const allPlans = fs.existsSync(planFile) ? JSON.parse(fs.readFileSync(planFile, "utf8")) : {};
  let applyTheme = null;
  try { applyTheme = require(process.env.PPTX_APPLY_THEME || "./apply_theme.js").applyTheme; } catch (e) { applyTheme = null; }
  for (const d of decks) {
    if (only.length && !only.includes(d.num)) continue;
    const D = makeDeck(d.num, d.title);
    d.build(D);
    const { file, plan } = await D.write();
    if (applyTheme) await applyTheme(file, L.THEME);
    const core = plan.filter((p) => p.kind !== "appendix");
    const minutes = core.reduce((a, p) => a + (p.notes ? p.notes.min : 0), 0);
    allPlans[d.num] = { num: d.num, title: d.title, slides: plan, minutes, practice: d.practice || [] };
    console.log(`lecture ${d.num}: ${plan.length} slides (${core.length} core), ${minutes} min  ->  ${path.relative(ROOT, file)}`);
    if (minutes > 60) console.warn(`  WARNING: lecture ${d.num} plans ${minutes} minutes`);
  }
  fs.writeFileSync(planFile, JSON.stringify(allPlans, null, 1));
}

main().catch((e) => { console.error(e); process.exit(1); });
