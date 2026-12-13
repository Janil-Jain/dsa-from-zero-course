// Drawing helpers shared by all ten decks. Every diagram is made of native,
// editable PowerPoint shapes and text boxes (no images), in the same colour
// language as the website:
//   current = amber, compare/target = blue, done = green, removed = red,
//   neutral = warm grey.
"use strict";

const C = {
  ink: "1C1C1A", ink2: "484843", ink3: "6E6C65", rule: "E2E0D8", rule2: "CBC8BD",
  paper: "F7F6F2", white: "FFFFFF", accent: "B13D1B", accentInk: "8F2F13", accentWash: "F7E4DC",
  fill: { neutral: "F1F0EB", current: "FBE5AD", compare: "D9E6F5", done: "D5EADB", removed: "F6DCD3", empty: "FFFFFF", faded: "F7F6F2", white: "FFFFFF" },
  line: { neutral: "A9A59A", current: "A86F0C", compare: "2C62A0", done: "2B7346", removed: "B13D1B", empty: "CBC8BD", faded: "DDDAD2", white: "A9A59A" },
  text: { faded: "B5B2AA" },
  tone: { current: "A86F0C", compare: "2C62A0", done: "2B7346", removed: "B13D1B", ink: "1C1C1A" }
};
const F = { head: "Cambria", body: "Calibri", mono: "Consolas" };
const W = 13.333, H = 7.5, M = 0.6;

const THEME = {
  name: "DSA From Zero to Understanding",
  headFontFace: F.head, bodyFontFace: F.body,
  colors: {
    dk1: C.ink, lt1: C.white, dk2: C.ink2, lt2: "F2F1EC",
    accent1: C.accent, accent2: "A86F0C", accent3: "2C62A0", accent4: "2B7346", accent5: C.ink3, accent6: C.rule2,
    hlink: C.accentInk, folHlink: C.ink3
  }
};

function defineLayouts(pres, lectureLabel) {
  const foot = { x: M, y: 7.0, w: 9, h: 0.3, fontFace: F.body, fontSize: 10, color: C.ink3, margin: 0 };
  pres.defineSlideMaster({
    title: "DSA_TITLE",
    background: { color: C.ink },
    objects: [
      { placeholder: { options: { name: "eyebrow", type: "body", x: 0.8, y: 1.55, w: 11.5, h: 0.5, fontFace: F.body, fontSize: 16, bold: true, color: "E9A58E", charSpacing: 2, align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.1, w: 11.6, h: 2.0, fontFace: F.head, fontSize: 44, bold: true, color: C.white, valign: "top", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "sub", type: "body", x: 0.8, y: 4.25, w: 11.0, h: 1.1, fontFace: F.body, fontSize: 20, color: "D9D7CF", valign: "top", align: "left", margin: 0 }, text: "" } },
      { text: { text: "DSA: From Zero to Understanding  ·  Student Run Course, IIT Gandhinagar  ·  Instructor: Janil Jain", options: { x: 0.8, y: 6.55, w: 11.6, h: 0.4, fontFace: F.body, fontSize: 12, color: "A9A59A", margin: 0 } } }
    ]
  });
  pres.defineSlideMaster({
    title: "DSA_CONTENT",
    background: { color: C.white },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.38, w: W - 2 * M, h: 0.85, fontFace: F.head, fontSize: 30, bold: true, color: C.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: lectureLabel, options: foot } }
    ],
    slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontFace: F.body, fontSize: 10, color: C.ink3, align: "right" }
  });
  pres.defineSlideMaster({
    title: "DSA_SECTION",
    background: { color: C.ink },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.6, w: 11.6, h: 1.2, fontFace: F.head, fontSize: 40, bold: true, color: C.white, align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "sub", type: "body", x: 0.8, y: 3.9, w: 11.0, h: 1.0, fontFace: F.body, fontSize: 20, color: "D9D7CF", valign: "top", align: "left", margin: 0 }, text: "" } }
    ],
    slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontFace: F.body, fontSize: 10, color: "A9A59A", align: "right" }
  });
}

