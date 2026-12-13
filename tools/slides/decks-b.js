// Lectures 6-10.
"use strict";
const S = require("./sim");
const Lb = require("./lib");
const { C, F, W, M } = Lb;
const R = W - M;
const LANGS = [["c", "C"], ["cpp", "C++"], ["python", "Python"]];

function objectives(D, items, notes) {
  notes = Object.assign({ say: "Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary." }, notes);
  D.slide("By the end of this hour you can", (s, p, L) => {
    items.forEach((it, i) => {
      const y = 1.55 + i * 1.02;
      L.text(s, String(i + 1).padStart(2, "0"), { x: M, y, w: 0.8, h: 0.6, fontFace: F.head, fontSize: 30, color: C.accent });
      L.text(s, it, { x: M + 1.0, y: y + 0.08, w: 10.8, h: 0.8, fontSize: 21 });
      L.line(s, p, M, y + 0.9, R, y + 0.9, C.rule, 0.75);
    });
  }, notes);
}
function summary(D, items, next, notes) {
  notes = Object.assign({ say: "Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision." }, notes);
  D.slide("Key takeaways", (s, p, L) => {
    L.bullets(s, items, { x: M, y: 1.5, w: 7.6, h: 4.9, fontSize: 19, gap: 12 });
    L.callout(s, [{ text: "Next\n", options: { bold: true, fontSize: 14, color: C.ink3 } }, { text: next, options: { fontSize: 18 } }], { x: 8.75, y: 1.55, w: 3.98, h: 2.1 });
  }, notes);
}
function practice(D, items, notes) {
  notes = Object.assign({ say: "Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide." }, notes);
  D.slide("Practice", (s, p, L) => {
    items.forEach((q, i) => {
      const y = 1.5 + i * 1.62;
      L.text(s, String.fromCharCode(97 + i) + ".", { x: M, y, w: 0.5, h: 0.5, fontFace: F.head, fontSize: 24, bold: true, color: C.accent });
      L.text(s, q, { x: M + 0.6, y: y + 0.04, w: 11.5, h: 1.4, fontSize: 19 });
    });
    L.text(s, "Solutions are in the instructor guide. Try each one by hand on a small example first.", { x: M, y: 6.45, w: 11, h: 0.35, fontSize: 13, color: C.ink3, italic: true });
  }, notes);
}
function mistakes(D, rows, notes) {
  notes = Object.assign({ say: "Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions." }, notes);
  D.slide("Common mistakes", (s, p, L) => {
    L.table(s, [["Mistake", "Why it is wrong", "Do this instead"]].concat(rows), { x: M, y: 1.45, w: W - 2 * M, colW: [3.5, 4.8, 3.83], size: 15, rowH: 0.5 });
  }, notes);
}
function box(s, p, x, y, w, h, v, st, size) { Lb.box(s, p, x, y, w, h, v, st, { size }); }

