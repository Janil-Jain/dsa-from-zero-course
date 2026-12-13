// Tiny simulators used to generate the dry-run tables on the slides, so the
// numbers shown are computed, not typed by hand.
"use strict";

function bubble(a) {
  a = a.slice(); const passes = []; let comps = 0, swaps = 0;
  for (let p = 0; p < a.length - 1; p++) {
    let sw = false; const steps = [];
    for (let j = 0; j < a.length - 1 - p; j++) {
      comps++;
      const before = a.slice();
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; sw = true; steps.push({ j, before, after: a.slice(), swap: true }); }
      else steps.push({ j, before, after: a.slice(), swap: false });
    }
    passes.push({ after: a.slice(), steps, swapped: sw });
    if (!sw) break;
  }
  return { passes, comps, swaps, result: a };
}
function selection(a) {
  a = a.slice(); const passes = []; let comps = 0, swaps = 0;
  for (let i = 0; i < a.length - 1; i++) {
    let m = i;
    for (let j = i + 1; j < a.length; j++) { comps++; if (a[j] < a[m]) m = j; }
    const minVal = a[m], minIdx = m;
    if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swaps++; }
    passes.push({ i, minVal, minIdx, after: a.slice(), swapped: m !== i });
  }
  return { passes, comps, swaps, result: a };
}
function insertion(a) {
  a = a.slice(); const passes = []; let comps = 0, shifts = 0;
  for (let i = 1; i < a.length; i++) {
    const key = a[i]; let j = i - 1, sh = 0;
    while (j >= 0) { comps++; if (a[j] > key) { a[j + 1] = a[j]; j--; shifts++; sh++; } else break; }
    a[j + 1] = key;
    passes.push({ i, key, pos: j + 1, shifts: sh, after: a.slice() });
  }
  return { passes, comps, shifts, result: a };
}
function binary(a, t) {
  let lo = 0, hi = a.length - 1; const rows = [];
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === t) { rows.push({ lo, hi, mid, v: a[mid], act: "found" }); return { rows, index: mid }; }
    if (a[mid] < t) { rows.push({ lo, hi, mid, v: a[mid], act: `${a[mid]} < ${t}: low = ${mid + 1}` }); lo = mid + 1; }
    else { rows.push({ lo, hi, mid, v: a[mid], act: `${a[mid]} > ${t}: high = ${mid - 1}` }); hi = mid - 1; }
  }
  return { rows, index: -1, lo, hi };
}
function merge(A, B) {
  let i = 0, j = 0; const out = [], rows = [];
  while (i < A.length || j < B.length) {
    let take, why;
    if (i < A.length && j < B.length) { if (A[i] <= B[j]) { take = A[i]; why = `${A[i]} ≤ ${B[j]}`; i++; } else { take = B[j]; why = `${A[i]} > ${B[j]}`; j++; } }
    else if (i < A.length) { take = A[i]; why = "right half used up"; i++; }
    else { take = B[j]; why = "left half used up"; j++; }
    out.push(take); rows.push({ why, take, out: out.slice() });
  }
  return { out, rows };
}
function mergeTree(a) {
  // levels of division (arrays of arrays) and merge results per level
  const levels = [];
  (function div(x, d) { (levels[d] = levels[d] || []).push(x); if (x.length > 1) { const m = Math.ceil(x.length / 2); div(x.slice(0, m), d + 1); div(x.slice(m), d + 1); } })(a, 0);
  return levels;
}
function twoSum(a, t) {
  const seen = new Map(), rows = [];
  for (let i = 0; i < a.length; i++) {
    const need = t - a[i];
    if (seen.has(need)) { rows.push({ i, x: a[i], need, hit: seen.get(need), seen: [...seen.entries()] }); return { rows, pair: [seen.get(need), i] }; }
    seen.set(a[i], i);
    rows.push({ i, x: a[i], need, hit: null, seen: [...seen.entries()] });
  }
  return { rows, pair: null };
}
function freq(a) {
  const m = new Map(), rows = [];
  a.forEach((x, i) => { m.set(x, (m.get(x) || 0) + 1); rows.push({ i, x, counts: new Map(m) }); });
  return { rows, counts: m };
}
function maze() {
  const M = ["S...#", ".##.#", "...##", ".####", "....E"], D = [[0, 1, "right"], [1, 0, "down"], [0, -1, "left"], [-1, 0, "up"]];
  const on = [], log = [];
  const has = (r, c) => on.some((q) => q[0] === r && q[1] === c);
  (function solve(r, c, dir) {
    if (r < 0 || c < 0 || r > 4 || c > 4 || M[r][c] === "#" || has(r, c)) return false;
    on.push([r, c]); log.push({ t: "enter", r, c, dir });
    if (M[r][c] === "E") return true;
    for (const d of D) if (solve(r + d[0], c + d[1], d[2])) return true;
    on.pop(); log.push({ t: "back", r, c }); return false;
  })(0, 0, null);
  return { M, log, path: on.slice() };
}
module.exports = { bubble, selection, insertion, binary, merge, mergeTree, twoSum, freq, maze };