/* ------------------------------------------------------------------ text */
function text(s, str, o) {
  s.addText(str, Object.assign({ fontFace: F.body, fontSize: 18, color: C.ink, margin: 0, valign: "top", isTextBox: true }, o));
}
function bullets(s, items, o) {
  o = Object.assign({ fontSize: 18, gap: 8 }, o);
  const runs = [];
  items.forEach((it, i) => {
    const last = i === items.length - 1;
    const parts = Array.isArray(it) ? it : [it];
    // an item may be [boldLead, rest]
    if (parts.length === 2) {
      runs.push({ text: parts[0] + " ", options: { bold: true, bullet: o.numbered ? { type: "number" } : { indent: 18 }, paraSpaceAfter: o.gap, color: C.ink } });
      runs.push({ text: parts[1], options: { breakLine: !last, color: o.color || C.ink2 } });
    } else {
      runs.push({ text: String(parts[0]), options: { bullet: o.numbered ? { type: "number" } : { indent: 18 }, breakLine: !last, paraSpaceAfter: o.gap, color: o.color || C.ink2 } });
    }
  });
  s.addText(runs, { x: o.x, y: o.y, w: o.w, h: o.h, fontFace: F.body, fontSize: o.fontSize, valign: "top", margin: 0, isTextBox: true });
}
function label(s, str, o) {
  text(s, str.toUpperCase(), Object.assign({ fontSize: 11, bold: true, color: C.ink3, charSpacing: 1.5, h: 0.3 }, o));
}
function callout(s, str, o) {
  // a tinted box with no edge stripe
  const opts = Object.assign({ fill: C.paper, color: C.ink, fontSize: 16 }, o);
  s.addText(str, { x: opts.x, y: opts.y, w: opts.w, h: opts.h, fontFace: F.body, fontSize: opts.fontSize, color: opts.color, fill: { color: opts.fill }, line: { color: opts.lineColor || opts.fill, width: 0.75 }, margin: [8, 12, 8, 12], valign: "middle", isTextBox: true, shape: "rect" });
}

/* ------------------------------------------------------------------ shapes */
function box(s, pres, x, y, w, h, str, st, o) {
  o = o || {};
  st = st || "neutral";
  s.addText(str == null ? "" : String(str), {
    shape: o.round ? pres.shapes.OVAL : pres.shapes.RECTANGLE, x, y, w, h,
    fill: { color: C.fill[st] }, line: { color: C.line[st], width: st === "neutral" || st === "faded" ? 1 : 1.75, dashType: st === "empty" ? "dash" : "solid" },
    fontFace: o.font || F.mono, fontSize: o.size || 18, bold: o.bold !== false, color: st === "faded" ? C.text.faded : (o.color || C.ink),
    align: "center", valign: "middle", margin: 0
  });
}
function arrow(s, pres, x1, y1, x2, y2, color, o) {
  o = o || {};
  const opts = {
    x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(Math.abs(x2 - x1), 0.001), h: Math.max(Math.abs(y2 - y1), 0.001),
    line: { color: color || C.ink2, width: o.width || 1.5, endArrowType: o.noHead ? undefined : "triangle", dashType: o.dash ? "dash" : "solid" }
  };
  if (x2 < x1) opts.flipH = true;
  if (y2 < y1) opts.flipV = true;
  s.addShape(pres.shapes.LINE, opts);
}
function line(s, pres, x1, y1, x2, y2, color, width, dash) { arrow(s, pres, x1, y1, x2, y2, color, { noHead: true, width, dash }); }

/* A row of array cells. Returns the x-centre of each cell. */
function cells(s, pres, vals, o) {
  o = Object.assign({ w: 0.72, h: 0.62, gap: 0.08, size: 18, idx: true, idxAbove: true, states: [] }, o);
  const xs = [];
  vals.forEach((v, i) => {
    const x = o.x + i * (o.w + o.gap);
    xs.push(x + o.w / 2);
    box(s, pres, x, o.y, o.w, o.h, v, o.states[i] || "neutral", { size: o.size });
    if (o.idx) text(s, String((o.idxStart || 0) + i), { x, y: o.idxAbove ? o.y - 0.3 : o.y + o.h + 0.06, w: o.w, h: 0.25, fontFace: F.mono, fontSize: 11, color: C.ink3, align: "center" });
  });
  (o.ptrs || []).forEach((p) => {
    const cx = xs[p.i], yb = o.y + o.h + (o.idx && !o.idxAbove ? 0.3 : 0.05);
    arrow(s, pres, cx, yb + 0.42, cx, yb + 0.04, C.tone[p.tone || "ink"], { width: 1.75 });
    text(s, p.label, { x: cx - 0.8, y: yb + 0.44, w: 1.6, h: 0.3, fontFace: F.mono, fontSize: 13, bold: true, color: C.tone[p.tone || "ink"], align: "center" });
  });
  return xs;
}
function bars(s, pres, vals, o) {
  o = Object.assign({ states: [], maxH: 2.2, slot: 0.75 }, o);
  const max = Math.max(...vals.map(Math.abs), 1), bw = o.slot - 0.16;
  vals.forEach((v, i) => {
    const h = 0.25 + (Math.abs(v) / max) * o.maxH, x = o.x + i * o.slot, y = o.base - h;
    const st = o.states[i] || "neutral";
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: bw, h, fill: { color: C.fill[st] }, line: { color: C.line[st], width: st === "neutral" ? 1 : 1.75 } });
    text(s, String(v), { x: x - 0.1, y: y - 0.32, w: bw + 0.2, h: 0.3, fontFace: F.mono, fontSize: 14, bold: true, align: "center", color: C.ink });
  });
  line(s, pres, o.x - 0.1, o.base, o.x + vals.length * o.slot, o.base, C.ink3, 1);
}
function node(s, pres, cx, cy, r, str, st, size) { box(s, pres, cx - r, cy - r, 2 * r, 2 * r, str, st, { round: true, size: size || 16 }); }