/* =========================================================== Lecture 6 */
const MS_EX = [38, 27, 43, 3, 9, 82, 10, 19];
const L6 = {
  num: 6, title: "Merge Sort and Divide and Conquer",
  practice: [
    { q: "Merge the sorted arrays [1, 4, 9] and [2, 3, 10, 12].", a: "Compare fronts: 1, 2, 3, 4, 9, then the left side is used up: copy 10, 12. Result [1, 2, 3, 4, 9, 10, 12]. 5 comparisons; at most m + n − 1." },
    { q: "Dry-run merge sort on [5, 1, 4, 2, 3]. Write every split and every merge.", a: "Split [5, 1, 4 | 2, 3] (mid = 2), then [5, 1 | 4], [5 | 1], [2 | 3]. Merges: [1, 5], [1, 4, 5], [2, 3], [1, 2, 3, 4, 5]." },
    { q: "How many levels of splitting does merge sort need for n = 1,000? Roughly how many element moves in total?", a: "⌈log₂ 1000⌉ = 10 levels; each level moves n elements, so about 10 × 1,000 = 10,000 moves (n log₂ n)." }
  ],
  build(D) {
    D.section("Lecture 6");
    D.title({ title: "Merge Sort and Divide and Conquer", sub: "Split the problem in half, solve each half, combine the answers. From O(n\u00b2) to O(n log n)." }, { min: 1, say: "Recall: all three sorts from Lecture 5 are O(n²). Today we beat that." });
    objectives(D, ["Describe the divide-and-conquer strategy.", "Merge two sorted lists in linear time.", "Trace merge sort's splits and merges.", "Explain where O(n log n) and the O(n) extra space come from."], { min: 2 });

    D.slide("Divide and conquer", (s, p, L) => {
      L.flow(s, p, ["Divide: split the problem into smaller copies of itself", "Conquer: solve each smaller copy (the same way)", "Combine: build the answer from the smaller answers"], { x: M, y: 1.6, w: W - 2 * M, h: 1.3, size: 17 });
      L.callout(s, "Analogy: 400 answer sheets to arrange by roll number. Split the pile between four friends; each sorts 100; then you merge four sorted piles by repeatedly taking the smallest top sheet. Merging sorted piles is easy.", { x: M, y: 3.3, w: W - 2 * M, h: 1.2, fontSize: 17 });
      L.bullets(s, [["Base case:", "a problem small enough to answer directly. For sorting: 0 or 1 element is already sorted."], ["Merge sort", "is divide and conquer applied to sorting. Binary search was a simpler form: divide, then keep only one half."]], { x: M, y: 4.85, w: 11.8, h: 1.6, fontSize: 18, gap: 10 });
    }, { min: 4, ask: "Why is merging two sorted piles easier than sorting one unsorted pile? (The smallest remaining item is always on top of one pile.)" });

    const mg = S.merge([3, 27, 38, 43], [9, 10, 19, 82]);
    D.slide("Merging two sorted lists", (s, p, L) => {
      L.label(s, "Left (sorted)", { x: M, y: 1.4, w: 3 }); L.cells(s, p, [3, 27, 38, 43], { x: M, y: 1.75, idx: false, w: 0.75, h: 0.6 });
      L.label(s, "Right (sorted)", { x: 4.4, y: 1.4, w: 3 }); L.cells(s, p, [9, 10, 19, 82], { x: 4.4, y: 1.75, idx: false, w: 0.75, h: 0.6 });
      const rows = [["Step", "Compare fronts", "Take", "Merged so far"]].concat(mg.rows.map((r, k) => [String(k + 1), r.why, String(r.take), "[" + r.out.join(", ") + "]"]));
      L.table(s, rows, { x: M, y: 2.7, w: 8.4, colW: [0.9, 2.6, 1.0, 3.9], monoCols: [0, 1, 2, 3], size: 13, rowH: 0.36 });
      L.callout(s, "Each step places one element, so merging m + n elements takes m + n steps: linear time. It needs a second array for the result: O(m + n) extra space.", { x: 9.3, y: 2.7, w: 3.43, h: 2.6, fontSize: 16 });
    }, { min: 6, say: "Trace the first four steps aloud. When one side runs out, the rest of the other side is copied without comparing.", watch: "Forgetting the leftovers: the loop stops when either side runs out." });

    D.slide("Merge sort: the whole picture", (s, p, L) => {
      const levels = S.mergeTree(MS_EX);
      const cw = 0.52, gapUnit = 0.22;
      // divide levels
      levels.forEach((lv, d) => {
        const total = lv.reduce((a, x) => a + x.length, 0) * cw + (lv.length - 1) * gapUnit;
        let x = (W - total) / 2; const y = 1.45 + d * 0.62;
        lv.forEach((seg) => { seg.forEach((v, i) => box(s, p, x + i * cw, y, cw - 0.04, 0.44, v, d === levels.length - 1 ? "done" : "neutral", 13)); x += seg.length * cw + gapUnit; });
      });
      L.text(s, "DIVIDE", { x: M, y: 1.5, w: 1.4, h: 0.3, fontSize: 12, bold: true, color: C.ink3 });
      // merge levels (bottom-up)
      const merged = [];
      for (let d = levels.length - 2; d >= 0; d--) merged.push(levels[d].map((seg) => seg.slice().sort((a, b) => a - b)));
      merged.forEach((lv, k) => {
        const total = lv.reduce((a, x) => a + x.length, 0) * cw + (lv.length - 1) * gapUnit;
        let x = (W - total) / 2; const y = 1.45 + (levels.length + k) * 0.62 + 0.1;
        lv.forEach((seg) => { seg.forEach((v, i) => box(s, p, x + i * cw, y, cw - 0.04, 0.44, v, "done", 13)); x += seg.length * cw + gapUnit; });
      });
      L.text(s, "MERGE", { x: M, y: 1.45 + levels.length * 0.62 + 0.15, w: 1.4, h: 0.3, fontSize: 12, bold: true, color: C.tone.done });
      L.line(s, p, M, 1.45 + levels.length * 0.62 - 0.08, R, 1.45 + levels.length * 0.62 - 0.08, C.rule2, 1, true);
      L.text(s, "Top: split until every piece has one element (green: already sorted). Bottom: merge pairs of sorted pieces back together, level by level.", { x: M, y: 6.25, w: 12.1, h: 0.6, fontSize: 15, color: C.ink2 });
    }, { min: 6, say: "This is the picture to keep in mind. The program actually works depth first (left half completely, then the right half); the Visual Lab on the website animates that exact order.", ask: "How many levels of splitting for 8 elements? (3 = log₂ 8.)" });

    D.slide("The recursion you need", (s, p, L) => {
      L.code(s, p, "MERGE-SORT(A, left, right)\n    if left \u2265 right then return        \u25b7 0 or 1 element: sorted\n    mid \u2190 left + (right \u2212 left) / 2\n    MERGE-SORT(A, left, mid)           \u25b7 sort the left half\n    MERGE-SORT(A, mid + 1, right)      \u25b7 sort the right half\n    MERGE(A, left, mid, right)         \u25b7 combine", { x: M, y: 1.5, w: 8.3, h: 2.6, size: 16 });
      L.bullets(s, ["A function may call itself on a smaller part of the input. That is recursion; Lecture 7 studies it properly.", "Trust the two recursive calls: assume they return sorted halves, and only check that MERGE combines them correctly.", "The base case stops the splitting. Without it the calls would never end."], { x: M, y: 4.4, w: 11.8, h: 2.2, fontSize: 18, gap: 8 });
      L.callout(s, "Order of calls for [38, 27, 43, 3]: sort [38, 27] (sort [38], sort [27], merge), sort [43, 3] (\u2026), merge the two halves.", { x: 9.2, y: 1.5, w: 3.53, h: 2.6, fontSize: 15 });
    }, { min: 5, say: "Introduce only the 'leap of faith' idea. Do not trace the call stack in detail; that is next lecture.", watch: "Students trying to trace every call mentally. Encourage the leap of faith." });

    D.slide("Pseudocode: MERGE", (s, p, L) => {
      L.code(s, p, "MERGE(A, left, mid, right)\n    i \u2190 left;  j \u2190 mid + 1;  temp \u2190 empty list\n    while i \u2264 mid and j \u2264 right\n        if A[i] \u2264 A[j]\n            append A[i] to temp;  i \u2190 i + 1\n        else\n            append A[j] to temp;  j \u2190 j + 1\n    append A[i..mid] to temp            \u25b7 leftovers of the left half\n    append A[j..right] to temp          \u25b7 leftovers of the right half\n    copy temp back into A[left..right]", { x: M, y: 1.5, w: 8.6, h: 4.2, size: 16 });
      L.bullets(s, ["\u2264 takes from the left half on ties, which keeps equal elements in their original order: merge sort is stable.", "At most one of the leftover parts is non-empty.", "temp is the O(n) extra space."], { x: 9.5, y: 1.6, w: 3.23, h: 4.6, fontSize: 15, gap: 10 });
    }, { min: 3 });

    D.code("Implementation \u00b7 C: merge", "c", D.core("merge_sort", "c", "merge"), ["temp is allocated once in main and shared by every merge.", "Indices i, j, k all count positions in the original array."], { min: 2 });
    D.code("Implementation \u00b7 C: merge_sort", "c", D.core("merge_sort", "c", "sort"), ["Called as merge_sort(arr, temp, 0, n - 1).", "Base case: left >= right."], { min: 1 });
    D.code("Implementation \u00b7 C++: merge", "cpp", D.core("merge_sort", "cpp", "merge"), ["A local vector holds the merged run, then it is copied back."], { min: 1 });
    D.code("Implementation \u00b7 C++: merge_sort", "cpp", D.core("merge_sort", "cpp", "sort"), ["Called as merge_sort(arr, 0, n - 1).", "vector<int>& lets the function sort the caller's vector."], { min: 1 });
    D.code("Implementation \u00b7 Python", "python", D.core("merge_sort", "python", "merge") + "\n\n" + D.core("merge_sort", "python", "sort"), ["Returns a new sorted list.", "Slices like arr[:mid] copy, which is simple to read."], { min: 1 });

    D.slide("Why merge sort is O(n log n)", (s, p, L) => {
      const lv = [[8], [4, 4], [2, 2, 2, 2], [1, 1, 1, 1, 1, 1, 1, 1]];
      lv.forEach((row, d) => {
        const y = 1.5 + d * 0.95, tot = 6.4, gap = 0.12, wEach = (tot - gap * (row.length - 1)) / row.length;
        row.forEach((k, i) => box(s, p, M + i * (wEach + gap), y, wEach, 0.6, "n/" + (2 ** d), "neutral", 13));
        L.text(s, `level ${d}: ${row.length} piece${row.length > 1 ? "s" : ""}, n work`, { x: 7.3, y: y + 0.12, w: 3.5, h: 0.4, fontSize: 16 });
      });
      L.callout(s, "Merging all the pieces on one level touches each of the n elements once: n work per level. Halving n until pieces have size 1 takes log\u2082 n levels. Total: n \u00d7 log\u2082 n.", { x: M, y: 5.45, w: 9.8, h: 1.0, fontSize: 16 });
      L.text(s, "O(n log n)", { x: 10.6, y: 5.55, w: 2.13, h: 0.8, fontFace: F.head, fontSize: 28, bold: true, color: C.accent, align: "right" });
    }, { min: 5, say: "Best, average and worst case are all n log n: merge sort always splits the same way regardless of the data.", ask: "For n = 1,000,000, compare n² with n log₂ n. (10¹² versus about 2 × 10⁷.)" });

    D.slide("The recurrence, intuitively", (s, p, L) => {
      L.text(s, "T(n) = time to merge sort n elements", { x: M, y: 1.5, w: 12, h: 0.45, fontSize: 19 });
      L.code(s, p, "T(n) = 2 T(n/2) + n                   two halves, then merge n elements\n     = 4 T(n/4) + 2n\n     = 8 T(n/8) + 3n\n     = \u2026\n     = 2\u1d4f T(n/2\u1d4f) + k n\n\nStop when n/2\u1d4f = 1, i.e. k = log\u2082 n:\n     = n T(1) + n log\u2082 n   \u2192   O(n log n)", { x: M, y: 2.1, w: 9.0, h: 3.6, size: 16 });
      L.callout(s, "Each line unrolls one more level. The \u201c+ n\u201d terms are the merging work per level; there are log\u2082 n of them.", { x: 9.9, y: 2.1, w: 2.83, h: 3.0, fontSize: 15 });
    }, { min: 4, say: "Optional depth: present it as bookkeeping for the previous slide's picture, not as a formal proof." });

    D.slide("Space, stability and comparison", (s, p, L) => {
      L.table(s, [["", "Bubble", "Selection", "Insertion", "Merge sort"], ["Worst-case time", "O(n\u00b2)", "O(n\u00b2)", "O(n\u00b2)", "O(n log n)"], ["Best-case time", "O(n)", "O(n\u00b2)", "O(n)", "O(n log n)"], ["Extra space", "O(1)", "O(1)", "O(1)", "O(n)"], ["Stable", "yes", "no", "yes", "yes"]], { x: M, y: 1.5, w: W - 2 * M, colW: [3.13, 2.25, 2.25, 2.25, 2.25], monoCols: [1, 2, 3, 4], size: 17, rowH: 0.58, boldFirst: true });
      L.bullets(s, ["Merge sort trades O(n) extra memory for much less time.", "Recursion adds O(log n) stack depth.", "Merge sort works well on linked lists and on data too large for memory (external sorting)."], { x: M, y: 4.6, w: 11.8, h: 1.8, fontSize: 17, gap: 6 });
    }, { min: 3 });
    mistakes(D, [
      ["Base case left > right only", "A 1-element range then splits forever", "Stop when left \u2265 right"],
      ["Forgetting the leftovers", "Elements of the longer half are lost", "Copy the remaining elements of both halves"],
      ["Using < instead of \u2264 when merging", "Still sorts, but is no longer stable", "Take from the left on ties"],
      ["Not copying temp back (C/C++)", "The array is left unchanged", "Copy temp[left..right] back into A"]
    ], { min: 3 });
    practice(D, ["Merge the sorted arrays [1, 4, 9] and [2, 3, 10, 12]. How many comparisons?", "Dry-run merge sort on [5, 1, 4, 2, 3]. Write every split and every merge.", "How many levels of splitting does merge sort need for n = 1,000? Roughly how many element moves in total?"], { min: 3, answer: "(a) [1, 2, 3, 4, 9, 10, 12], 5 comparisons. (b) splits [5,1,4|2,3], [5,1|4], [5|1], [2|3]; merges [1,5], [1,4,5], [2,3], [1,2,3,4,5]. (c) 10 levels, about 10,000 moves." });
    summary(D, ["Divide and conquer: split, solve the parts, combine.", "Merging two sorted lists is linear: always take the smaller front element.", "Merge sort splits to single elements, then merges back up.", "O(n log n) in every case: n work on each of log\u2082 n levels.", "Costs O(n) extra space; it is stable."], "Recursion in depth, and backtracking.", { min: 2 });
  }
};