/* Linked list: values -> boxes [data | next] with arrows. */
function linkedList(s, pres, vals, o) {
  o = Object.assign({ w: 1.25, h: 0.6, gap: 0.55, states: [], headLabel: "head" }, o);
  const pos = [];
  vals.forEach((v, i) => {
    const x = o.x + i * (o.w + o.gap), dw = o.w * 0.58;
    pos.push(x);
    box(s, pres, x, o.y, dw, o.h, v, o.states[i] || "neutral", { size: 16 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + dw, y: o.y, w: o.w - dw, h: o.h, fill: { color: C.white }, line: { color: C.line.neutral, width: 1 } });
    const midX = x + dw + (o.w - dw) / 2;
    if (i < vals.length - 1) {
      s.addShape(pres.shapes.OVAL, { x: midX - 0.05, y: o.y + o.h / 2 - 0.05, w: 0.1, h: 0.1, fill: { color: C.ink2 }, line: { color: C.ink2 } });
      arrow(s, pres, midX, o.y + o.h / 2, x + o.w + o.gap - 0.02, o.y + o.h / 2, (o.hl && o.hl.includes(i)) ? C.tone.current : C.ink2, { width: (o.hl && o.hl.includes(i)) ? 2.5 : 1.5 });
    } else {
      line(s, pres, x + dw + 0.06, o.y + o.h - 0.06, x + o.w - 0.06, o.y + 0.06, C.ink3, 1);
      if (o.nullText !== false) { arrow(s, pres, x + o.w, o.y + o.h / 2, x + o.w + 0.35, o.y + o.h / 2, C.ink2); text(s, "NULL", { x: x + o.w + 0.38, y: o.y + o.h / 2 - 0.14, w: 0.8, h: 0.28, fontFace: F.mono, fontSize: 12, color: C.ink3 }); }
    }
  });
  if (o.headLabel && vals.length) {
    text(s, o.headLabel, { x: o.x - 1.15, y: o.y + o.h / 2 - 0.15, w: 0.75, h: 0.3, fontFace: F.mono, fontSize: 14, bold: true, align: "right" });
    arrow(s, pres, o.x - 0.36, o.y + o.h / 2, o.x - 0.03, o.y + o.h / 2, C.ink2);
  }
  (o.ptrs || []).forEach((p) => {
    const cx = pos[p.i] + o.w * 0.29;
    arrow(s, pres, cx, o.y + o.h + 0.5, cx, o.y + o.h + 0.05, C.tone[p.tone || "ink"], { width: 1.75 });
    text(s, p.label, { x: cx - 0.8, y: o.y + o.h + 0.52, w: 1.6, h: 0.3, fontFace: F.mono, fontSize: 13, bold: true, color: C.tone[p.tone || "ink"], align: "center" });
  });
  return pos;
}