/* =========================================================== Lecture 7 */
const L7 = {
  num: 7, title: "Recursion and Backtracking",
  practice: [
    { q: "Write a recursive function power(x, n) that computes xⁿ for n ≥ 0.", a: "power(x, 0) = 1 (base case); power(x, n) = x × power(x, n − 1). O(n) calls. (Faster: halve n each time, power(x, n) = power(x, n/2)², giving O(log n).)" },
    { q: "Reverse a string recursively.", a: "reverse(s): if length ≤ 1 return s; else return reverse(s[1..]) + s[0]. Base case: empty or one character. O(n) calls; in Python slicing copies, so it is O(n²) time overall, fine for learning." },
    { q: "Print every binary string of length 3 (000, 001, ..., 111) using backtracking.", a: "gen(prefix): if length(prefix) = 3: print and return. For ch in {0, 1}: append ch (choose), gen(prefix) (explore), remove the last character (un-choose). 2³ = 8 strings." }
  ],
  build(D) {
    D.section("Lecture 7");
    D.title({ title: "Recursion and Backtracking", sub: "Functions that call themselves, the call stack that makes it work, and searching through choices by undoing them." }, { min: 1, say: "Recall the recursive calls in merge sort. Today we look at what actually happens when a function calls itself." });
    objectives(D, ["Write a recursive function with a correct base case and recursive case.", "Trace calls and returns on the call stack.", "Compare recursion with iteration, including space.", "Use backtracking: choose, explore, un-choose."], { min: 2 });

    D.slide("What recursion means", (s, p, L) => {
      L.text(s, "A problem is solved recursively when its answer is built from the answer to a smaller version of the same problem.", { x: M, y: 1.5, w: 12, h: 0.8, fontSize: 20 });
      L.code(s, p, "4! = 4 \u00d7 3!\n3! = 3 \u00d7 2!\n2! = 2 \u00d7 1!\n1! = 1          \u25b7 known directly", { x: M, y: 2.55, w: 5.2, h: 2.2, size: 18 });
      L.bullets(s, [["Base case:", "the smallest version, answered without recursion (1! = 1)."], ["Recursive case:", "solve the problem using a smaller version (n! = n \u00d7 (n \u2212 1)!)."], ["Progress:", "every recursive call must move closer to the base case."]], { x: 6.3, y: 2.55, w: 6.43, h: 2.6, fontSize: 18, gap: 10 });
      L.callout(s, "Everyday version: to count the people in a queue, ask the person in front how many are ahead of them and add one. The first person answers 0 without asking anyone.", { x: M, y: 5.3, w: W - 2 * M, h: 0.95, fontSize: 16 });
    }, { min: 4, ask: "What is the base case in the queue example? (The person at the front.)" });

    D.slide("Base case and recursive case", (s, p, L) => {
      L.code(s, p, "FACTORIAL(n)\n    if n \u2264 1                      \u25b7 base case\n        return 1\n    return n \u00d7 FACTORIAL(n \u2212 1)    \u25b7 recursive case\n\nSUM-TO-N(n)\n    if n = 0                      \u25b7 base case\n        return 0\n    return n + SUM-TO-N(n \u2212 1)    \u25b7 recursive case", { x: M, y: 1.5, w: 7.6, h: 4.0, size: 17 });
      L.callout(s, "Missing or unreachable base case \u2192 the calls never stop \u2192 stack overflow. Check: does n \u2212 1 eventually reach the base case for every valid input?", { x: 8.5, y: 1.5, w: 4.23, h: 2.2, fontSize: 16, fill: C.fill.removed, lineColor: C.line.removed });
      L.callout(s, "What about factorial(\u22123)? With n \u2264 1 it returns 1; with n = 1 as the test it would recurse forever. Choose base cases that cover every input you accept.", { x: 8.5, y: 3.95, w: 4.23, h: 2.0, fontSize: 15 });
    }, { min: 4 });

    D.slide("The call stack", (s, p, L) => {
      const stages = [["factorial(4)"], ["factorial(4)", "factorial(3)"], ["factorial(4)", "factorial(3)", "factorial(2)"], ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"]];
      stages.forEach((st, k) => {
        const x = M + k * 3.1, base = 5.4;
        st.forEach((f, i) => box(s, p, x, base - (i + 1) * 0.62, 2.7, 0.55, f, i === st.length - 1 ? (k === 3 ? "done" : "current") : "neutral", 14));
        L.line(s, p, x - 0.05, base + 0.03, x + 2.75, base + 0.03, C.ink3, 1.25);
        L.text(s, ["call", "call", "call", "base case"][k], { x, y: base + 0.15, w: 2.7, h: 0.3, fontSize: 13, color: C.ink3, align: "center" });
      });
      L.text(s, "Each call gets a frame on the stack holding its own n. A frame stays until its call returns. The top frame is the one running.", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 18 });
      L.text(s, "Deepest point: 4 frames for factorial(4). Recursion depth n means O(n) stack space.", { x: M, y: 6.05, w: 12, h: 0.45, fontSize: 16, color: C.ink2 });
    }, { min: 5, say: "Connect to Lecture 9: the call stack is a real stack (LIFO). The last call made is the first to finish." });

    D.slide("Calls go down, results come back up", (s, p, L) => {
      const rows = [["factorial(4)", "4 \u00d7 factorial(3)", "4 \u00d7 6 = 24"], ["factorial(3)", "3 \u00d7 factorial(2)", "3 \u00d7 2 = 6"], ["factorial(2)", "2 \u00d7 factorial(1)", "2 \u00d7 1 = 2"], ["factorial(1)", "base case", "1"]];
      rows.forEach((r, i) => {
        const y = 1.6 + i * 1.05, x = M + i * 0.45;
        box(s, p, x, y, 2.4, 0.6, r[0], i === 3 ? "done" : "compare", 15);
        L.text(s, "waits on: " + r[1], { x: x + 2.6, y: y + 0.12, w: 3.6, h: 0.4, fontFace: F.mono, fontSize: 14, color: C.ink2 });
        L.text(s, "returns " + r[2], { x: 8.4, y: y + 0.12, w: 4.3, h: 0.4, fontFace: F.mono, fontSize: 15, bold: true, color: C.tone.done });
        if (i < 3) L.arrow(s, p, x + 0.3, y + 0.62, x + 0.75, y + 1.03, C.ink3);
      });
      L.text(s, "\u2193 calls go down until the base case", { x: M, y: 5.95, w: 5, h: 0.4, fontSize: 15, color: C.tone.compare });
      L.text(s, "\u2191 results return upwards: 1, 2, 6, 24", { x: 8.4, y: 5.95, w: 4.3, h: 0.4, fontSize: 15, color: C.tone.done });
    }, { min: 5, say: "This is the dry run students should write by hand. The Visual Lab shows it with the stack beside it.", ask: "What does sum_to_n(3) return, and in what order are the returns? (0, 1, 3, 6.)" });

    D.slide("Recursion tree: when a call makes two calls", (s, p, L) => {
      const nodes = [["[38,27,43,3]", 6.27, 1.7], ["[38,27]", 3.5, 2.8], ["[43,3]", 9.0, 2.8], ["[38]", 2.3, 3.9], ["[27]", 4.7, 3.9], ["[43]", 7.8, 3.9], ["[3]", 10.2, 3.9]];
      [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => L.line(s, p, nodes[a][1] + 0.8, nodes[a][2] + 0.55, nodes[b][1] + 0.8, nodes[b][2], C.ink3, 1.25));
      nodes.forEach((n, i) => box(s, p, n[1], n[2], 1.6, 0.55, n[0], i >= 3 ? "done" : "neutral", 13));
      L.bullets(s, ["Each node is one call; its children are the calls it makes. Leaves are base cases.", "Total work = work in all nodes. Merge sort: n per level, log\u2082 n levels.", "Calls run depth first: the whole left subtree finishes before the right one starts."], { x: M, y: 4.85, w: 11.8, h: 1.7, fontSize: 17, gap: 6 });
    }, { min: 4, say: "A recursion tree is the tool for counting work in recursive algorithms. Link back to the O(n log n) argument." });

    D.slide("Recursion versus iteration", (s, p, L) => {
      L.label(s, "Recursive", { x: M, y: 1.4, w: 4 });
      L.code(s, p, "FACTORIAL(n)\n    if n \u2264 1: return 1\n    return n \u00d7 FACTORIAL(n \u2212 1)", { x: M, y: 1.75, w: 5.8, h: 1.5, size: 16 });
      L.label(s, "Iterative", { x: 6.93, y: 1.4, w: 4 });
      L.code(s, p, "FACTORIAL(n)\n    result \u2190 1\n    for i \u2190 2 to n: result \u2190 result \u00d7 i\n    return result", { x: 6.93, y: 1.75, w: 5.8, h: 1.5, size: 16 });
      L.table(s, [["", "Recursion", "Iteration (loop)"], ["Time for factorial", "O(n)", "O(n)"], ["Extra space", "O(n) call stack", "O(1)"], ["Limit", "stack overflow for very deep calls (Python: about 1,000 by default)", "none"], ["Natural for", "trees, divide and conquer, backtracking", "simple counting loops"]], { x: M, y: 3.55, w: W - 2 * M, colW: [2.6, 5.6, 3.93], size: 15, rowH: 0.52, boldFirst: true });
    }, { min: 4, say: "Any recursion can be rewritten with a loop and an explicit stack. Use recursion when it makes the idea clearer." });

    D.code("Implementation \u00b7 C", "c", D.core("recursion", "c", "factorial") + "\n\n" + D.core("recursion", "c", "sum"), ["long long holds factorials up to 20!.", "code/c/recursion.c also prints a trace of every call and return."], { min: 1 });
    D.code("Implementation \u00b7 C++", "cpp", D.core("recursion", "cpp", "factorial") + "\n\n" + D.core("recursion", "cpp", "sum"), ["Identical to C."], { min: 1 });
    D.code("Implementation \u00b7 Python", "python", D.core("recursion", "python", "factorial") + "\n\n" + D.core("recursion", "python", "sum"), ["Python integers do not overflow, but the recursion limit is about 1,000."], { min: 1 });

    const mz = S.maze();
    D.slide("Backtracking: choose, explore, un-choose", (s, p, L) => {
      const cs = 0.62, gx = M + 0.4, gy = 1.6;
      const onPath = new Set(mz.path.map((q) => q.join(",")));
      const dead = new Set(mz.log.filter((e) => e.t === "back").map((e) => e.r + "," + e.c));
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const ch = mz.M[r][c], k = r + "," + c;
        const st = ch === "#" ? null : onPath.has(k) ? "done" : dead.has(k) ? "removed" : "white";
        if (!st) s.addShape(p.shapes.RECTANGLE, { x: gx + c * cs, y: gy + r * cs, w: cs, h: cs, fill: { color: "3B3A36" }, line: { color: "3B3A36" } });
        else box(s, p, gx + c * cs, gy + r * cs, cs, cs, ch === "S" || ch === "E" ? ch : dead.has(k) && !onPath.has(k) ? "\u00d7" : "", st, 15);
      }
      L.text(s, "Directions tried in order: right, down, left, up. Red: dead ends that were undone. Green: the final path.", { x: M, y: 4.85, w: 4.6, h: 1.2, fontSize: 14, color: C.ink2 });
      L.code(s, p, "SOLVE(r, c)\n    if (r, c) is outside, a wall or on the path\n        return false\n    mark (r, c) on the path          \u25b7 choose\n    if (r, c) is the exit: return true\n    for each direction d\n        if SOLVE(next cell in d)      \u25b7 explore\n            return true\n    unmark (r, c)                    \u25b7 un-choose\n    return false", { x: 5.5, y: 1.6, w: 7.23, h: 3.9, size: 14 });
      L.callout(s, "Backtracking = recursion over choices, with an undo step when a choice leads nowhere.", { x: 5.5, y: 5.75, w: 7.23, h: 0.7, fontSize: 16 });
    }, { min: 6, say: "Walk through the maze with the class: right, right, right, down into the dead end at (1,3), then back out to S, then down." });

    const backs = mz.log.filter((e) => e.t === "back").length;
    D.slide("Maze dry run", (s, p, L) => {
      const ev = mz.log.map((e) => e.t === "enter" ? (e.dir ? `move ${e.dir} to (${e.r},${e.c})` : "start at (0,0)") : `dead end: undo (${e.r},${e.c})`);
      const half = Math.ceil(ev.length / 2);
      [ev.slice(0, half), ev.slice(half)].forEach((col, k) => {
        const rows = [["#", "event"]].concat(col.map((t, i) => [String(i + 1 + k * half), { text: t, fill: t.startsWith("dead") ? C.fill.removed : undefined }]));
        L.table(s, rows, { x: M + k * 6.2, y: 1.45, w: 5.9, colW: [0.6, 5.3], monoCols: [0, 1], size: 12, rowH: 0.36 });
      });
      L.text(s, `${backs} choices were undone before the exit was reached. The final path has ${mz.path.length} cells.`, { x: M, y: 6.3, w: 12, h: 0.4, fontSize: 15, color: C.ink2 });
    }, { min: 3, say: "Let students follow the first dead end, then skip ahead. The website's Visual Lab animates this exact maze." });

    D.slide("Backtracking is not just recursion", (s, p, L) => {
      L.table(s, [["", "Ordinary recursion (factorial)", "Backtracking (maze)"], ["Calls per step", "one", "one per available choice"], ["Changes its mind?", "never", "yes: undoes a choice that fails"], ["State", "only the parameters", "a shared partial solution (the path)"], ["Explores", "one fixed chain of calls", "a tree of possibilities, abandoning dead branches"], ["Typical problems", "factorial, sum, merge sort", "mazes, puzzles, generating combinations"]], { x: M, y: 1.5, w: W - 2 * M, colW: [2.6, 4.6, 4.93], size: 16, rowH: 0.6, boldFirst: true });
      L.callout(s, "Worst case, backtracking may try an exponential number of paths. It is still far better than generating every complete path, because it abandons a path at the first dead end.", { x: M, y: 5.35, w: W - 2 * M, h: 0.95, fontSize: 16 });
    }, { min: 3 });
    D.code("Implementation \u00b7 backtracking in Python", "python", D.core("backtracking", "python"), ["on_path marks the current path.", "Setting it back to False is the un-choose step.", "C and C++ versions: appendix and code/ folder."], { min: 2 });
    mistakes(D, [
      ["No base case", "Infinite calls, stack overflow", "Write the base case first"],
      ["Recursive call does not shrink the input", "Never reaches the base case", "Check: does n move towards the base case?"],
      ["Forgetting to use the returned value", "f(n \u2212 1) computed and discarded", "return n * f(n \u2212 1)"],
      ["Backtracking without the undo step", "Later choices see stale marks", "Unmark on the way back"],
      ["Very deep recursion in Python", "RecursionError after about 1,000 calls", "Use a loop, or keep depth small"]
    ], { min: 3 });
    practice(D, ["Write a recursive function power(x, n) that computes x\u207f for n \u2265 0.", "Reverse a string recursively.", "Print every binary string of length 3 (000, 001, \u2026, 111) using backtracking."], { min: 3, answer: "(a) base n = 0 returns 1, else x × power(x, n − 1). (b) reverse(s[1..]) + s[0]. (c) append 0 or 1, recurse, remove it; print at length 3." });
    summary(D, ["A recursive function needs a base case and a recursive case that makes progress.", "Each call gets a stack frame; depth n costs O(n) space.", "Calls go down to the base case; results return up.", "Recursion trees help count total work.", "Backtracking: choose, explore, un-choose."], "Linked lists: nodes, pointers and references.", { min: 2 });
    D.section("Appendix");
    D.code("Appendix \u00b7 backtracking in C", "c", D.core("backtracking", "c"), null, { min: 0 }, "appendix");
    D.code("Appendix \u00b7 backtracking in C++", "cpp", D.core("backtracking", "cpp"), null, { min: 0 }, "appendix");
  }
};

/* =========================================================== Lecture 8 */
const L8 = {
  num: 8, title: "Linked Lists",
  practice: [
    { q: "Count the nodes in a linked list.", a: "count ← 0; cur ← head; while cur ≠ null: count ← count + 1; cur ← cur.next. O(n) time, O(1) space." },
    { q: "Find the middle node in one pass (for 1 → 2 → 3 → 4 → 5, the answer is 3).", a: "Two pointers: slow moves one step, fast moves two. When fast reaches the end (fast = null or fast.next = null), slow is at the middle. O(n) time, O(1) space." },
    { q: "Reverse a linked list in place: 1 → 2 → 3 becomes 3 → 2 → 1.", a: "prev ← null; cur ← head; while cur ≠ null: next ← cur.next; cur.next ← prev; prev ← cur; cur ← next. Return prev as the new head. Save next before changing cur.next. O(n) time, O(1) space." }
  ],
  build(D) {
    D.section("Lecture 8");
    D.title({ title: "Linked Lists", sub: "A chain of nodes joined by pointers or references. Cheap insertion at the front; no instant indexing." }, { min: 1 });
    objectives(D, ["Explain what a pointer or reference stores.", "Draw a node and a singly linked list with head and NULL.", "Traverse, insert and delete by changing links in the right order.", "Choose between an array and a linked list."], { min: 2 });

    D.slide("Why linked lists exist", (s, p, L) => {
      L.text(s, "Arrays need one continuous block, and inserting at the front shifts every element (Lecture 2).", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 19 });
      L.cells(s, p, ["", 10, 20, 30, 40, 50], { x: M, y: 2.35, idx: false, states: ["empty", "current", "current", "current", "current", "current"] });
      L.text(s, "insert 5 at the front: 5 shifts", { x: 5.7, y: 2.45, w: 4, h: 0.4, fontSize: 16, color: C.tone.current });
      L.linkedList(s, p, [10, 20, 30], { x: 1.9, y: 3.75 });
      L.text(s, "A linked list keeps each element in its own node, anywhere in memory. Each node remembers where the next one is, like a treasure hunt where every clue tells you where the next clue is hidden.", { x: M, y: 4.85, w: 12, h: 0.9, fontSize: 17 });
      L.text(s, "Inserting at the front means writing one new link, no shifting.", { x: M, y: 5.85, w: 12, h: 0.45, fontSize: 17, bold: true, color: C.tone.done });
    }, { min: 4 });

    D.slide("What a pointer or reference stores", (s, p, L) => {
      L.text(s, "Memory is a long row of numbered boxes. A pointer is a variable whose value is the address of another box.", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 19 });
      [["x", "2000", "42"], ["p", "2008", "2000"]].forEach((v, i) => {
        const x = M + 0.4 + i * 4.0;
        L.text(s, `variable ${v[0]}  \u00b7  address ${v[1]}`, { x, y: 2.55, w: 3.4, h: 0.35, fontSize: 15, color: C.ink3 });
        box(s, p, x, 2.95, 2.4, 0.8, v[2], i ? "compare" : "neutral", 22);
      });
      s.addShape(p.shapes.LINE, { x: M + 1.6, y: 4.35, w: 4.0, h: 0.001, line: { color: C.tone.compare, width: 2 } });
      L.arrow(s, p, M + 5.6, 4.35, M + 5.6, 3.78, C.tone.compare, { noHead: true, width: 2 });
      L.arrow(s, p, M + 1.6, 4.35, M + 1.6, 3.8, C.tone.compare, { width: 2 });
      L.text(s, "p \u201cpoints to\u201d x", { x: M + 2.4, y: 4.45, w: 2.6, h: 0.35, fontSize: 14, color: C.tone.compare, align: "center" });
      L.bullets(s, [["C and C++:", "int *p = &x;  stores the address. *p reads the value 42. In a node, struct Node *next stores the next node's address; NULL means \u201cnowhere\u201d."], ["Python:", "every variable is a reference to an object. node.next = other makes node.next refer to the same object as other. None means \u201cnothing\u201d."]], { x: 8.9, y: 2.5, w: 3.83, h: 4.0, fontSize: 15, gap: 10 });
    }, { min: 5, say: "Spend time here before any code. Students who understand 'a pointer is an address' find the rest straightforward.", ask: "If p holds 2000, what does *p give? (42, the value stored at address 2000.)" });

    D.slide("A node and a list", (s, p, L) => {
      box(s, p, M + 0.4, 1.8, 1.3, 0.8, "data", "neutral", 16);
      box(s, p, M + 1.7, 1.8, 1.0, 0.8, "next", "white", 16);
      L.code(s, p, "NODE\n    data          \u25b7 the value\n    next          \u25b7 link to the next node, or NULL", { x: 4.4, y: 1.6, w: 8.33, h: 1.3, size: 16 });
      L.linkedList(s, p, [10, 20, 30], { x: 1.9, y: 3.7, w: 1.6, gap: 0.8 });
      ["3040", "1200", "5600"].forEach((a, i) => L.text(s, "at " + a, { x: 1.9 + i * 2.4, y: 4.4, w: 1.6, h: 0.3, fontFace: F.mono, fontSize: 12, color: C.ink3, align: "center" }));
      L.bullets(s, ["head holds the address of the first node; an empty list has head = NULL.", "Nodes sit at unrelated addresses; only the links give the order.", "The last node's next is NULL: that is how traversal knows to stop."], { x: M, y: 4.95, w: 11.8, h: 1.6, fontSize: 17, gap: 6 });
    }, { min: 4 });

    D.slide("Traversal", (s, p, L) => {
      [0, 1, 2].forEach((k) => {
        const y = 1.5 + k * 1.6;
        L.linkedList(s, p, [10, 20, 30], { x: 1.9, y, states: [0, 1, 2].map((i) => (i < k ? "done" : i === k ? "current" : "neutral")), ptrs: [{ i: k, label: "current", tone: "current" }] });
      });
      L.code(s, p, "current \u2190 head\nwhile current \u2260 NULL\n    visit current.data\n    current \u2190 current.next", { x: 8.3, y: 1.55, w: 4.43, h: 1.8, size: 15 });
      L.text(s, "After 30, current.next is NULL and the loop stops. n steps: O(n). There is no shortcut to the i-th node: reaching it takes i steps.", { x: 8.3, y: 3.6, w: 4.43, h: 1.6, fontSize: 16, color: C.ink2 });
    }, { min: 4 });

    D.slide("Insert at the front", (s, p, L) => {
      const st = [["1. Create the node: data 5, next = NULL"], ["2. newNode.next = head"], ["3. head = newNode"]];
      st.forEach((t, k) => {
        const y = 1.5 + k * 1.65;
        L.text(s, t[0], { x: M, y, w: 6, h: 0.4, fontSize: 16, bold: true });
        L.linkedList(s, p, [10, 20], { x: 5.4, y: y + 0.45, w: 1.25, gap: 0.55, headLabel: null });
        if (k < 2) { L.text(s, "head", { x: 5.4, y: y - 0.02, w: 0.8, h: 0.28, fontFace: F.mono, fontSize: 13, bold: true }); L.arrow(s, p, 5.75, y + 0.2, 5.75, y + 0.43, C.ink2); }
        box(s, p, 2.1, y + 0.45, 0.72, 0.6, 5, "current", 16);
        s.addShape(p.shapes.RECTANGLE, { x: 2.82, y: y + 0.45, w: 0.52, h: 0.6, fill: { color: C.white }, line: { color: C.line.neutral, width: 1 } });
        if (k === 0) L.line(s, p, 2.88, y + 0.99, 3.28, y + 0.51, C.ink3, 1);
        else L.arrow(s, p, 3.08, y + 0.75, 5.37, y + 0.75, C.tone.current, { width: 2.5 });
        if (k === 2) { L.text(s, "head", { x: M, y: y + 0.6, w: 0.9, h: 0.3, fontFace: F.mono, fontSize: 14, bold: true, align: "right" }); L.arrow(s, p, 1.55, y + 0.75, 2.07, y + 0.75, C.tone.current, { width: 2.5 }); }
      });
      L.callout(s, "Order matters: if head moved first, the only link to 10 would be lost. Two link changes, no shifting: O(1).", { x: 8.7, y: 1.5, w: 4.03, h: 2.2, fontSize: 16, fill: C.fill.current, lineColor: C.line.current });
    }, { min: 5, ask: "What goes wrong if we do step 3 before step 2? (The rest of the list is unreachable.)" });

    D.slide("Insert at the end", (s, p, L) => {
      L.linkedList(s, p, [10, 20, 30], { x: 1.9, y: 1.7, states: ["neutral", "neutral", "compare"], ptrs: [{ i: 2, label: "temp", tone: "compare" }] });
      box(s, p, 9.0, 1.7, 0.72, 0.6, 40, "current", 16);
      L.code(s, p, "node \u2190 new node(40)\nif head = NULL\n    head \u2190 node\nelse\n    temp \u2190 head\n    while temp.next \u2260 NULL\n        temp \u2190 temp.next\n    temp.next \u2190 node", { x: M, y: 3.35, w: 6.5, h: 3.0, size: 15 });
      L.bullets(s, ["Walk until temp.next is NULL: temp is then the last node.", "One link change, but the walk costs O(n).", "Keeping a tail pointer as well as head makes it O(1).", "Empty list is a special case: the new node becomes head."], { x: 7.5, y: 3.35, w: 5.23, h: 3.0, fontSize: 16, gap: 8 });
    }, { min: 4 });

    D.slide("Delete a value", (s, p, L) => {
      L.text(s, "Delete 20. We need the node before it, because that node's next must change.", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 18 });
      L.linkedList(s, p, [10, 20, 30], { x: 1.9, y: 2.35, states: ["compare", "removed", "neutral"], ptrs: [{ i: 0, label: "prev", tone: "compare" }, { i: 1, label: "target", tone: "removed" }] });
      L.linkedList(s, p, [10, 30], { x: 1.9, y: 4.25, states: ["compare", "neutral"], hl: [0] });
      L.text(s, "after prev.next \u2190 target.next and freeing the target", { x: 1.9, y: 5.0, w: 6, h: 0.35, fontSize: 14, color: C.ink3 });
      L.code(s, p, "if head.data = value\n    head \u2190 head.next\nelse\n    prev \u2190 head\n    while prev.next \u2260 NULL and\n          prev.next.data \u2260 value\n        prev \u2190 prev.next\n    if prev.next \u2260 NULL\n        prev.next \u2190 prev.next.next", { x: 8.3, y: 2.25, w: 4.43, h: 3.4, size: 13 });
      L.text(s, "Unlinking is O(1); finding the node is O(n). In C, free the node; in C++, delete it; Python frees it automatically.", { x: M, y: 5.85, w: 12, h: 0.6, fontSize: 16, color: C.ink2 });
    }, { min: 5, watch: "Forgetting the special case where the head itself is deleted." });

    D.code("Implementation \u00b7 C", "c", D.core("linked_list", "c", "node") + "\n\n" + D.core("linked_list", "c", "front"), ["p->data means: the data field of the node p points to.", "malloc asks for memory; free must give it back.", "insert_end and delete_value: appendix."], { min: 2 });
    D.code("Implementation \u00b7 C++", "cpp", D.core("linked_list", "cpp", "node") + "\n\n" + D.core("linked_list", "cpp", "front"), ["new and delete replace malloc and free.", "nullptr means \u201cpoints nowhere\u201d."], { min: 1 });
    D.code("Implementation \u00b7 Python", "python", D.core("linked_list", "python", "node") + "\n\n" + D.core("linked_list", "python", "front") + "\n\n" + D.core("linked_list", "python", "print"), ["node.next = head makes both names refer to the same node object.", "No free: unreachable nodes are reclaimed automatically."], { min: 1 });

    D.slide("Arrays versus linked lists", (s, p, L) => {
      L.table(s, [["Operation", "Array", "Singly linked list"], ["Access the i-th element", "O(1)", "O(n)"], ["Insert / delete at the front", "O(n)", "O(1)"], ["Insert at the end", "O(1) if there is room", "O(n); O(1) with a tail pointer"], ["Insert / delete in the middle", "O(n) shifting", "O(1) relinking after an O(n) walk"], ["Search", "O(n); O(log n) if sorted", "O(n)"], ["Memory", "one block, no overhead", "one link per node, scattered"]], { x: M, y: 1.5, w: W - 2 * M, colW: [4.0, 3.8, 4.33], monoCols: [], size: 16, rowH: 0.55, boldFirst: true });
      L.text(s, "Rule of thumb: need fast access by position \u2192 array. Many insertions and deletions at the front \u2192 linked list. Stacks and queues (next lecture) can use either.", { x: M, y: 5.6, w: 12, h: 0.8, fontSize: 17, color: C.ink2 });
    }, { min: 3 });
    mistakes(D, [
      ["Moving head before linking the new node", "The rest of the list is lost", "newNode.next \u2190 head first"],
      ["Reading current.next when current is NULL", "Crash (null dereference)", "Check current \u2260 NULL first"],
      ["Not handling deletion of the head", "prev logic never examines the first node", "Special-case head.data = value"],
      ["Forgetting free / delete (C, C++)", "Memory leak", "Free the unlinked node"],
      ["Expecting list[i] to be O(1)", "Must walk i links", "Use an array for random access"]
    ], { min: 3 });
    practice(D, ["Count the nodes in a linked list.", "Find the middle node in one pass (for 1 \u2192 2 \u2192 3 \u2192 4 \u2192 5, the answer is 3).", "Reverse a linked list in place: 1 \u2192 2 \u2192 3 becomes 3 \u2192 2 \u2192 1."], { min: 3, answer: "(a) Traverse and count. (b) Slow and fast pointers. (c) Walk once, pointing each node's next back at the previous node; save next first." });
    summary(D, ["A pointer stores an address; a Python reference names an object.", "A node holds data and a link; head reaches the list; NULL ends it.", "Insert at the front: link the new node, then move head. O(1).", "Deletion needs the previous node. Finding it is O(n).", "Arrays win at indexing; linked lists win at front insertion."], "Stacks and queues: LIFO and FIFO.", { min: 2 });
    D.section("Appendix");
    LANGS.forEach(([lg, nm]) => D.code(`Appendix \u00b7 insert at end and delete in ${nm}`, lg, D.core("linked_list", lg, "end") + "\n\n" + D.core("linked_list", lg, "delete"), null, { min: 0 }, "appendix"));
  }
};