/* Code: monospace text on a light panel. Comments are grey. */
function code(s, pres, src, o) {
  o = Object.assign({ size: 14 }, o);
  const lines = src.replace(/\t/g, "    ").replace(/\n{3,}/g, "\n\n").split("\n");
  const maxLen = Math.max(...lines.map((l) => l.length));
  o.size = Math.min(o.size, Math.floor(((o.w - 0.4) * 72) / (0.6 * maxLen)), Math.floor(((o.h - 0.3) * 72) / (1.2 * lines.length)));
  const runs = [];
  const lang = o.lang || "pseudo";
  const re = lang === "python" ? /^(.*?)(\s*#.*)$/ : lang === "pseudo" ? /^(.*?)(\s*\u25b7.*)$/ : /^(.*?)(\s*(?:\/\/|\/\*).*)$/;
  lines.forEach((ln, i) => {
    const last = i === lines.length - 1;
    const isPre = lang !== "python" && /^\s*#\s*(include|define)/.test(ln);
    const m = isPre ? null : ln.match(re);
    const inString = m && (m[1].split('"').length % 2 === 0 || m[1].split("'").length % 2 === 0);
    if (m && !inString) {
      if (m[1]) runs.push({ text: m[1], options: { color: C.ink } });
      runs.push({ text: m[2], options: { color: "7A776F", italic: true, breakLine: !last } });
    } else runs.push({ text: ln.length ? ln : " ", options: { color: isPre ? "6A3D8F" : C.ink, breakLine: !last } });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: o.x, y: o.y, w: o.w, h: o.h, fill: { color: C.paper }, line: { color: C.rule, width: 0.75 } });
  s.addText(runs, { x: o.x + 0.2, y: o.y + 0.15, w: o.w - 0.4, h: o.h - 0.3, fontFace: F.mono, fontSize: o.size, valign: "top", margin: 0, isTextBox: true, lineSpacingMultiple: 1.0 });
}

/* Simple table with a ruled, unboxed style. */
function table(s, rows, o) {
  o = Object.assign({ size: 15, header: true }, o);
  const data = rows.map((r, ri) => r.map((c, ci) => {
    const isHead = o.header && ri === 0;
    const cell = typeof c === "object" && c !== null && !Array.isArray(c) ? c : { text: String(c) };
    return {
      text: cell.text,
      options: Object.assign({
        fontFace: (o.monoCols || []).includes(ci) && !isHead ? F.mono : F.body,
        fontSize: isHead ? o.size - 2 : o.size, bold: isHead || (o.boldFirst && ci === 0),
        color: isHead ? C.ink3 : C.ink, fill: { color: cell.fill || (isHead ? "F2F1EC" : C.white) },
        border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: C.rule2 }, { type: "none" }],
        valign: "middle", margin: [4, 8, 4, 8], align: (o.align && o.align[ci]) || "left"
      }, cell.options || {})
    };
  }));
  s.addTable(data, { x: o.x, y: o.y, w: o.w, colW: o.colW, rowH: o.rowH || 0.42, autoPage: false });
}

/* A small colour key. */
function legend(s, pres, x, y, keys) {
  const names = { current: "current", compare: "compared / target", done: "finished / found", removed: "removed", neutral: "untouched" };
  let cx = x;
  keys.forEach((k) => {
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: y + 0.04, w: 0.22, h: 0.22, fill: { color: C.fill[k] }, line: { color: C.line[k], width: 1.25 } });
    const t = names[k];
    text(s, t, { x: cx + 0.3, y, w: 2.2, h: 0.3, fontSize: 12, color: C.ink2 });
    cx += 0.45 + t.length * 0.085;
  });
}

/* Numbered process: boxes with arrows between them. */
function flow(s, pres, steps, o) {
  o = Object.assign({ h: 0.9, gap: 0.35, size: 15 }, o);
  const n = steps.length, bw = (o.w - (n - 1) * o.gap) / n;
  steps.forEach((st, i) => {
    const x = o.x + i * (bw + o.gap), hl = o.hl === i;
    s.addText([{ text: (i + 1) + "  ", options: { color: C.accent, bold: true, fontFace: F.mono, fontSize: o.size - 2 } }, { text: st, options: { color: C.ink, bold: hl } }],
      { shape: pres.shapes.RECTANGLE, x, y: o.y, w: bw, h: o.h, fill: { color: hl ? C.fill.current : C.paper }, line: { color: hl ? C.line.current : C.rule2, width: 1 }, fontFace: F.body, fontSize: o.size, align: "center", valign: "middle", margin: 4 });
    if (i < n - 1) arrow(s, pres, x + bw + 0.04, o.y + o.h / 2, x + bw + o.gap - 0.04, o.y + o.h / 2, C.ink3);
  });
}

function notesText(n) {
  if (!n) return "";
  const parts = [`Time: about ${n.min} min.`];
  if (n.say) parts.push("Explain: " + n.say);
  if (n.ask) parts.push("Ask the class: " + n.ask);
  if (n.watch) parts.push("Watch for: " + n.watch);
  if (n.answer) parts.push("Answer: " + n.answer);
  return parts.join("\n\n");
}

module.exports = { C, F, W, H, M, THEME, defineLayouts, text, bullets, label, callout, box, arrow, line, cells, bars, node, linkedList, code, table, legend, flow, notesText };