/* =========================================================== Lecture 9 */
function stackPic(s, p, L, x, vals, cap, hlTop, labelText) {
  const base = 5.2, sh = 0.5, w = 1.6;
  L.line(s, p, x, base - cap * sh - 0.1, x, base, C.ink, 1.5); L.line(s, p, x, base, x + w, base, C.ink, 1.5); L.line(s, p, x + w, base, x + w, base - cap * sh - 0.1, C.ink, 1.5);
  vals.forEach((v, i) => box(s, p, x + 0.1, base - (i + 1) * sh + 0.04, w - 0.2, sh - 0.08, v, i === vals.length - 1 ? hlTop : "neutral", 15));
  L.text(s, labelText, { x: x - 0.4, y: base + 0.1, w: w + 0.8, h: 0.6, fontSize: 13, color: C.ink2, align: "center", fontFace: F.mono });
}
const L9 = {
  num: 9, title: "Stacks and Queues",
  practice: [
    { q: "Reverse a string using a stack.", a: "Push every character, then pop until empty, appending each popped character. LIFO reverses the order. O(n) time, O(n) space." },
    { q: "Evaluate the postfix expression 2 3 + 4 * using a stack.", a: "Push 2, push 3; '+' pops 3 and 2, pushes 5; push 4; '*' pops 4 and 5, pushes 20. Answer 20 (that is (2 + 3) × 4)." },
    { q: "Simulate a queue with capacity 3 (circular array): enqueue 1, 2, 3, dequeue, enqueue 4. What are front, rear and the contents?", a: "After 1, 2, 3: slots [1, 2, 3], front 0. Dequeue returns 1, front 1. Enqueue 4 goes to (1 + 2) mod 3 = 0: slots [4, 2, 3], front 1, count 3, so the rear is index 0. Queue order: 2, 3, 4." }
  ],
  build(D) {
    D.section("Lecture 9");
    D.title({ title: "Stacks and Queues", sub: "Two restricted lists: last in, first out; and first in, first out." }, { min: 1 });
    objectives(D, ["Explain LIFO and FIFO with examples.", "Use push, pop and peek; enqueue, dequeue and front.", "Implement a stack with an array and a queue with a circular array.", "Recognise problems that need a stack or a queue."], { min: 2 });

    D.slide("Two ways to wait", (s, p, L) => {
      L.label(s, "Stack: last in, first out (LIFO)", { x: M, y: 1.45, w: 6 });
      stackPic(s, p, L, 1.6, ["plate 1", "plate 2", "plate 3"], 5, "current", "add and remove at the top");
      L.text(s, "A pile of plates: you take the one you put down last. Undo works the same way.", { x: M, y: 6.0, w: 5.8, h: 0.7, fontSize: 16, color: C.ink2 });
      L.label(s, "Queue: first in, first out (FIFO)", { x: 6.93, y: 1.45, w: 6 });
      L.cells(s, p, ["A", "B", "C", "D"], { x: 7.6, y: 3.4, w: 0.9, h: 0.7, idx: false, states: ["compare", "neutral", "neutral", "current"] });
      L.text(s, "front: leaves first", { x: 7.1, y: 4.25, w: 2.0, h: 0.35, fontSize: 13, color: C.tone.compare });
      L.text(s, "rear: joins here", { x: 10.1, y: 4.25, w: 2.0, h: 0.35, fontSize: 13, color: C.tone.current });
      L.text(s, "A line at a counter: the person who arrived first is served first. Print jobs work the same way.", { x: 6.93, y: 6.0, w: 5.8, h: 0.7, fontSize: 16, color: C.ink2 });
    }, { min: 4, ask: "Is the browser's back button a stack or a queue? (Stack: the last page visited is the first one you go back to.)" });

    D.slide("Stack operations", (s, p, L) => {
      const st = [[[], "empty, top = \u22121"], [[10], "push 10"], [[10, 20], "push 20"], [[10, 20, 30], "push 30"], [[10, 20, 30], "peek \u2192 30"], [[10, 20], "pop \u2192 30"]];
      st.forEach((x, k) => stackPic(s, p, L, M + 0.25 + k * 2.05, x[0], 4, k === 4 ? "compare" : "current", x[1]));
      L.text(s, "push adds on top, pop removes the top and returns it, peek reads the top without removing it. All O(1).", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 18 });
      L.text(s, "pop or peek on an empty stack is an underflow; push on a full fixed-size stack is an overflow.", { x: M, y: 6.0, w: 12, h: 0.5, fontSize: 16, color: C.ink2 });
    }, { min: 4 });

    D.slide("A stack in an array", (s, p, L) => {
      L.cells(s, p, [10, 20, 30, "", ""], { x: M + 0.3, y: 2.1, w: 0.9, h: 0.7, states: ["neutral", "neutral", "current", "empty", "empty"], ptrs: [{ i: 2, label: "top = 2", tone: "current" }] });
      L.code(s, p, "PUSH(x)\n    if top = capacity \u2212 1: overflow\n    top \u2190 top + 1\n    S[top] \u2190 x\n\nPOP()\n    if top = \u22121: underflow\n    x \u2190 S[top]\n    top \u2190 top \u2212 1\n    return x", { x: 6.4, y: 1.5, w: 6.33, h: 4.2, size: 16 });
      L.bullets(s, ["top is the index of the top element.", "top = \u22121 means empty.", "Only top moves; nothing shifts. That is why every operation is O(1).", "C++ std::stack and a Python list do the same."], { x: M, y: 3.65, w: 5.4, h: 2.8, fontSize: 16, gap: 8 });
    }, { min: 4 });

    D.slide("Stack application: balanced brackets", (s, p, L) => {
      const str = "{[()]}"; const rows = [["read", "action", "stack after"]]; const st = [];
      for (const ch of str) { if ("([{".includes(ch)) { st.push(ch); rows.push([ch, "opening: push", st.join(" ")]); } else { st.pop(); rows.push([ch, "matches top: pop", st.join(" ") || "(empty)"]); } }
      L.table(s, rows, { x: M, y: 1.5, w: 6.6, colW: [1.1, 3.0, 2.5], monoCols: [0, 2], size: 16, rowH: 0.48 });
      L.bullets(s, ["Push every opening bracket.", "On a closing bracket the top must be its partner: pop it. Otherwise, or if the stack is empty, the string is unbalanced.", "At the end the stack must be empty.", "\u201c(]\u201d fails: ']' does not match '('."], { x: 7.6, y: 1.5, w: 5.13, h: 4.2, fontSize: 16, gap: 8 });
      L.text(s, "The most recent unmatched opening bracket must be closed first: that is exactly LIFO.", { x: M, y: 5.6, w: 12, h: 0.6, fontSize: 17, bold: true });
    }, { min: 5, say: "This is a classic OA question. Let students trace '([)]' themselves: it fails at ')'." });

    D.slide("Queue operations", (s, p, L) => {
      const st = [[[], "empty"], [[10], "enqueue 10"], [[10, 20], "enqueue 20"], [[10, 20, 30], "enqueue 30"], [[10, 20, 30], "front \u2192 10"], [[20, 30], "dequeue \u2192 10"]];
      st.forEach((x, k) => {
        const y = 1.5 + k * 0.82;
        L.text(s, x[1], { x: M, y: y + 0.1, w: 2.4, h: 0.4, fontFace: F.mono, fontSize: 14 });
        if (x[0].length) L.cells(s, p, x[0], { x: 3.2, y, w: 0.75, h: 0.55, idx: false, states: x[0].map((_, i) => (k === 4 && i === 0 ? "compare" : (k >= 1 && k <= 3 && i === x[0].length - 1) ? "current" : "neutral")) });
        else L.text(s, "(empty)", { x: 3.2, y: y + 0.1, w: 2, h: 0.4, fontSize: 14, color: C.ink3 });
      });
      L.bullets(s, ["enqueue adds at the rear.", "dequeue removes from the front and returns it.", "front (or peek) reads the front without removing it.", "All O(1) with the right implementation."], { x: 7.3, y: 1.6, w: 5.43, h: 3.5, fontSize: 17, gap: 8 });
    }, { min: 4 });

    D.slide("Why a plain array makes a slow queue", (s, p, L) => {
      L.cells(s, p, [10, 20, 30, 40], { x: M + 0.3, y: 1.9, idx: true, states: ["removed", "neutral", "neutral", "neutral"] });
      L.text(s, "dequeue by shifting everyone left: O(n)", { x: 4.2, y: 2.0, w: 5, h: 0.4, fontSize: 16, color: C.tone.removed });
      L.cells(s, p, ["", 20, 30, 40], { x: M + 0.3, y: 3.4, idx: true, states: ["empty", "neutral", "neutral", "neutral"], ptrs: [{ i: 1, label: "front", tone: "compare" }] });
      L.text(s, "dequeue by moving a front index instead: O(1)", { x: 4.2, y: 3.5, w: 5.5, h: 0.4, fontSize: 16, color: C.tone.done });
      L.callout(s, "But then the free slots pile up at the start and the rear hits the end of the array. The fix: let indices wrap around to 0. That is a circular queue.", { x: M, y: 5.0, w: W - 2 * M, h: 1.0, fontSize: 17 });
      L.callout(s, "Python: list.pop(0) shifts every element, O(n). Use collections.deque.", { x: 9.6, y: 1.9, w: 3.13, h: 1.6, fontSize: 15, fill: C.fill.removed, lineColor: C.line.removed });
    }, { min: 3 });

    D.slide("Circular queue: dry run (capacity 4)", (s, p, L) => {
      const cap = 4, a = Array(cap).fill(""); let front = 0, count = 0; const rows = [["operation", "slots 0..3", "front", "count"]];
      const ops = [["enqueue", 10], ["enqueue", 20], ["enqueue", 30], ["dequeue"], ["enqueue", 40], ["enqueue", 50], ["enqueue", 60]];
      for (const op of ops) {
        let label;
        if (op[0] === "enqueue") { if (count === cap) label = `enqueue ${op[1]}: full`; else { const r2 = (front + count) % cap; a[r2] = op[1]; count++; label = `enqueue ${op[1]} \u2192 slot ${r2}`; } }
        else { label = `dequeue \u2192 ${a[front]}`; a[front] = ""; front = (front + 1) % cap; count--; }
        rows.push([label, "[" + a.map((x) => (x === "" ? "\u00b7" : x)).join(", ") + "]", String(front), String(count)]);
      }
      L.table(s, rows, { x: M, y: 1.5, w: 8.4, colW: [3.4, 2.9, 1.0, 1.1], monoCols: [0, 1, 2, 3], size: 15, rowH: 0.47 });
      L.code(s, p, "rear \u2190 (front + count) mod capacity", { x: 9.3, y: 1.5, w: 3.43, h: 0.7, size: 13 });
      L.bullets(s, ["50 wraps around to slot 0.", "count separates empty (0) from full (capacity).", "This is code/c/queue.c, which prints the same steps."], { x: 9.3, y: 2.45, w: 3.43, h: 3.4, fontSize: 15, gap: 8 });
    }, { min: 5, say: "Trace the wrap-around carefully: it is the only tricky part." });

    D.code("Implementation \u00b7 stack in C", "c", D.core("stack", "c"), ["Fixed array of 5 slots plus an index top.", "Checks for overflow and underflow."], { min: 2 });
    D.code("Implementation \u00b7 queue in C", "c", D.core("queue", "c"), ["Circular array: front and count; rear is computed.", "% wraps the index."], { min: 2 });
    D.code("Implementation \u00b7 C++", "cpp", "// stack\n" + D.core("stack", "cpp") + "\n\n// queue: same pattern with std::queue\n// q.push(x) enqueues, q.front() reads, q.pop() dequeues", ["std::stack's pop() returns nothing: read top() first.", "Calling top() or pop() on an empty stack is undefined behaviour, so check empty()."], { min: 1 });
    D.code("Implementation \u00b7 Python", "python", "# stack: a list\n" + D.core("stack", "python") + "\n\n# queue: collections.deque\n# queue.append(x), queue.popleft(), queue[0]", ["append and pop at the end of a list are O(1).", "deque.popleft() is O(1); list.pop(0) is O(n)."], { min: 1 });

    D.slide("Costs and uses", (s, p, L) => {
      L.table(s, [["", "Stack", "Queue"], ["Add", "push: O(1)", "enqueue: O(1)"], ["Remove", "pop: O(1)", "dequeue: O(1)"], ["Read next", "peek/top: O(1)", "front: O(1)"], ["Order", "LIFO", "FIFO"], ["Used for", "undo, brackets, function calls, reversing", "print jobs, request handling, buffers, breadth-first search"]], { x: M, y: 1.5, w: W - 2 * M, colW: [2.4, 4.5, 5.23], size: 16, rowH: 0.58, boldFirst: true });
      L.text(s, "Both can also be built on a linked list: push/pop at the head for a stack; insert at the tail and remove at the head for a queue.", { x: M, y: 5.3, w: 12, h: 0.8, fontSize: 17, color: C.ink2 });
    }, { min: 2 });
    mistakes(D, [
      ["pop or peek without checking empty", "Underflow: crash or garbage", "Check isEmpty() first"],
      ["int x = st.pop(); in C++", "std::stack::pop returns void", "x = st.top(); st.pop();"],
      ["list.pop(0) as dequeue in Python", "Shifts every element: O(n)", "collections.deque"],
      ["Circular queue: front = rear means\u2026?", "Could be empty or full", "Keep a count"],
      ["Using a stack where order of arrival matters", "LIFO reverses the order", "Use a queue"]
    ], { min: 3 });
    practice(D, ["Reverse a string using a stack.", "Evaluate the postfix expression  2 3 + 4 *  using a stack.", "Simulate a circular queue with capacity 3: enqueue 1, 2, 3, dequeue, enqueue 4. Give the slots, front and the queue order."], { min: 3, answer: "(a) Push all, pop all. (b) 20. (c) Slots [4, 2, 3], front 1, order 2, 3, 4." });
    summary(D, ["Stack: LIFO. push, pop and peek at the top, all O(1).", "Queue: FIFO. enqueue at the rear, dequeue at the front, all O(1).", "Array stack: an index top. Array queue: a circular buffer.", "Check for empty before removing.", "Stacks match brackets and run recursion; queues schedule work."], "Trees, traversals and problem solving.", { min: 2 });
  }
};

/* =========================================================== Lecture 10 */
const BST = { 50: [6.4, 1.75], 30: [4.4, 2.75], 70: [8.4, 2.75], 20: [3.3, 3.75], 40: [5.5, 3.75], 60: [7.3, 3.75], 80: [9.5, 3.75] };
const BST_E = [[50, 30], [50, 70], [30, 20], [30, 40], [70, 60], [70, 80]];
function drawBst(s, p, L, st, o) {
  o = o || {};
  const pos = Object.assign({}, BST, o.extra || {});
  BST_E.concat(o.extraEdges || []).forEach(([a, b]) => L.line(s, p, pos[a][0], pos[a][1], pos[b][0], pos[b][1], (o.hl || []).some(([x, y]) => x === a && y === b) ? C.tone.current : C.ink3, (o.hl || []).some(([x, y]) => x === a && y === b) ? 2.5 : 1.25));
  Object.keys(pos).forEach((k) => L.node(s, p, pos[k][0], pos[k][1], 0.33, k, (st && st[k]) || "neutral", 15));
  (o.badges || []).forEach(([k, t]) => box(s, p, pos[k][0] + 0.25, pos[k][1] - 0.55, 0.32, 0.3, t, "white", 11));
}
const L10 = {
  num: 10, title: "Trees, Traversals and Problem-Solving",
  practice: [
    { q: "Count the leaves of a binary tree.", a: "leaves(node): if node = null return 0; if node.left = null and node.right = null return 1; return leaves(node.left) + leaves(node.right). O(n)." },
    { q: "Find the smallest value in a BST.", a: "Start at the root and keep going left until the left child is null; that node holds the minimum. O(h)." },
    { q: "Return the k-th smallest value in a BST.", a: "Inorder traversal visits values in sorted order; stop at the k-th visit. O(h + k) with an early stop, O(n) in the simple version." }
  ],
  build(D) {
    D.section("Lecture 10");
    D.title({ title: "Trees, Traversals and Problem-Solving", sub: "Hierarchical data, binary search trees, three traversals, and a method for unfamiliar problems." }, { min: 1 });
    objectives(D, ["Use tree vocabulary: root, parent, child, leaf, subtree, depth, height.", "Search and insert in a binary search tree.", "Produce inorder, preorder and postorder traversals.", "Apply an eight-step method to an OA-style problem."], { min: 1 });

    D.slide("Why trees", (s, p, L) => {
      const n = [["/", 6.4, 1.7], ["home", 4.4, 2.7], ["etc", 8.4, 2.7], ["notes.txt", 3.3, 3.7], ["code", 5.5, 3.7], ["hosts", 8.4, 3.7]];
      [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]].forEach(([a, b]) => L.line(s, p, n[a][1], n[a][2] + 0.25, n[b][1], n[b][2] - 0.25, C.ink3, 1.25));
      n.forEach((x, i) => box(s, p, x[1] - 0.75, x[2] - 0.25, 1.5, 0.5, x[0], i === 0 ? "current" : [3, 5].includes(i) ? "done" : "neutral", 13));
      L.bullets(s, ["Some data is naturally hierarchical: folders, organisation charts, the structure of an HTML page.", "Arrays and linked lists are linear: one element after another.", "A binary search tree keeps data sorted and supports search and insertion in O(log n) when it is balanced."], { x: M, y: 4.5, w: 11.8, h: 2.0, fontSize: 17, gap: 6 });
    }, { min: 3 });

    D.slide("Tree vocabulary", (s, p, L) => {
      const T = { A: [4.1, 1.75, "current"], B: [2.4, 2.75, "compare"], C: [5.8, 2.75, "neutral"], D: [1.5, 3.75, "done"], E: [3.3, 3.75, "neutral"], F: [5.0, 3.75, "done"], G: [6.6, 3.75, "done"], H: [3.8, 4.75, "done"] };
      [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"], ["C", "G"], ["E", "H"]].forEach(([a, b]) => L.line(s, p, T[a][0], T[a][1], T[b][0], T[b][1], C.ink3, 1.25));
      Object.keys(T).forEach((k) => L.node(s, p, T[k][0], T[k][1], 0.32, k, T[k][2], 15));
      L.table(s, [["Term", "Meaning", "Here"], ["root", "the only node with no parent", "A"], ["parent / child", "B is the parent of D and E", "B \u2192 D, E"], ["leaf", "a node with no children", "D, H, F, G"], ["subtree", "a node and all its descendants", "B, D, E, H"], ["depth", "edges from the root to the node", "H: 3"], ["height", "edges on the longest path down to a leaf", "tree: 3"]], { x: 7.5, y: 1.5, w: 5.23, colW: [1.45, 2.6, 1.18], size: 13, rowH: 0.5 });
      L.text(s, "Binary tree: every node has at most two children, called left and right.", { x: M, y: 5.6, w: 6.6, h: 0.8, fontSize: 17 });
    }, { min: 4, say: "Depth and height are counted in edges here (root depth 0, leaf height 0). Mention that some books count nodes." });

    D.slide("The binary search tree property", (s, p, L) => {
      drawBst(s, p, L, { 50: "current", 30: "compare", 20: "compare", 40: "compare", 70: "done", 60: "done", 80: "done" });
      L.text(s, "At every node: every value in the left subtree is smaller, every value in the right subtree is larger.", { x: M, y: 4.5, w: 12, h: 0.6, fontSize: 19 });
      L.text(s, "Left of 50 (blue): 20, 30, 40, all smaller.  Right of 50 (green): 60, 70, 80, all larger. The same holds at 30 and at 70.", { x: M, y: 5.15, w: 12, h: 0.8, fontSize: 16, color: C.ink2 });
      L.text(s, "Built by inserting 50, 30, 70, 20, 40, 60, 80.", { x: 9.9, y: 1.7, w: 2.83, h: 0.8, fontSize: 14, color: C.ink3 });
    }, { min: 3, watch: "Checking the rule only for a node's direct children. It must hold for whole subtrees." });

    D.slide("Search: one comparison per level", (s, p, L) => {
      drawBst(s, p, L, { 50: "compare", 70: "compare", 60: "done" }, { hl: [[50, 70], [70, 60]] });
      L.bullets(s, ["Search 60: 60 > 50 go right; 60 < 70 go left; found. 3 comparisons.", "Search 65: 65 > 50 right; 65 < 70 left; 65 > 60 right: empty, so not found.", "Each comparison discards a whole subtree, like binary search on an array."], { x: M, y: 4.5, w: 11.8, h: 1.9, fontSize: 17, gap: 6 });
    }, { min: 4 });

    D.slide("Insertion: search, then attach", (s, p, L) => {
      drawBst(s, p, L, { 50: "compare", 30: "compare", 40: "compare", 45: "done" }, { extra: { 45: [6.3, 4.75] }, extraEdges: [[40, 45]], hl: [[50, 30], [30, 40], [40, 45]] });
      L.code(s, p, "INSERT(node, x)\n    if node = null: return new node(x)\n    if x < node.value\n        node.left \u2190 INSERT(node.left, x)\n    else if x > node.value\n        node.right \u2190 INSERT(node.right, x)\n    return node", { x: 8.0, y: 4.3, w: 4.73, h: 2.4, size: 13 });
      L.text(s, "Insert 45: 45 < 50 left, 45 > 30 right, 45 > 40 right: empty spot, attach 45 there.", { x: M, y: 5.3, w: 7.2, h: 0.9, fontSize: 16 });
    }, { min: 4 });

    D.slide("Three traversals", (s, p, L) => {
      drawBst(s, p, L, {});
      L.table(s, [["Traversal", "Order at every node", "Result"], ["Inorder", "left, node, right", "20 30 40 50 60 70 80"], ["Preorder", "node, left, right", "50 30 20 40 70 60 80"], ["Postorder", "left, right, node", "20 40 30 60 80 70 50"]], { x: M, y: 4.5, w: W - 2 * M, colW: [2.2, 4.3, 5.63], monoCols: [2], size: 16, rowH: 0.48 });
      L.text(s, "Inorder of a BST is always sorted.", { x: 9.9, y: 1.7, w: 2.83, h: 1.0, fontSize: 15, color: C.tone.done, bold: true });
    }, { min: 5, say: "Derive preorder together, then let students do postorder. These results come from running code/*/bst.*.", ask: "Which traversal would you use to delete every node safely? (Postorder: children before the parent.)" });

    D.slide("Inorder, step by step", (s, p, L) => {
      const order = [20, 30, 40, 50, 60, 70, 80];
      const st = {}; order.forEach((k) => (st[k] = "done"));
      drawBst(s, p, L, st, { badges: order.map((k, i) => [k, String(i + 1)]) });
      L.code(s, p, "INORDER(node)\n    if node = null: return\n    INORDER(node.left)\n    visit node\n    INORDER(node.right)", { x: M, y: 4.4, w: 5.6, h: 2.0, size: 15 });
      L.text(s, "Numbers show the visit order. 50 waits until its whole left subtree (20, 30, 40) is done. O(n) time; O(h) stack space for the recursion.", { x: 6.6, y: 4.5, w: 6.13, h: 1.6, fontSize: 16, color: C.ink2 });
    }, { min: 3 });

    D.slide("Balanced versus unbalanced", (s, p, L) => {
      drawBst(s, p, L, {});
      L.text(s, "inserted 50, 30, 70, 20, 40, 60, 80: height 2", { x: 2.3, y: 4.3, w: 8, h: 0.35, fontSize: 13, color: C.ink3 });
      const ch = [10, 20, 30, 40, 50];
      ch.forEach((v, i) => { const x = 10.5 + i * 0.45, y = 1.6 + i * 0.6; if (i) L.line(s, p, x - 0.45, y - 0.6, x, y, C.ink3, 1.25); L.node(s, p, x, y, 0.25, v, i === 4 ? "removed" : "neutral", 11); });
      L.text(s, "inserted in sorted order: a chain, height 4", { x: 9.6, y: 4.55, w: 3.13, h: 0.6, fontSize: 13, color: C.ink3 });
      L.table(s, [["", "Balanced", "Chain (worst case)"], ["Height", "about log\u2082 n", "n \u2212 1"], ["Search / insert", "O(log n)", "O(n)"]], { x: M, y: 5.2, w: 8.5, colW: [2.5, 3.0, 3.0], monoCols: [1, 2], size: 15, rowH: 0.42 });
      L.text(s, "Self-balancing trees (AVL, red-black) keep the height small. They are beyond this course.", { x: 9.3, y: 5.3, w: 3.43, h: 1.0, fontSize: 13, color: C.ink2 });
    }, { min: 3 });

    const side = ["insert returns the root so the caller can link a new node.", "search walks one path: O(h).", "Traversals: appendix."];
    D.code("Implementation \u00b7 C", "c", D.core("bst", "c", "insert") + "\n\n" + D.core("bst", "c", "search"), side, { min: 1 });
    D.code("Implementation \u00b7 C++", "cpp", D.core("bst", "cpp", "insert") + "\n\n" + D.core("bst", "cpp", "search"), side, { min: 1 });
    D.code("Implementation \u00b7 Python", "python", D.core("bst", "python", "insert") + "\n\n" + D.core("bst", "python", "search"), side, { min: 1 });

    D.slide("Course revision", (s, p, L) => {
      L.table(s, [["Lecture", "Idea to remember", "Key cost"], ["1  Complexity", "count how steps grow with n", "O(1) < log n < n < n log n < n\u00b2"], ["2  Arrays, strings", "index arithmetic; two pointers", "access O(1), insert O(n)"], ["3  Hashing", "compute the bucket; look up instead of searching", "O(1) average"], ["4  Searching", "halve a sorted range", "O(log n)"], ["5  Simple sorts", "bubble, select, insert", "O(n\u00b2)"], ["6  Merge sort", "divide, conquer, merge", "O(n log n), O(n) space"], ["7  Recursion", "base case, call stack; choose/explore/un-choose", "O(depth) stack"], ["8  Linked lists", "relink instead of shifting", "front insert O(1), access O(n)"], ["9  Stacks, queues", "LIFO and FIFO", "all operations O(1)"], ["10 Trees", "BST property; traversals", "O(h)"]], { x: M, y: 1.4, w: W - 2 * M, colW: [2.6, 5.5, 4.03], size: 13, rowH: 0.43 });
    }, { min: 4 });

    D.slide("A method for unfamiliar problems", (s, p, L) => {
      const st = ["Understand the problem", "Identify input and output", "Work a small example", "Find a basic approach", "Improve the approach", "Identify the data structure", "Analyse complexity", "Test edge cases"];
      st.forEach((t, i) => {
        const col = i < 4 ? 0 : 1, row = i % 4, x = M + col * 6.2, y = 1.55 + row * 1.15;
        L.text(s, String(i + 1), { x, y, w: 0.6, h: 0.6, fontFace: F.head, fontSize: 28, bold: true, color: C.accent });
        L.text(s, t, { x: x + 0.7, y: y + 0.1, w: 5.2, h: 0.5, fontSize: 20 });
        L.line(s, p, x, y + 0.85, x + 5.8, y + 0.85, C.rule, 0.75);
      });
      L.text(s, "Say each step out loud in an interview. A correct basic approach with its complexity already earns credit.", { x: M, y: 6.25, w: 12, h: 0.5, fontSize: 16, color: C.ink2 });
    }, { min: 2 });

    D.slide("OA walkthrough: first non-repeating character", (s, p, L) => {
      L.text(s, "Given a lowercase string s, return the index of the first character that appears exactly once, or \u22121.", { x: M, y: 1.4, w: 12, h: 0.5, fontSize: 18 });
      L.cells(s, p, ["s", "w", "i", "s", "s"], { x: M, y: 2.35, w: 0.7, h: 0.6, states: ["neutral", "done", "neutral", "neutral", "neutral"] });
      L.text(s, "counts: s 3, w 1, i 1  \u2192  answer 1", { x: M, y: 3.15, w: 5, h: 0.4, fontFace: F.mono, fontSize: 15 });
      L.label(s, "Basic: recount each character", { x: M, y: 3.75, w: 5 });
      L.code(s, p, "for i \u2190 0 to n \u2212 1\n    count s[i] by scanning s\n    if count = 1: return i\nreturn \u22121            \u25b7 O(n\u00b2)", { x: M, y: 4.1, w: 5.6, h: 1.85, size: 14 });
      L.label(s, "Improved: count once, then scan", { x: 6.6, y: 1.95 + 0.4, w: 5 });
      L.code(s, p, "count \u2190 26 zeros\nfor ch in s: count[ch] += 1\nfor i \u2190 0 to n \u2212 1\n    if count[s[i]] = 1: return i\nreturn \u22121            \u25b7 O(n)", { x: 6.6, y: 2.7, w: 6.13, h: 2.0, size: 14 });
      L.text(s, "Data structure: a frequency table (Lecture 3). Time O(n), extra space O(1) for 26 letters. Edge cases: \"aabb\" \u2192 \u22121, \"z\" \u2192 0, \"aabbc\" \u2192 4.", { x: 6.6, y: 4.9, w: 6.13, h: 1.2, fontSize: 15, color: C.ink2 });
    }, { min: 6, say: "Run the eight steps on this problem with the class. The full write-up, with code in all three languages, is in the Visual Lab (A method for solving problems) and code/*/first_unique.*." });

    practice(D, ["Count the leaves of a binary tree.", "Find the smallest value in a BST.", "Return the k-th smallest value in a BST."], { min: 3, answer: "(a) Recursively: null 0, leaf 1, otherwise left + right. (b) Go left until the left child is null. (c) Inorder traversal, stop at the k-th visit." });
    D.slide("Where to go next", (s, p, L) => {
      L.bullets(s, [["Practise:", "two or three problems a day on the topics from this course, writing the complexity every time."], ["Next topics:", "heaps and priority queues, graphs (BFS and DFS), greedy algorithms, dynamic programming."], ["Revise:", "the Visual Lab on the course website, and the code reference with C, C++ and Python."], ["Habit:", "intuition, small example, brute force, improve, analyse, test. In that order."]], { x: M, y: 1.5, w: 11.8, h: 4.2, fontSize: 20, gap: 16 });
      L.callout(s, "This course is a foundation, not a complete placement programme. The ideas here make the next topics much easier to learn.", { x: M, y: 5.6, w: W - 2 * M, h: 0.8, fontSize: 17 });
    }, { min: 2, say: "Thank the class. Point them to the anonymous survey on the website if it is open." });
    D.section("Appendix");
    LANGS.forEach(([lg, nm]) => D.code(`Appendix \u00b7 traversals in ${nm}`, lg, D.core("bst", lg, "traversals"), null, { min: 0 }, "appendix"));
  }
};

module.exports = [L6, L7, L8, L9, L10];
