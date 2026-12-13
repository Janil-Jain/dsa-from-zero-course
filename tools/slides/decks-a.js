// Lectures 1-5. Each slide: D.slide(title, draw, notes). notes.min is the
// planned time in minutes; the build warns if a lecture plans more than 60.
"use strict";
const S = require("./sim");
const { C, F, W, M } = require("./lib");

const SORT_EX = [5, 2, 8, 1, 9, 3];
const SEARCH_EX = [3, 8, 12, 17, 23, 31, 38, 45, 52];
const R = W - M; // right edge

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
    L.callout(s, [{ text: "Next lecture\n", options: { bold: true, fontSize: 14, color: C.ink3 } }, { text: next, options: { fontSize: 18 } }], { x: 8.75, y: 1.55, w: 3.98, h: 2.1 });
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
function arrRow(s, p, L, vals, x, y, states, o) { return L.cells(s, p, vals, Object.assign({ x, y, states, idx: false, w: 0.6, h: 0.5, gap: 0.06, size: 16 }, o || {})); }

/* =========================================================== Lecture 1 */
const L1 = {
  num: 1, title: "Introduction to DSA and Complexity Analysis",
  practice: [
    { q: "for i in 0..n-1: for j in 0..n-1: for k in 0..n-1: count += 1", a: "Three nested loops of n each: n³ steps, O(n³). Space O(1)." },
    { q: "i = 1; while i < n: i = i * 3", a: "i takes the values 1, 3, 9, 27, ..., so the loop runs about log₃ n times: O(log n). The base of the logarithm does not matter in Big-O." },
    { q: "for i in 0..n-1: print(i);  then  for j in 0..99: print(j)", a: "n + 100 steps. The second loop is a constant 100, so the total is O(n)." }
  ],
  build(D) {
    D.section("Lecture 1");
    D.title({ title: "Introduction to DSA and Complexity Analysis", sub: "What data structures and algorithms are, and how to measure the cost of an algorithm before you run it." },
      { min: 1, say: "Introduce yourself and the course: ten one-hour lectures, intuition first, then pseudocode, then C, C++ and Python. Mention the website's Visual Lab for revision." });
    objectives(D, ["Say what a data structure and an algorithm are.", "Compare two correct solutions by counting their steps.", "Read and use Big-O: O(1), O(log n), O(n), O(n log n), O(n²).", "Tell time complexity apart from running time, and from space complexity."],
      { min: 2, say: "Read the four goals. Tell students that by the end they should be able to look at a loop and say how its work grows." });

    D.slide("Data structures and algorithms", (s, p, L) => {
      L.label(s, "Data structure", { x: M, y: 1.45, w: 5 });
      L.text(s, "A way of organising data so that the operations we need are efficient.", { x: M, y: 1.8, w: 5.6, h: 0.9, fontSize: 20 });
      L.cells(s, p, [7, 3, 9, 1, 5], { x: M + 0.2, y: 3.15, idx: true });
      L.text(s, "An array: elements in numbered slots. Reading slot 2 is instant; inserting at the front means shifting everything.", { x: M, y: 4.05, w: 5.6, h: 0.9, fontSize: 15, color: C.ink2 });
      L.line(s, p, 6.65, 1.5, 6.65, 6.4, C.rule, 0.75);
      L.label(s, "Algorithm", { x: 7.0, y: 1.45, w: 5 });
      L.text(s, "A finite sequence of clear steps that solves a problem for every valid input.", { x: 7.0, y: 1.8, w: 5.7, h: 0.9, fontSize: 20 });
      L.flow(s, p, ["Input", "Steps", "Output"], { x: 7.0, y: 3.1, w: 5.7, h: 0.75, size: 16 });
      L.text(s, "Example: “find the largest number”. Keep a running maximum, compare it with each element, print it at the end.", { x: 7.0, y: 4.05, w: 5.7, h: 0.9, fontSize: 15, color: C.ink2 });
      L.callout(s, "Programs = data structures + algorithms. The structure decides which operations are cheap; the algorithm uses them.", { x: M, y: 5.45, w: W - 2 * M, h: 0.8, fontSize: 17 });
    }, { min: 5, say: "Define both terms with the examples. Stress that a data structure is chosen for the operations you need, not for itself.", ask: "Where have you used a data structure without calling it that? (A list of contacts, a queue at the mess, folders on your laptop.)" });

    D.slide("Why the choice matters", (s, p, L) => {
      L.text(s, "Find one roll number among 1,000,000 records sorted by roll number.", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 20 });
      [["Approach A", "Check the records one by one from the start.", "1,000,000", "checks in the worst case"], ["Approach B", "Open the middle record. Discard the half that cannot contain the number. Repeat.", "20", "checks in the worst case"]].forEach((c, i) => {
        const x = M + i * 6.2;
        L.label(s, c[0], { x, y: 2.3, w: 5 });
        L.text(s, c[1], { x, y: 2.65, w: 5.6, h: 0.9, fontSize: 17, color: C.ink2 });
        L.text(s, c[2], { x, y: 3.6, w: 5.6, h: 1.1, fontFace: F.head, fontSize: 60, bold: true, color: i ? C.tone.done : C.accent });
        L.text(s, c[3], { x, y: 4.75, w: 5.6, h: 0.4, fontSize: 16, color: C.ink3 });
      });
      L.callout(s, "Both are correct. B needs the data to be sorted, and in return does 50,000 times less work. Lecture 4 builds approach B: binary search.", { x: M, y: 5.5, w: W - 2 * M, h: 0.8, fontSize: 17 });
    }, { min: 4, say: "Make the numbers concrete: at a million checks per second A takes a second, B takes microseconds. The gap grows as data grows.", ask: "Why does B need sorted data? (Discarding half only works if we know which side the number is on.)" });

    D.slide("How we approach a problem", (s, p, L) => {
      L.flow(s, p, ["Understand the problem", "Write a correct simple solution", "Count its cost", "Improve it", "Test edge cases"], { x: M, y: 1.7, w: W - 2 * M, h: 1.2, size: 16 });
      L.bullets(s, [
        ["Correct first:", "a slow correct answer can be improved; a fast wrong one cannot."],
        ["Brute force is a starting point:", "try every possibility, then look for repeated or unnecessary work."],
        ["Measure before improving:", "complexity analysis tells us whether an improvement matters."]
      ], { x: M, y: 3.45, w: 11.5, h: 2.6, fontSize: 19, gap: 14 });
    }, { min: 3, say: "This is the shape of every lecture and of the problem-solving method in Lecture 10.", watch: "Students who want the clever solution immediately. Insist on a correct simple version first." });

    D.slide("Counting steps", (s, p, L) => {
      L.table(s, [
        ["Code pattern", "Steps for input size n", "Grows like"],
        [{ text: "x = arr[5]" }, "1, whatever n is", "constant"],
        [{ text: "for i in 1..n: total += i" }, "n", "linear"],
        [{ text: "for i in 1..n: for j in 1..n: count += 1" }, "n × n = n²", "quadratic"],
        [{ text: "while n > 1: n = n / 2" }, "about log₂ n", "logarithmic"],
        [{ text: "loop 1..n, then another loop 1..n" }, "n + n = 2n", "linear"]
      ], { x: M, y: 1.5, w: W - 2 * M, colW: [6.1, 3.3, 2.73], monoCols: [0], size: 16, rowH: 0.62 });
      L.callout(s, "We count basic operations (a comparison, an assignment, an addition) as one step each, and ask how the count grows with n.", { x: M, y: 5.6, w: W - 2 * M, h: 0.75, fontSize: 16 });
    }, { min: 5, say: "Go row by row. For the halving loop, write 16, 8, 4, 2, 1 on the board: 4 halvings for 16. log₂ n is 'how many times can I halve n'. Contrast nested (multiply) with consecutive (add) loops.", ask: "How many times does the halving loop run for n = 1024? (10.)", watch: "Students who think two loops always mean n²." });

    D.slide("Big-O keeps only how the cost grows", (s, p, L) => {
      L.text(s, "Suppose an algorithm takes  f(n) = 3n² + 5n + 2  steps.", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 20 });
      const rows = [["n", "3n²", "5n", "2", "share of 3n²"]];
      [10, 100, 1000].forEach((n) => { const a = 3 * n * n, b = 5 * n, t = a + b + 2; rows.push([n.toLocaleString("en-US"), a.toLocaleString("en-US"), b.toLocaleString("en-US"), "2", (100 * a / t).toFixed(1) + "%"]); });
      L.table(s, rows, { x: M, y: 2.15, w: 7.2, colW: [1.2, 1.8, 1.3, 0.8, 2.1], monoCols: [0, 1, 2, 3, 4], size: 16, align: ["right", "right", "right", "right", "right"] });
      L.label(s, "Rules", { x: 8.3, y: 2.15, w: 4 });
      L.bullets(s, [["Keep the fastest-growing term:", "3n² + 5n + 2 → 3n²"], ["Drop constant factors:", "3n² → n²"], ["Result:", "f(n) is O(n²)"]], { x: 8.3, y: 2.55, w: 4.4, h: 2.6, fontSize: 17, gap: 12 });
      L.callout(s, "O(g(n)) is an upper bound on growth: for large enough n, the cost is at most a constant times g(n). We usually state it for the worst case.", { x: M, y: 5.35, w: W - 2 * M, h: 0.85, fontSize: 16 });
    }, { min: 5, say: "The table shows why lower terms stop mattering. Constants are dropped because they depend on the machine and language, not on the algorithm.", ask: "What is the Big-O of 100n + 5000? (O(n).) Of n²/2? (O(n²).)", watch: "Treating Big-O as an exact step count." });

    D.slide("Five growth rates you will meet", (s, p, L) => {
      const ns = Array.from({ length: 24 }, (_, i) => i + 1);
      const ser = [["O(1)", () => 1], ["O(log n)", (n) => Math.log2(n)], ["O(n)", (n) => n], ["O(n log n)", (n) => n * Math.log2(n)], ["O(n²)", (n) => n * n]]
        .map(([name, f]) => ({ name, labels: ns.map(String), values: ns.map((n) => +f(n).toFixed(2)) }));
      s.addChart(p.charts.LINE, ser, {
        x: M, y: 1.4, w: 7.6, h: 5.1, chartColors: ["2B7346", "2C62A0", "A86F0C", "B13D1B", "1C1C1A"], lineSize: 2.5, lineDataSymbol: "none",
        valAxisMaxVal: 100, valAxisMinVal: 0, valAxisMajorUnit: 25, showLegend: true, legendPos: "b", legendFontSize: 12, legendFontFace: "+mn-lt",
        catAxisLabelColor: C.ink3, valAxisLabelColor: C.ink3, catAxisLabelFontSize: 11, valAxisLabelFontSize: 11, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt",
        valGridLine: { color: "E2E0D8", size: 0.5 }, catGridLine: { style: "none" }, showTitle: true, title: "Steps as n grows from 1 to 24", titleFontSize: 13, titleColor: C.ink2, titleFontFace: "+mn-lt",
        showCatAxisTitle: true, catAxisTitle: "input size n", catAxisTitleFontSize: 11, catAxisTitleColor: C.ink3, showValAxisTitle: true, valAxisTitle: "steps", valAxisTitleFontSize: 11, valAxisTitleColor: C.ink3
      });
      L.table(s, [["Growth", "Typical example"], ["O(1)", "array access arr[i]"], ["O(log n)", "binary search"], ["O(n)", "linear search, one loop"], ["O(n log n)", "merge sort"], ["O(n²)", "two nested loops, bubble sort"]], { x: 8.5, y: 1.55, w: 4.23, colW: [1.4, 2.83], monoCols: [0], size: 14, rowH: 0.5 });
      L.text(s, "The chart is cut at 100 steps: n² leaves it at n = 10, while log n is still below 5 at n = 24.", { x: 8.5, y: 4.85, w: 4.2, h: 1.2, fontSize: 14, color: C.ink3 });
    }, { min: 5, say: "Walk through the curves from flattest to steepest and attach an example to each; every example is a later lecture. The website's Visual Lab has an interactive version with a slider for n.", ask: "Which curve would you want for a problem with a million inputs?" });

    D.slide("What the difference looks like", (s, p, L) => {
      const f = [["O(1)", () => 1], ["O(log n)", (n) => Math.log2(n)], ["O(n)", (n) => n], ["O(n log n)", (n) => n * Math.log2(n)], ["O(n²)", (n) => n * n]];
      const fmt = (v) => v >= 1e9 ? Math.round(v / 1e9).toLocaleString("en-US") + " billion" : v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + " million" : Math.round(v).toLocaleString("en-US");
      const time = (v) => { const s2 = v / 1e8; return s2 < 0.001 ? "instant" : s2 < 1 ? (s2 * 1000).toFixed(0) + " ms" : s2 < 3600 ? s2.toFixed(0) + " s" : (s2 / 3600).toFixed(1) + " hours"; };
      const rows = [["Growth", "n = 10", "n = 1,000", "n = 1,000,000", "time at n = 10⁶"]].concat(f.map(([nm, g]) => [nm, fmt(g(10)), fmt(g(1000)), fmt(g(1e6)), time(g(1e6))]));
      L.table(s, rows, { x: M, y: 1.5, w: W - 2 * M, colW: [2.2, 2.0, 2.3, 2.9, 2.73], monoCols: [0, 1, 2, 3, 4], size: 16, rowH: 0.55, align: ["left", "right", "right", "right", "right"] });
      L.callout(s, "The last column assumes roughly 10⁸ simple steps per second, a common rule of thumb for judging solutions in online assessments. Real speed depends on the machine, the language and constant factors: complexity predicts growth, not exact time.", { x: M, y: 5.0, w: W - 2 * M, h: 1.1, fontSize: 16 });
    }, { min: 4, say: "This is the slide that convinces people. With n = 10, everything is fast. With a million, O(n²) is hours.", ask: "An OA problem says n ≤ 10⁵. Is an O(n²) solution likely to pass? (10¹⁰ steps: no.)", watch: "The 10⁸ figure is a rough guide only; say so." });

    D.slide("Two correct solutions, different costs", (s, p, L) => {
      L.text(s, "Problem: compute 1 + 2 + … + n.", { x: M, y: 1.45, w: 12, h: 0.45, fontSize: 20 });
      L.label(s, "Solution 1: loop", { x: M, y: 2.1, w: 5 });
      L.code(s, p, "SUM-LOOP(n)\n    total ← 0\n    for i ← 1 to n\n        total ← total + i\n    return total", { x: M, y: 2.45, w: 5.8, h: 2.1, size: 16 });
      L.text(s, "n additions: O(n) time", { x: M, y: 4.7, w: 5.8, h: 0.4, fontSize: 17, bold: true, color: C.tone.current });
      L.label(s, "Solution 2: formula", { x: 6.93, y: 2.1, w: 5 });
      L.code(s, p, "SUM-FORMULA(n)\n    return n × (n + 1) / 2", { x: 6.93, y: 2.45, w: 5.8, h: 2.1, size: 16 });
      L.text(s, "3 operations for any n: O(1) time", { x: 6.93, y: 4.7, w: 5.8, h: 0.4, fontSize: 17, bold: true, color: C.tone.done });
      L.callout(s, "Both use O(1) extra space: a few variables. For n = 1,000 the loop does 1,000 additions; the formula still does 3 operations. Both return 500500.", { x: M, y: 5.45, w: W - 2 * M, h: 0.8, fontSize: 16 });
    }, { min: 4, say: "Derive the formula quickly (pair 1 with n, 2 with n−1: n/2 pairs each summing to n+1). The point is not the trick but the comparison.", ask: "Is the loop version wrong? (No. Correct, just slower.)" });

    D.slide("Space complexity", (s, p, L) => {
      L.text(s, "Space complexity counts the extra memory an algorithm needs as n grows, beyond the input itself.", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 20 });
      L.table(s, [["Algorithm uses", "Extra space"], ["a few variables (sum, counter, index)", "O(1)"], ["a copy of the input array", "O(n)"], ["an n × n table", "O(n²)"], ["recursion n calls deep (Lecture 7)", "O(n) stack"]], { x: M, y: 2.45, w: 8.2, colW: [6.2, 2.0], size: 17, rowH: 0.55, monoCols: [1] });
      L.callout(s, "Time and space often trade off. A hash table (Lecture 3) spends O(n) extra memory to make searching much faster.", { x: 9.2, y: 2.45, w: 3.53, h: 2.75, fontSize: 16 });
    }, { min: 3, say: "Same counting idea, applied to memory. Mention that the input is usually not counted.", ask: "What extra space does SUM-LOOP use? (O(1).)" });

    const side = ["The loop and the formula return the same value for every n.", "count_pairs shows O(n²): the inner loop runs n − 1, n − 2, ..., 0 times, about n²/2 in total.", "Full programs with output: code/ folder and documentation/code-reference.md."];
    D.code("Implementation · C", "c", D.core("complexity", "c", "loop") + "\n\n" + D.core("complexity", "c", "formula"), side, { min: 2, say: "long long avoids overflow for large n. The cast makes n * (n + 1) happen in 64 bits." });
    D.code("Implementation · C++", "cpp", D.core("complexity", "cpp", "loop") + "\n\n" + D.core("complexity", "cpp", "formula"), side, { min: 1, say: "Identical logic to C. Only the input/output differs (cout instead of printf)." });
    D.code("Implementation · Python", "python", D.core("complexity", "python", "loop") + "\n\n" + D.core("complexity", "python", "formula"), side, { min: 1, say: "range(1, n + 1) stops before n + 1. // is integer division." });

    mistakes(D, [
      ["“O(n) means n seconds”", "Big-O describes growth, not time units", "Say how the step count grows as n grows"],
      ["Two loops one after another = O(n²)", "Consecutive loops add: n + n = 2n", "Multiply only for nested loops"],
      ["Keeping constants: O(3n)", "Constants depend on machine and language", "Write O(n)"],
      ["Judging by the best case", "Best case is often trivially fast", "State the worst case unless asked otherwise"],
      ["Ignoring space", "A fast solution may need O(n) memory", "State time and space"]
    ], { min: 3, say: "Read each mistake and ask students to explain why it is wrong before revealing the middle column." });

    D.slide("Worked problem: find the complexity", (s, p, L) => {
      const items = [
        ["for i ← 0 to n − 1\n    for j ← 0 to i\n        count ← count + 1", "Inner loop runs 1 + 2 + … + n = n(n + 1)/2 times.", "O(n²)"],
        ["i ← n\nwhile i > 1\n    i ← i / 2", "i halves each time: n, n/2, n/4, …, 1.", "O(log n)"],
        ["for i ← 0 to n − 1\n    j ← 1\n    while j < n\n        j ← j × 2", "n iterations of a log₂ n loop.", "O(n log n)"]
      ];
      items.forEach((it, i) => {
        const y = 1.45 + i * 1.75;
        L.code(s, p, it[0], { x: M, y, w: 5.6, h: 1.55, size: 15 });
        L.text(s, it[1], { x: 6.5, y: y + 0.25, w: 4.3, h: 1.0, fontSize: 17, color: C.ink2 });
        L.text(s, it[2], { x: 10.9, y: y + 0.35, w: 1.83, h: 0.6, fontFace: F.head, fontSize: 26, bold: true, color: C.accent, align: "right" });
      });
    }, { min: 5, say: "Cover the right-hand answers and let students work each one for a minute. The first one is the classic trap: the inner loop is not n every time, but the total is still quadratic.", ask: "Why is the first one still O(n²) even though the inner loop is shorter at the start?" });

    practice(D, ["Find the time complexity:\nfor i in 0..n−1: for j in 0..n−1: for k in 0..n−1: count += 1", "Find the time complexity:\ni = 1; while i < n: i = i × 3", "Find the time complexity:\nfor i in 0..n−1: print(i), then separately for j in 0..99: print(j)"],
      { min: 3, say: "Give students two minutes to write answers, then discuss.", answer: "(a) O(n³). (b) O(log n): i grows by a factor of 3, about log₃ n iterations; the base does not matter. (c) O(n): n + 100 steps." });
    summary(D, ["A data structure organises data; an algorithm is the sequence of steps.", "Count how the steps grow with n; keep the dominant term and drop constants.", "O(1) < O(log n) < O(n) < O(n log n) < O(n²) for large n.", "Complexity predicts growth, not exact running time.", "Space complexity measures the extra memory in the same way."],
      "Arrays and strings: indexing, traversal, searching, insertion and deletion.", { min: 2, say: "Recap and point to the Visual Lab's complexity graph for revision." });
  }
};

/* =========================================================== Lecture 2 */
const L2 = {
  num: 2, title: "Arrays and Strings",
  practice: [
    { q: "Find the largest element of an array in one pass.", a: "max ← A[0]; for i ← 1 to n − 1: if A[i] > max then max ← A[i]. O(n) time, O(1) space. Starting max at A[0] (not 0) handles arrays of negative numbers." },
    { q: "Count the vowels in a string.", a: "Traverse once; for each character check if it is one of a, e, i, o, u (and uppercase if needed). O(n) time, O(1) space." },
    { q: "Rotate an array left by one position: [1, 2, 3, 4] becomes [2, 3, 4, 1].", a: "first ← A[0]; for i ← 0 to n − 2: A[i] ← A[i + 1]; A[n − 1] ← first. It is a deletion at index 0 followed by an insertion at the end: O(n) time, O(1) extra space." }
  ],
  build(D) {
    D.section("Lecture 2");
    D.title({ title: "Arrays and Strings", sub: "The simplest data structure: numbered slots side by side. Why some operations are instant and others are not." },
      { min: 1, say: "Recap Lecture 1 in one sentence: we count how work grows with n. Today we count the cost of array operations." });
    objectives(D, ["Explain how an array is stored and why arr[i] is O(1).", "Traverse and search an array, and insert or delete by shifting.", "Treat a string as an array of characters.", "Use two indices moving towards each other (two pointers)."], { min: 2, say: "Read the goals." });

    D.slide("What an array is", (s, p, L) => {
      L.cells(s, p, [7, 3, 9, 1, 5], { x: 1.8, y: 2.0, w: 1.0, h: 0.8, gap: 0.1, size: 22 });
      L.text(s, "index", { x: M, y: 1.72, w: 1.0, h: 0.3, fontSize: 13, color: C.ink3, align: "right" });
      [0, 1, 2, 3, 4].forEach((i) => L.text(s, String(1000 + 4 * i), { x: 1.8 + i * 1.1, y: 2.9, w: 1.0, h: 0.3, fontFace: F.mono, fontSize: 13, color: C.ink3, align: "center" }));
      L.text(s, "address", { x: M, y: 2.9, w: 1.0, h: 0.3, fontSize: 13, color: C.ink3, align: "right" });
      L.bullets(s, [["Same type:", "every slot holds the same kind of value, so every slot is the same size."], ["Side by side:", "the slots form one continuous block of memory."], ["Numbered from 0:", "the first index is 0 and the last is n − 1."], ["Fixed size in C:", "chosen when the array is created."]], { x: M, y: 3.6, w: 7.4, h: 2.8, fontSize: 18, gap: 10 });
      L.callout(s, "Addresses here are illustrative: we assume the array starts at 1000 and each integer takes 4 bytes. C and C++ really store arrays this way. A Python list stores references side by side; the objects themselves live elsewhere.", { x: 8.4, y: 3.6, w: 4.33, h: 2.4, fontSize: 15 });
    }, { min: 4, say: "Draw the boxes on the board too. Emphasise 0-based indexing early.", ask: "If an array has 5 elements, what is the last valid index? (4.)" });

    D.slide("Indexing: why arr[i] is instant", (s, p, L) => {
      L.text(s, "address of arr[i]  =  base address  +  i × size of one element", { x: M, y: 1.5, w: 12, h: 0.6, fontFace: F.mono, fontSize: 22, bold: true });
      L.cells(s, p, [7, 3, 9, 1, 5], { x: 1.8, y: 2.75, w: 1.0, h: 0.8, gap: 0.1, size: 22, states: ["neutral", "neutral", "neutral", "compare", "neutral"], ptrs: [{ i: 3, label: "arr[3]", tone: "compare" }] });
      L.text(s, "arr[3]: 1000 + 3 × 4 = 1012. One multiplication and one addition, whether the array has 5 elements or 5 million.", { x: M, y: 4.55, w: 7.5, h: 1.0, fontSize: 18 });
      L.callout(s, "Access and update are O(1). This is the array's superpower, and the reason it is the most used data structure.", { x: 8.4, y: 2.6, w: 4.33, h: 1.6, fontSize: 17, fill: C.fill.done, lineColor: C.line.done });
      L.callout(s, "Out-of-range indices: C and C++ do not check (undefined behaviour). Python raises IndexError.", { x: 8.4, y: 4.45, w: 4.33, h: 1.3, fontSize: 15, fill: C.fill.removed, lineColor: C.line.removed });
    }, { min: 4, say: "The formula is why indexing starts at 0: the first element is at base + 0.", watch: "Students reading arr[5] on a 5-element array." });

    D.slide("Traversal: visiting every element", (s, p, L) => {
      [0, 1, 2].forEach((k) => {
        const y = 1.65 + k * 1.15, st = [0, 1, 2, 3, 4].map((i) => (i < k ? "done" : i === k ? "current" : "neutral"));
        L.text(s, `i = ${k}`, { x: M, y: y + 0.12, w: 0.9, h: 0.35, fontFace: F.mono, fontSize: 15 });
        arrRow(s, p, L, [7, 3, 9, 1, 5], 1.6, y, st);
        L.text(s, `sum = ${[7, 10, 19][k]}`, { x: 5.0, y: y + 0.12, w: 1.6, h: 0.35, fontFace: F.mono, fontSize: 15, color: C.ink2 });
      });
      L.text(s, "… and so on to i = 4, sum = 25.", { x: M, y: 5.1, w: 6, h: 0.4, fontSize: 16, color: C.ink3 });
      L.code(s, p, "total ← 0\nfor i ← 0 to n − 1\n    total ← total + A[i]", { x: 7.3, y: 1.65, w: 5.43, h: 1.6, size: 17 });
      L.callout(s, "One step per element: traversal is O(n). Every “look at all elements” task (sum, max, count, print) has this shape.", { x: 7.3, y: 3.55, w: 5.43, h: 1.4, fontSize: 16 });
    }, { min: 4, say: "Show that the loop variable runs 0..n−1. Mention that max, min and count are the same pattern.", ask: "Change the loop to find the maximum instead. What starts the running maximum? (A[0].)" });

    D.slide("Searching an unsorted array", (s, p, L) => {
      L.text(s, "Is 1 in the array? Check each element in turn.", { x: M, y: 1.5, w: 12, h: 0.5, fontSize: 19 });
      L.cells(s, p, [7, 3, 9, 1, 5], { x: 1.8, y: 2.55, w: 1.0, h: 0.8, gap: 0.1, size: 22, states: ["faded", "faded", "faded", "done", "neutral"], ptrs: [{ i: 3, label: "found at i = 3", tone: "done" }] });
      L.bullets(s, ["7, 3 and 9 are checked and rejected; 1 matches after 4 comparisons.", "If the value is absent, all n elements are checked: worst case O(n).", "Without any order in the data, there is no shortcut. Lecture 4 shows what sorting buys us."], { x: M, y: 4.25, w: 11.5, h: 2.0, fontSize: 18, gap: 8 });
    }, { min: 3, say: "This is linear search; Lecture 4 formalises it." });

    D.slide("Insertion: making room", (s, p, L) => {
      const rows = [
        ["Start: insert 4 at index 1", [7, 3, 9, 1, 5, ""], ["neutral", "compare", "neutral", "neutral", "neutral", "empty"]],
        ["Shift from the end: 5, 1, 9, 3 move right", [7, "", 3, 9, 1, 5], ["neutral", "empty", "current", "current", "current", "current"]],
        ["Place 4 in the gap", [7, 4, 3, 9, 1, 5], ["neutral", "done", "neutral", "neutral", "neutral", "neutral"]]
      ];
      rows.forEach((r, k) => {
        const y = 1.6 + k * 1.4;
        L.text(s, r[0], { x: M, y: y + 0.1, w: 4.6, h: 0.6, fontSize: 17 });
        L.cells(s, p, r[1], { x: 5.6, y, w: 0.8, h: 0.62, gap: 0.08, states: r[2], idx: k === 0 });
      });
      L.callout(s, "We shift from the end so nothing is overwritten before it is copied. Inserting at index 0 shifts all n elements: O(n). Inserting at the end (if there is room) shifts nothing: O(1).", { x: M, y: 5.6, w: W - 2 * M, h: 0.85, fontSize: 16 });
    }, { min: 5, say: "Ask why we cannot shift from the front: copying 3 into index 2 would destroy 9 before it moves.", ask: "How many shifts to insert at index 0 of a 1,000-element array? (1,000.)" });

    D.slide("Deletion: closing the gap", (s, p, L) => {
      const rows = [
        ["Delete index 2 (value 9)", [7, 3, 9, 1, 5], ["neutral", "neutral", "removed", "neutral", "neutral"]],
        ["Shift left: 1 and 5 move one place", [7, 3, 1, 5, 5], ["neutral", "neutral", "current", "current", "faded"]],
        ["Size becomes 4", [7, 3, 1, 5, ""], ["neutral", "neutral", "neutral", "neutral", "empty"]]
      ];
      rows.forEach((r, k) => {
        const y = 1.6 + k * 1.4;
        L.text(s, r[0], { x: M, y: y + 0.1, w: 4.6, h: 0.6, fontSize: 17 });
        L.cells(s, p, r[1], { x: 5.6, y, w: 0.8, h: 0.62, gap: 0.08, states: r[2], idx: k === 0 });
      });
      L.callout(s, "Every element after the deleted one moves left: O(n) in the worst case. The old last slot still holds a copy of 5; it is simply no longer counted.", { x: M, y: 5.6, w: W - 2 * M, h: 0.85, fontSize: 16 });
    }, { min: 4, say: "Point out the stale value in the last slot: the size variable is what defines the array's contents." });

    D.slide("C arrays, C++ vectors and Python lists", (s, p, L) => {
      L.table(s, [
        ["", "C array", "C++ vector", "Python list"],
        ["Size", "fixed when declared", "grows automatically", "grows automatically"],
        ["Knows its length?", "no: pass n separately", "yes: v.size()", "yes: len(a)"],
        ["Index checked?", "no (undefined behaviour)", "no with [ ], yes with .at()", "yes: IndexError"],
        ["Stores", "the values themselves", "the values themselves", "references to objects"],
        ["Insert in middle", "shift by hand, O(n)", "v.insert(...), O(n)", "a.insert(i, x), O(n)"]
      ], { x: M, y: 1.5, w: W - 2 * M, colW: [2.6, 3.2, 3.2, 3.13], size: 16, rowH: 0.62, boldFirst: true });
      L.text(s, "The algorithms are the same in all three. Library functions do the shifting for you; they do not make it free.", { x: M, y: 5.6, w: 12, h: 0.6, fontSize: 17, color: C.ink2 });
    }, { min: 4, say: "This answers the common question 'is a Python list an array?'. Close enough for this course: indexed, contiguous references, O(1) access." });

    D.slide("Strings are arrays of characters", (s, p, L) => {
      L.cells(s, p, ["L", "E", "V", "E", "L"], { x: 1.8, y: 2.0, w: 0.9, h: 0.8, gap: 0.1, size: 22 });
      box(s, p, 1.8 + 5 * 1.0, 2.0, 0.9, 0.8, "\\0", "faded", 18);
      L.text(s, "C only", { x: 1.8 + 5 * 1.0, y: 2.88, w: 0.9, h: 0.3, fontSize: 12, color: C.ink3, align: "center" });
      L.bullets(s, [["Indexing:", "s[0] is 'L', s[4] is 'L', length 5."], ["C:", "a char array ending with the null character '\\0'. strlen walks to it, so it is O(n)."], ["C++:", "std::string stores its length; s.size() is O(1)."], ["Python:", "strings are immutable. s[0] = 'X' is an error; build a new string instead."]], { x: M, y: 3.45, w: 11.5, h: 2.6, fontSize: 18, gap: 10 });
      L.callout(s, "Everything you know about arrays (indexing, traversal, searching) applies to strings.", { x: M, y: 5.85, w: W - 2 * M, h: 0.6, fontSize: 16 });
    }, { min: 4, say: "Show the null terminator only for C students; others can ignore it.", watch: "Calling strlen inside a loop condition, which makes a simple loop O(n²)." });

    D.slide("Two pointers: is it a palindrome?", (s, p, L) => {
      const w = ["R", "A", "C", "E", "C", "A", "R"];
      const stages = [[0, 6], [1, 5], [2, 4]];
      stages.forEach((st, k) => {
        const y = 1.6 + k * 1.45;
        const states = w.map((_, i) => (i === st[0] || i === st[1] ? "compare" : i < st[0] || i > st[1] ? "done" : "neutral"));
        L.cells(s, p, w, { x: M, y, w: 0.62, h: 0.55, gap: 0.06, size: 17, states, idx: false, ptrs: [{ i: st[0], label: "L", tone: "compare" }, { i: st[1], label: "R", tone: "compare" }] });
        L.text(s, `s[${st[0]}] = '${w[st[0]]}' and s[${st[1]}] = '${w[st[1]]}' match`, { x: 5.6, y: y + 0.1, w: 3.4, h: 0.4, fontSize: 15, color: C.ink2 });
      });
      L.text(s, "L meets R at index 3: every pair matched, so RACECAR is a palindrome.", { x: M, y: 5.95, w: 8.5, h: 0.4, fontSize: 16 });
      L.code(s, p, "left ← 0;  right ← n − 1\nwhile left < right\n    if s[left] ≠ s[right]\n        return false\n    left ← left + 1\n    right ← right − 1\nreturn true", { x: 9.2, y: 1.6, w: 3.53, h: 2.9, size: 13 });
      L.text(s, "At most n/2 comparisons: O(n) time, O(1) space.", { x: 9.2, y: 4.7, w: 3.53, h: 0.8, fontSize: 15, color: C.ink2 });
    }, { min: 5, say: "Two pointers is a pattern, not just a palindrome trick: reversing an array uses exactly the same loop with a swap.", ask: "What changes to reverse an array in place? (Swap s[left] and s[right] instead of comparing.)" });

    const side = ["insert_at shifts from the end towards the index.", "is_palindrome is the two-pointer loop from the previous slide.", "Delete, traversal, compare: see the code reference."];
    D.code("Implementation · C", "c", D.core("arrays", "c", "insert") + "\n\n" + D.core("strings", "c", "palindrome"), side, { min: 2, say: "The caller must check there is room (size < CAPACITY) before inserting into a C array." });
    D.code("Implementation · C++", "cpp", D.core("arrays", "cpp", "insert") + "\n\n" + D.core("strings", "cpp", "palindrome"), side, { min: 1, say: "vector& passes the vector by reference so the function changes the caller's vector." });
    D.code("Implementation · Python", "python", D.core("arrays", "python", "insert") + "\n\n" + D.core("strings", "python", "palindrome"), side, { min: 1, say: "append(None) makes room; list.insert does the same shifting internally." });

    mistakes(D, [
      ["Loop i from 0 to n (inclusive)", "arr[n] is one past the end", "Loop while i < n"],
      ["Insert by shifting from the front", "Values are overwritten before they move", "Shift from the end towards the index"],
      ["strlen(s) in the loop condition (C)", "Recomputes the length every iteration: O(n²)", "Store the length once"],
      ["s[i] = 'x' on a Python string", "Strings are immutable", "Build a new string or use a list"],
      ["max ← 0 for the largest element", "Wrong if every element is negative", "Start with max ← A[0]"]
    ], { min: 3, say: "Off-by-one errors are the most common bug in array code. Encourage testing with n = 1." });

    D.slide("Worked problem: reverse an array in place", (s, p, L) => {
      const a = [1, 2, 3, 4, 5, 6];
      const steps = [[a, 0, 5, "swap A[0], A[5]"], [[6, 2, 3, 4, 5, 1], 1, 4, "swap A[1], A[4]"], [[6, 5, 3, 4, 2, 1], 2, 3, "swap A[2], A[3]"], [[6, 5, 4, 3, 2, 1], -1, -1, "left ≥ right: stop"]];
      steps.forEach((st, k) => {
        const y = 1.55 + k * 1.08;
        const states = st[0].map((_, i) => (i === st[1] || i === st[2] ? "current" : st[1] < 0 || i < st[1] || i > st[2] ? "done" : "neutral"));
        arrRow(s, p, L, st[0], M, y, states);
        L.text(s, st[3], { x: 4.9, y: y + 0.08, w: 3.0, h: 0.4, fontFace: F.mono, fontSize: 15 });
      });
      L.code(s, p, "left ← 0;  right ← n − 1\nwhile left < right\n    swap A[left], A[right]\n    left ← left + 1\n    right ← right − 1", { x: 8.3, y: 1.55, w: 4.43, h: 2.3, size: 14 });
      L.text(s, "n/2 swaps: O(n) time, O(1) extra space. No second array needed.", { x: 8.3, y: 4.1, w: 4.43, h: 1.0, fontSize: 16, color: C.ink2 });
    }, { min: 5, say: "Solve it together: start from the palindrome loop and change one line." });

    practice(D, ["Find the largest element of an array in one pass.", "Count the vowels in a string.", "Rotate an array left by one position: [1, 2, 3, 4] becomes [2, 3, 4, 1]."], { min: 3, answer: "(a) max ← A[0], compare with each later element: O(n). (b) Traverse and test membership in 'aeiou': O(n). (c) Save A[0], shift everything left by one, put the saved value at the end: O(n) time, O(1) space." });
    summary(D, ["An array stores same-sized elements side by side, so arr[i] is O(1).", "Traversal and search are O(n).", "Insertion and deletion shift elements: O(n), except at the end.", "A string is an array of characters.", "Two pointers moving inwards solve many array and string problems in O(n)."], "Hashing: finding things in O(1) on average with maps and sets.", { min: 2 });
  }
};

function box(s, p, x, y, w, h, v, st, size) { require("./lib").box(s, p, x, y, w, h, v, st, { size }); }

/* =========================================================== Lecture 3 */
const L3 = {
  num: 3, title: "Hashing and Frequency Counting",
  practice: [
    { q: "Return the first element that repeats in an array: [4, 7, 2, 7, 4] gives 7.", a: "Walk left to right with a set; the first element already in the set is the answer (7, at index 3, is seen before 4 repeats at index 4). O(n) expected time, O(n) space." },
    { q: "Check whether two strings are anagrams (same letters, same counts): \"listen\" and \"silent\".", a: "If the lengths differ, return false. Count letters of the first string (+1) and of the second (−1) in one map or a 26-slot array; they are anagrams if every count ends at 0. O(n) time, O(1) space for a fixed alphabet." },
    { q: "Find the most frequent element in an array.", a: "Build a frequency map in one pass, then scan the map for the largest count (break ties by whichever rule the question gives). O(n) expected time, O(k) space for k distinct values." }
  ],
  build(D) {
    D.section("Lecture 3");
    D.title({ title: "Hashing and Frequency Counting", sub: "Turning “search the whole array” into “go straight to the right place”." }, { min: 1 });
    objectives(D, ["Explain what a hash function, a bucket and a collision are.", "Use maps and sets for counting and duplicate detection.", "Solve Two Sum in O(n) expected time.", "Say why hash table operations are O(1) on average but O(n) in the worst case."], { min: 2 });

    D.slide("Searching again and again is slow", (s, p, L) => {
      L.text(s, "Task: how many times does each value appear in [5, 2, 5, 3, 2, 5, 4, 3, 2, 2]?", { x: M, y: 1.5, w: 12, h: 0.5, fontSize: 19 });
      L.label(s, "Approach without hashing", { x: M, y: 2.3, w: 6 });
      L.code(s, p, "for each x in A\n    count ← 0\n    for each y in A          ▷ scan everything again\n        if y = x then count ← count + 1", { x: M, y: 2.65, w: 7.0, h: 1.8, size: 15 });
      L.bullets(s, ["n elements, each rescanning n elements: n² steps.", "For n = 100,000 that is 10¹⁰ steps: far too slow.", "The waste: we keep searching for things we have already counted."], { x: M, y: 4.75, w: 7.0, h: 1.8, fontSize: 18, gap: 8 });
      L.callout(s, "What we want: a place to keep the count of each value, which we can reach immediately from the value itself.", { x: 8.1, y: 2.65, w: 4.63, h: 2.0, fontSize: 18, fill: C.fill.current, lineColor: C.line.current });
    }, { min: 3, say: "Motivate hashing as removing repeated searching. Connect to Lecture 2: an array index is instant, a search is not." });

    D.slide("Hashing: compute where a key lives", (s, p, L) => {
      L.text(s, "A hash function turns a key into a bucket number. Looking up a key means computing its bucket and checking only that bucket.", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 19 });
      box(s, p, 1.0, 3.0, 1.2, 0.8, "key 5", "current", 18);
      L.arrow(s, p, 2.3, 3.4, 3.3, 3.4, C.ink2);
      s.addText("h(k) = k mod 3", { shape: p.shapes.RECTANGLE, x: 3.4, y: 2.95, w: 2.6, h: 0.9, fill: { color: C.white }, line: { color: C.ink, width: 1.25 }, fontFace: F.mono, fontSize: 17, align: "center", valign: "middle" });
      L.arrow(s, p, 6.1, 3.4, 7.1, 3.4, C.ink2);
      [0, 1, 2].forEach((b) => { box(s, p, 7.3, 2.3 + b * 0.75, 0.7, 0.6, b, b === 2 ? "compare" : "neutral", 16); L.text(s, "bucket " + b, { x: 8.1, y: 2.42 + b * 0.75, w: 1.6, h: 0.35, fontSize: 14, color: C.ink3 }); });
      L.text(s, "5 mod 3 = 2", { x: 3.4, y: 3.95, w: 2.6, h: 0.35, fontFace: F.mono, fontSize: 15, color: C.ink2, align: "center" });
      L.callout(s, "Analogy: a hostel assigns each student a locker from their roll number. To find someone's locker you compute it, you do not open every locker.", { x: M, y: 4.95, w: W - 2 * M, h: 0.95, fontSize: 17 });
    }, { min: 4, say: "Keep the hash function simple (mod). Real hash functions mix the bits of the key more thoroughly, but the idea is the same.", ask: "Which bucket does 7 go to? (1.) And 9? (0.)" });

    D.slide("Keys, values, maps and sets", (s, p, L) => {
      L.table(s, [
        ["", "Map (dictionary)", "Set"],
        ["Stores", "key → value pairs", "keys only"],
        ["Answers", "“what is stored for this key?”", "“have I seen this key?”"],
        ["Example", "roll number → marks; value → count", "values seen so far"],
        ["C++", "unordered_map<K, V>", "unordered_set<K>"],
        ["Python", "dict:  d[key] = value", "set:  s.add(key)"],
        ["C", "none built in: write one, or use an array if keys are small integers", "same"]
      ], { x: M, y: 1.5, w: W - 2 * M, colW: [1.9, 5.7, 4.53], size: 16, rowH: 0.6, boldFirst: true });
    }, { min: 3, say: "C students: show them the direct-address trick (an array indexed by value) and say clearly that it only works for small, non-negative integer keys." });

    D.slide("Collisions", (s, p, L) => {
      L.text(s, "Two different keys can hash to the same bucket. With h(k) = k mod 3, both 5 and 2 go to bucket 2.", { x: M, y: 1.45, w: 12, h: 0.8, fontSize: 19 });
      const chain = [[0, [[3, 2]]], [1, [[4, 1]]], [2, [[5, 3], [2, 4]]]];
      chain.forEach(([b, es], k) => {
        const y = 2.55 + k * 0.85;
        L.text(s, "bucket " + b, { x: M, y: y + 0.12, w: 1.2, h: 0.35, fontSize: 14, color: C.ink3, align: "right" });
        box(s, p, 2.0, y, 0.6, 0.6, b, b === 2 ? "compare" : "neutral", 15);
        es.forEach((e, j) => {
          const x = 3.1 + j * 2.0;
          L.arrow(s, p, x - 0.45, y + 0.3, x - 0.03, y + 0.3, C.ink2);
          box(s, p, x, y, 1.45, 0.6, `${e[0]} : ${e[1]}`, b === 2 ? "current" : "neutral", 15);
        });
      });
      L.text(s, "entries shown as key : count", { x: 3.1, y: 5.1, w: 4, h: 0.3, fontSize: 12, color: C.ink3 });
      L.bullets(s, [["Chaining:", "a bucket holds a small list; check each key in it."], ["Average case:", "with a good hash function and enough buckets, chains stay short: O(1)."], ["Worst case:", "if every key lands in one bucket, a lookup walks a list of n: O(n)."], ["Libraries:", "grow the table as it fills, to keep chains short."]], { x: 7.6, y: 2.45, w: 5.13, h: 3.6, fontSize: 16, gap: 10 });
    }, { min: 4, say: "This is the honest part of hashing: O(1) is an average. Mention that adversarial inputs can force collisions in some languages' hash maps.", watch: "Students claiming hash maps are 'always O(1)'." });

    const fr = S.freq([5, 2, 5, 3, 2, 5, 4, 3, 2, 2]);
    D.slide("Frequency counting: dry run", (s, p, L) => {
      L.cells(s, p, [5, 2, 5, 3, 2, 5, 4, 3, 2, 2], { x: M, y: 1.75, w: 0.62, h: 0.55, gap: 0.06, size: 17 });
      const keys = [2, 3, 4, 5];
      const rows = [["after i", "read", "2", "3", "4", "5"]];
      fr.rows.forEach((r) => rows.push([String(r.i), String(r.x)].concat(keys.map((k) => { const c = r.counts.get(k); return { text: c ? String(c) : "·", fill: k === r.x ? C.fill.current : undefined }; }))));
      L.table(s, rows, { x: M, y: 2.65, w: 6.4, colW: [1.2, 1.0, 1.05, 1.05, 1.05, 1.05], monoCols: [0, 1, 2, 3, 4, 5], size: 13, rowH: 0.34, align: ["center", "center", "center", "center", "center", "center"] });
      L.code(s, p, "freq ← empty map\nfor each x in A\n    if x in freq\n        freq[x] ← freq[x] + 1\n    else\n        freq[x] ← 1", { x: 7.4, y: 1.75, w: 5.33, h: 2.4, size: 15 });
      L.callout(s, "Result: 2 → 4, 3 → 2, 4 → 1, 5 → 3. One pass, one O(1) average update per element: O(n) expected time, O(k) space for k distinct values.", { x: 7.4, y: 4.4, w: 5.33, h: 1.7, fontSize: 16 });
    }, { min: 5, say: "Trace three or four rows aloud, then let students predict the rest. The highlighted cell is the count updated in that step.", ask: "How many map operations did we do? (10, one per element.)" });

    D.slide("Duplicate detection with a set", (s, p, L) => {
      const a = [3, 1, 4, 1, 5];
      const rows = [["i", "x", "x in seen?", "seen afterwards"], ["0", "3", "no", "{3}"], ["1", "1", "no", "{3, 1}"], ["2", "4", "no", "{3, 1, 4}"], [{ text: "3", fill: C.fill.done }, { text: "1", fill: C.fill.done }, { text: "yes: duplicate", fill: C.fill.done }, { text: "stop", fill: C.fill.done }]];
      L.cells(s, p, a, { x: M, y: 1.8, w: 0.8, h: 0.62, gap: 0.08, states: ["neutral", "compare", "neutral", "done", "neutral"] });
      L.table(s, rows, { x: M, y: 2.9, w: 6.8, colW: [0.8, 0.8, 2.4, 2.8], monoCols: [0, 1, 3], size: 16, rowH: 0.48 });
      L.callout(s, "Check first, then add. Brute force compares every pair: O(n²). With a set: O(n) expected time and O(n) extra space, a typical time–space trade.", { x: 7.9, y: 1.8, w: 4.83, h: 2.2, fontSize: 17 });
    }, { min: 3, say: "Same pattern as counting, with a set instead of a map." });

    D.slide("Two Sum: the brute-force idea", (s, p, L) => {
      L.text(s, "Given [2, 6, 5, 8, 11] and target 14, find two indices whose values add up to 14.", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 19 });
      const a = [2, 6, 5, 8, 11];
      const x0 = 1.6, y0 = 2.6, c = 0.62;
      a.forEach((v, i) => { L.text(s, String(v), { x: x0 + (i + 1) * c, y: y0, w: c, h: 0.4, fontFace: F.mono, fontSize: 15, bold: true, align: "center" }); L.text(s, String(v), { x: x0, y: y0 + (i + 1) * c + 0.1, w: c, h: 0.4, fontFace: F.mono, fontSize: 15, bold: true, align: "center" }); });
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const st = j <= i ? "faded" : a[i] + a[j] === 14 ? "done" : "neutral";
        box(s, p, x0 + (j + 1) * c, y0 + (i + 1) * c, c - 0.06, c - 0.06, j <= i ? "" : a[i] + a[j], st, 13);
      }
      L.bullets(s, ["Try every pair i < j: n(n − 1)/2 pairs, here 10.", "Only 6 + 8 = 14 works (indices 1 and 3).", "O(n²) time. Fine for 5 numbers, hopeless for 100,000."], { x: 6.0, y: 2.6, w: 6.7, h: 2.5, fontSize: 18, gap: 10 });
      L.callout(s, "Key question: when we are at value x, we need target − x. Have we already seen it?", { x: 6.0, y: 5.0, w: 6.73, h: 0.9, fontSize: 17, fill: C.fill.current, lineColor: C.line.current });
    }, { min: 3, say: "The grid shows every pair once. State the brute force briefly; do not dwell." });

    const ts = S.twoSum([2, 6, 5, 8, 11], 14);
    D.slide("Two Sum with a hash map: dry run", (s, p, L) => {
      L.cells(s, p, [2, 6, 5, 8, 11], { x: M, y: 1.75, w: 0.8, h: 0.62, gap: 0.08, states: ["neutral", "done", "neutral", "done", "neutral"] });
      const rows = [["i", "x", "need = 14 − x", "need in seen?", "seen afterwards (value → index)"]];
      ts.rows.forEach((r) => {
        const hit = r.hit != null;
        const fill = hit ? C.fill.done : undefined;
        rows.push([{ text: String(r.i), fill }, { text: String(r.x), fill }, { text: String(r.need), fill }, { text: hit ? "yes, at index " + r.hit : "no", fill }, { text: hit ? "answer: (" + r.hit + ", " + r.i + ")" : "{" + r.seen.map((e) => e[0] + "→" + e[1]).join(", ") + "}", fill }]);
      });
      L.table(s, rows, { x: M, y: 2.85, w: W - 2 * M, colW: [0.8, 0.8, 2.3, 2.6, 5.63], monoCols: [0, 1, 2, 4], size: 16, rowH: 0.5 });
      L.text(s, "We look up need before storing x, so an element is never paired with itself. One pass: O(n) expected time, O(n) extra space.", { x: M, y: 5.6, w: 12, h: 0.7, fontSize: 17, color: C.ink2 });
    }, { min: 5, say: "Go slowly, one row at a time. This is the most important idea of the lecture.", ask: "With target 4 and array [2, 3], why must we check before storing? (Otherwise 2 would pair with itself.)" });

    D.slide("Pseudocode", (s, p, L) => {
      L.label(s, "Two Sum", { x: M, y: 1.4, w: 4 });
      L.code(s, p, "TWO-SUM(A, target)\n    seen ← empty map          ▷ value → index\n    for i ← 0 to n − 1\n        need ← target − A[i]\n        if need in seen\n            return (seen[need], i)\n        seen[A[i]] ← i\n    return none", { x: M, y: 1.75, w: 6.3, h: 3.6, size: 16 });
      L.label(s, "First duplicate", { x: 7.3, y: 1.4, w: 4 });
      L.code(s, p, "FIRST-DUPLICATE(A)\n    seen ← empty set\n    for each x in A\n        if x in seen\n            return x\n        add x to seen\n    return none", { x: 7.3, y: 1.75, w: 5.43, h: 3.6, size: 16 });
      L.callout(s, "Pattern: walk once; for each element ask the hash table a question, then record the element.", { x: M, y: 5.6, w: W - 2 * M, h: 0.7, fontSize: 17 });
    }, { min: 3 });

    const side = ["Looks up the complement before storing the current value.", "C has no built-in map: put and get are a small hash table with linear probing (see the next slide in the appendix, or the code reference)."];
    D.code("Implementation · C", "c", D.core("two_sum", "c"), side, { min: 2, say: "Point out how much code C needs for something C++ and Python provide. That is a property of the language, not of the algorithm." });
    D.code("Implementation · C++", "cpp", D.core("two_sum", "cpp"), ["seen.count(need) checks for a key without inserting it.", "seen[need] on a missing key would insert a 0, a common bug."], { min: 1 });
    D.code("Implementation · Python", "python", D.core("two_sum", "python"), ["need in seen checks the dict's keys.", "Frequency counting: code/python/frequency.py."], { min: 1 });

    D.slide("How fast is a hash table really?", (s, p, L) => {
      L.table(s, [["Operation", "Average", "Worst case"], ["insert", "O(1)", "O(n)"], ["lookup / membership", "O(1)", "O(n)"], ["delete", "O(1)", "O(n)"], ["frequency count of n items", "O(n)", "O(n²)"], ["Two Sum", "O(n)", "O(n²)"]], { x: M, y: 1.5, w: 7.2, colW: [3.6, 1.8, 1.8], monoCols: [1, 2], size: 17, rowH: 0.55 });
      L.callout(s, "The worst case happens when many keys collide. Good hash functions and resizing make it rare, which is why we say “O(1) expected”. Never say “always O(1)”.", { x: 8.2, y: 1.5, w: 4.53, h: 2.4, fontSize: 17 });
      L.callout(s, "Unordered: iterating over an unordered_map or a set gives no particular order. Sort the keys if order matters.", { x: 8.2, y: 4.15, w: 4.53, h: 1.6, fontSize: 16 });
    }, { min: 3 });

    mistakes(D, [
      ["Store x before looking up target − x", "x can pair with itself", "Look up first, then store"],
      ["“Hash maps are always O(1)”", "Collisions can make lookups O(n)", "Say O(1) average / expected"],
      ["Direct addressing with any keys (C)", "Negative or huge keys break the array", "Check the key range, or write a hash table"],
      ["Expecting sorted order from a hash map", "Buckets have no meaningful order", "Sort the keys when order matters"],
      ["m[key] to test membership (C++)", "Inserts a default value", "Use count() or find()"]
    ], { min: 3 });
    practice(D, ["Return the first element that repeats in an array: [4, 7, 2, 7, 4] gives 7.", "Check whether two strings are anagrams (same letters, same counts): “listen” and “silent”.", "Find the most frequent element in an array."], { min: 3, answer: "(a) Set, first element already present: 7. (b) Count letters up for one string and down for the other; all zero means anagrams. (c) Frequency map, then the key with the largest count. All O(n) expected." });
    summary(D, ["A hash function maps a key to a bucket, so lookups skip the search.", "Maps store key → value; sets store keys only.", "Collisions are normal; chains stay short on average.", "Frequency counting and duplicate detection: one pass, O(n) expected.", "Two Sum: look up target − x, then store x."], "Searching: linear search and binary search on sorted data.", { min: 2 });

    D.section("Appendix");
    D.code("Appendix · a hash table in C", "c", "int hash_of(int key) {\n    int h = key % TABLE_SIZE;\n    if (h < 0) h += TABLE_SIZE;       /* keep negative keys in range */\n    return h;\n}\n\nvoid put(int key, int value) {\n    int h = hash_of(key);\n    while (used[h] && keys[h] != key) {\n        h = (h + 1) % TABLE_SIZE;     /* collision: try the next slot */\n    }\n    keys[h] = key;\n    vals[h] = value;\n    used[h] = 1;\n}\n\nint get(int key) {\n    int h = hash_of(key);\n    while (used[h]) {\n        if (keys[h] == key) return vals[h];\n        h = (h + 1) % TABLE_SIZE;\n    }\n    return -1;\n}", ["Open addressing with linear probing: on a collision, try the next slot.", "Assumes fewer than TABLE_SIZE keys, so an empty slot always exists.", "Full program: code/c/two_sum.c."], { min: 0, say: "Optional, for C students." }, "appendix");
  }
};

/* =========================================================== Lecture 4 */
const L4 = {
  num: 4, title: "Searching Algorithms",
  practice: [
    { q: "In a sorted array with duplicates, find the first index of the target: [1, 3, 3, 3, 5], target 3 gives 1.", a: "Binary search, but when A[mid] = target record mid as a candidate answer and continue searching left (high ← mid − 1). Return the last candidate. Still O(log n)." },
    { q: "At most how many comparisons does binary search need for 1,000 elements? For 1,000,000?", a: "About ⌊log₂ n⌋ + 1: 10 for 1,000 and 20 for 1,000,000." },
    { q: "Find ⌊√x⌋ for a non-negative integer x without a square-root function, in O(log x).", a: "Binary search on the answer between 0 and x: if mid × mid ≤ x, record mid and go right; else go left. The last recorded value is the answer. (Use 64-bit arithmetic for mid × mid in C/C++.)" }
  ],
  build(D) {
    D.section("Lecture 4");
    D.title({ title: "Searching Algorithms", sub: "Linear search works on anything. Binary search needs sorted data and repays it with O(log n)." }, { min: 1 });
    objectives(D, ["Implement linear search and state its best and worst cases.", "Explain why binary search requires sorted input.", "Trace binary search using low, high and mid.", "Explain why halving the search space gives O(log n)."], { min: 2 });

    D.slide("The searching problem", (s, p, L) => {
      L.text(s, "Input: an array A of n values and a target. Output: an index i with A[i] = target, or −1 if there is none.", { x: M, y: 1.5, w: 12, h: 0.8, fontSize: 20 });
      L.cells(s, p, SEARCH_EX, { x: M + 0.5, y: 2.85, w: 0.95, h: 0.75, gap: 0.1, size: 20 });
      L.text(s, "target = 38", { x: M + 0.5, y: 3.85, w: 4, h: 0.4, fontFace: F.mono, fontSize: 18, bold: true, color: C.tone.compare });
      L.text(s, "We use this same sorted array for both algorithms today, so we can compare them directly.", { x: M, y: 4.8, w: 12, h: 0.6, fontSize: 18, color: C.ink2 });
    }, { min: 2, say: "−1 is used because it can never be a valid index." });

    D.slide("Linear search", (s, p, L) => {
      L.cells(s, p, SEARCH_EX, { x: M + 0.5, y: 1.9, w: 0.95, h: 0.75, gap: 0.1, size: 20, states: ["faded", "faded", "faded", "faded", "faded", "faded", "done", "neutral", "neutral"], ptrs: [{ i: 6, label: "found", tone: "done" }] });
      L.code(s, p, "LINEAR-SEARCH(A, target)\n    for i ← 0 to n − 1\n        if A[i] = target\n            return i\n    return −1", { x: M, y: 3.75, w: 6.0, h: 2.2, size: 16 });
      L.table(s, [["Case", "Comparisons", "Big-O"], ["best: target first", "1", "O(1)"], ["worst: last or absent", "n", "O(n)"], ["searching for 38 here", "7", ""]], { x: 7.1, y: 3.75, w: 5.63, colW: [2.8, 1.6, 1.23], size: 16, monoCols: [1, 2], rowH: 0.5 });
    }, { min: 5, say: "Linear search ignores the order. It works on unsorted data, linked lists and anything you can walk through.", ask: "When is linear search the right choice? (Small or unsorted data, or a single search.)" });

    D.slide("Intuition: guess the number", (s, p, L) => {
      L.text(s, "I am thinking of a number from 1 to 100. After each guess I say “higher” or “lower”.", { x: M, y: 1.5, w: 12, h: 0.6, fontSize: 20 });
      L.table(s, [["Guess", "Answer", "Numbers still possible"], ["50", "higher", "51 – 100   (50 left)"], ["75", "lower", "51 – 74   (24 left)"], ["62", "higher", "63 – 74   (12 left)"], ["68", "lower", "63 – 67   (5 left)"], ["65", "higher", "66 – 67   (2 left)"], ["66", "correct", ""]], { x: M, y: 2.35, w: 7.0, colW: [1.4, 1.8, 3.8], monoCols: [0, 2], size: 16, rowH: 0.46 });
      L.callout(s, "Each guess in the middle removes about half of what is left. 100 numbers need at most 7 guesses, because 2⁷ = 128 ≥ 100.", { x: 8.0, y: 2.35, w: 4.73, h: 2.1, fontSize: 18 });
    }, { min: 4, say: "Play it with a student for a minute. Then reveal that this is binary search.", ask: "How many guesses for 1 to 1,000? (10.)" });

    D.slide("Binary search requires sorted input", (s, p, L) => {
      L.text(s, "Unsorted array, target 4. Binary search compares with the middle and discards a half.", { x: M, y: 1.5, w: 12, h: 0.5, fontSize: 19 });
      L.cells(s, p, [9, 4, 7, 1, 8], { x: M + 0.5, y: 2.5, w: 0.95, h: 0.75, gap: 0.1, size: 20, states: ["neutral", "neutral", "compare", "faded", "faded"], ptrs: [{ i: 2, label: "mid", tone: "compare" }] });
      L.bullets(s, ["mid = 2: 4 < 7, so discard the right half and search 9, 4.", "mid = 0: 4 < 9, so discard the right half again... and 4 is thrown away.", "Result: “not found”, although 4 is at index 1."], { x: M, y: 4.25, w: 7.5, h: 1.9, fontSize: 18, gap: 8 });
      L.callout(s, "Discarding half is only safe when the order guarantees the target cannot be in that half. That guarantee is sortedness.", { x: 8.4, y: 2.5, w: 4.33, h: 2.4, fontSize: 18, fill: C.fill.removed, lineColor: C.line.removed });
    }, { min: 4, say: "Always show the failure case; it makes the precondition memorable." });

    D.slide("Low, high and mid", (s, p, L) => {
      L.cells(s, p, SEARCH_EX, { x: M + 0.5, y: 1.9, w: 0.95, h: 0.75, gap: 0.1, size: 20, states: ["neutral", "neutral", "neutral", "neutral", "compare", "neutral", "neutral", "neutral", "neutral"], ptrs: [{ i: 0, label: "low", tone: "ink" }, { i: 4, label: "mid", tone: "compare" }, { i: 8, label: "high", tone: "ink" }] });
      L.bullets(s, [["low, high:", "the target, if present, is somewhere in A[low..high]."], ["mid = low + (high − low) / 2:", "the middle of that range."], ["A[mid] = target:", "found."], ["A[mid] < target:", "everything up to mid is too small: low ← mid + 1."], ["A[mid] > target:", "everything from mid on is too large: high ← mid − 1."], ["low > high:", "the range is empty: not found."]], { x: M, y: 3.6, w: 11.8, h: 3.0, fontSize: 18, gap: 6 });
    }, { min: 4, say: "The invariant in the first bullet is what makes the algorithm correct. Every update keeps it true.", watch: "Writing low = mid instead of mid + 1: A[mid] was already checked, and the loop can get stuck." });

    const b38 = S.binary(SEARCH_EX, 38);
    D.slide("Dry run: search for 38", (s, p, L) => {
      b38.rows.forEach((r, k) => {
        const y = 1.6 + k * 1.55;
        const states = SEARCH_EX.map((_, i) => (i === r.mid ? (r.act === "found" ? "done" : "compare") : i < r.lo || i > r.hi ? "faded" : "neutral"));
        L.cells(s, p, SEARCH_EX, { x: M, y, w: 0.72, h: 0.58, gap: 0.06, size: 16, states, idx: k === 0, ptrs: [{ i: r.mid, label: "mid", tone: r.act === "found" ? "done" : "compare" }] });
        L.text(s, `low = ${r.lo}, high = ${r.hi}, mid = ${r.mid}\nA[${r.mid}] = ${r.v}: ${r.act === "found" ? "found at index " + r.mid : r.act}`, { x: 7.8, y: y - 0.05, w: 4.93, h: 0.8, fontFace: F.mono, fontSize: 15 });
      });
      L.callout(s, `${b38.rows.length} comparisons. Linear search needed 7.`, { x: M, y: 1.6 + b38.rows.length * 1.55 + 0.2, w: 6.5, h: 0.65, fontSize: 17, fill: C.fill.done, lineColor: C.line.done });
    }, { min: 5, say: "Trace it on the board too, writing low, high and mid each time." });

    const b20 = S.binary(SEARCH_EX, 20);
    D.slide("Dry run: search for 20 (not present)", (s, p, L) => {
      const rows = [["low", "high", "mid", "A[mid]", "decision"]].concat(b20.rows.map((r) => [r.lo, r.hi, r.mid, r.v, r.act].map(String)));
      rows.push([String(b20.lo), String(b20.hi), "", "", "low > high: return −1"]);
      L.table(s, rows, { x: M, y: 1.5, w: 8.2, colW: [1.1, 1.1, 1.1, 1.3, 3.6], monoCols: [0, 1, 2, 3, 4], size: 16, rowH: 0.5 });
      L.callout(s, `${b20.rows.length} comparisons to prove 20 is absent. Linear search must check all 9 elements.`, { x: 9.2, y: 1.5, w: 3.53, h: 2.0, fontSize: 17 });
      L.text(s, "The loop stops when the range is empty. low then points to where 20 would be inserted: index 4, between 17 and 23.", { x: M, y: 5.0, w: 11.5, h: 0.8, fontSize: 17, color: C.ink2 });
    }, { min: 4, say: "The 'not found' case is where most bugs hide; trace the last two rows carefully." });

    D.slide("Why binary search is O(log n)", (s, p, L) => {
      const seq = [1000000]; while (seq[seq.length - 1] > 1) seq.push(Math.floor(seq[seq.length - 1] / 2));
      L.text(s, "Each comparison halves the range. Starting from 1,000,000 elements:", { x: M, y: 1.5, w: 12, h: 0.5, fontSize: 19 });
      L.text(s, seq.map((v) => v.toLocaleString("en-US")).join("  →  "), { x: M, y: 2.15, w: 12.1, h: 1.6, fontFace: F.mono, fontSize: 14, color: C.ink2 });
      L.table(s, [["n", "linear search (worst)", "binary search (worst)"], ["10", "10", "4"], ["1,000", "1,000", "10"], ["1,000,000", "1,000,000", "20"], ["1,000,000,000", "1,000,000,000", "30"]], { x: M, y: 3.95, w: 8.0, colW: [2.6, 2.8, 2.6], monoCols: [0, 1, 2], size: 16, rowH: 0.45, align: ["right", "right", "right"] });
      L.callout(s, `${seq.length - 1} halvings reach 1. The number of halvings is log₂ n, so at most about log₂ n + 1 comparisons.`, { x: 9.0, y: 3.95, w: 3.73, h: 2.25, fontSize: 17 });
    }, { min: 4, say: "Doubling n adds just one comparison. That is what logarithmic growth means." });

    D.slide("Pseudocode", (s, p, L) => {
      L.code(s, p, "BINARY-SEARCH(A, target)          ▷ A sorted in increasing order\n    low ← 0\n    high ← n − 1\n    while low ≤ high\n        mid ← low + (high − low) / 2\n        if A[mid] = target\n            return mid\n        else if A[mid] < target\n            low ← mid + 1\n        else\n            high ← mid − 1\n    return −1", { x: M, y: 1.5, w: 7.8, h: 4.9, size: 17 });
      L.bullets(s, ["≤ in the loop: when low = high one element is still unchecked.", "mid ± 1: A[mid] is already ruled out.", "low + (high − low) / 2 avoids overflow of low + high in C, C++ and Java."], { x: 8.75, y: 1.6, w: 3.98, h: 4.6, fontSize: 16, gap: 12 });
    }, { min: 3 });

    const side = ["Same loop in all three languages.", "Linear search: code/<language>/linear_search.*"];
    D.code("Implementation · C", "c", D.core("binary_search", "c"), side, { min: 2 });
    D.code("Implementation · C++", "cpp", D.core("binary_search", "cpp"), side.concat(["<algorithm> also offers std::binary_search and std::lower_bound."]), { min: 1 });
    D.code("Implementation · Python", "python", D.core("binary_search", "python"), side.concat(["(low + high) // 2 is safe: Python integers do not overflow."]), { min: 1 });

    D.slide("Linear versus binary search", (s, p, L) => {
      L.table(s, [["", "Linear search", "Binary search"], ["Precondition", "none", "sorted array"], ["Best case", "O(1)", "O(1)"], ["Worst case", "O(n)", "O(log n)"], ["Extra space", "O(1)", "O(1) iterative"], ["Works on linked lists?", "yes", "not efficiently (no O(1) access to the middle)"], ["Good for", "small, unsorted, one-off searches", "many searches on sorted data"]], { x: M, y: 1.5, w: W - 2 * M, colW: [3.0, 4.0, 5.13], size: 16, rowH: 0.55, boldFirst: true });
      L.text(s, "Sorting first costs O(n log n) (Lecture 6), so it pays off only if you will search many times.", { x: M, y: 5.6, w: 12, h: 0.6, fontSize: 17, color: C.ink2 });
    }, { min: 3 });
    mistakes(D, [
      ["while low < high", "Misses the last remaining element", "while low ≤ high"],
      ["low ← mid (or high ← mid)", "Can loop forever on two elements", "mid + 1 and mid − 1"],
      ["Binary search on unsorted data", "Discarded half may hold the target", "Sort first, or use linear search"],
      ["mid ← (low + high) / 2 in C/C++", "low + high can overflow for huge arrays", "low + (high − low) / 2"]
    ], { min: 3 });
    practice(D, ["In a sorted array with duplicates, find the first index of the target: [1, 3, 3, 3, 5], target 3 gives 1.", "At most how many comparisons does binary search need for 1,000 elements? For 1,000,000?", "Find ⌊√x⌋ for a non-negative integer x without a square-root function, in O(log x)."], { min: 3, answer: "(a) On a match, record mid and keep searching left. (b) 10 and 20. (c) Binary search on the answer in [0, x]." });
    summary(D, ["Linear search: check each element, O(n), no precondition.", "Binary search: compare with the middle, discard half, O(log n).", "Binary search is only correct on sorted data.", "Track low, high and mid; update with mid ± 1; stop when low > high.", "Doubling n adds one comparison to binary search."], "Sorting: bubble, selection and insertion sort.", { min: 2 });
    D.section("Appendix");
    ["c", "cpp", "python"].forEach((lg) => D.code("Appendix · linear search in " + { c: "C", cpp: "C++", python: "Python" }[lg], lg, D.core("linear_search", lg), null, { min: 0 }, "appendix"));
  }
};

/* =========================================================== Lecture 5 */
const L5 = {
  num: 5, title: "Sorting Algorithms: Fundamentals",
  practice: [
    { q: "Sort [4, 3, 2, 1] with bubble sort. How many comparisons and swaps?", a: "Passes: [3, 2, 1, 4] (3 swaps), [2, 1, 3, 4] (2 swaps), [1, 2, 3, 4] (1 swap). Comparisons 3 + 2 + 1 = 6, swaps 6 = n(n − 1)/2, the worst case." },
    { q: "How many comparisons does insertion sort make on the already-sorted [1, 2, 3, 4, 5]? Selection sort?", a: "Insertion sort: 4 (each key compares once with its left neighbour and stops): the O(n) best case. Selection sort: 4 + 3 + 2 + 1 = 10, because it always scans the whole unsorted part." },
    { q: "Which of the three sorts would you choose for an array that is sorted except for two neighbouring elements that are swapped? Why?", a: "Insertion sort (or bubble sort with the early-exit flag): it does about n comparisons and one shift. Selection sort would still do about n²/2 comparisons." }
  ],
  build(D) {
    D.section("Lecture 5");
    D.title({ title: "Sorting Algorithms: Fundamentals", sub: "Bubble, selection and insertion sort: three simple ideas, compared by what they do, not by memorised code." }, { min: 1 });
    objectives(D, ["State the idea behind bubble, selection and insertion sort.", "Dry-run each one and count comparisons and swaps.", "Give best, average and worst cases and auxiliary space.", "Choose between them for a given input."], { min: 2 });

    D.slide("What sorting gives us", (s, p, L) => {
      L.cells(s, p, SORT_EX, { x: M + 0.3, y: 1.85, w: 0.8, h: 0.7, size: 20, idx: false });
      L.arrow(s, p, 6.8, 2.2, 7.3, 2.2, C.ink2, { width: 2 });
      L.cells(s, p, [1, 2, 3, 5, 8, 9], { x: 7.45, y: 1.85, w: 0.8, h: 0.7, size: 20, idx: false, states: Array(6).fill("done") });
      L.bullets(s, [["Faster searching:", "binary search needs sorted data (Lecture 4)."], ["Grouping:", "equal values become neighbours, so duplicates are easy to find."], ["Order statistics:", "the smallest, largest and median are at known positions."], ["Stable sort:", "keeps equal elements in their original order. Matters when sorting records by one field."]], { x: M, y: 3.2, w: 11.8, h: 3.0, fontSize: 18, gap: 10 });
    }, { min: 3, say: "We sort in increasing order throughout." });

    const bub = S.bubble(SORT_EX);
    D.slide("Bubble sort: the first pass", (s, p, L) => {
      L.text(s, "Compare neighbours left to right; swap if the left one is larger. The largest value bubbles to the end.", { x: M, y: 1.4, w: 12, h: 0.5, fontSize: 18 });
      bub.passes[0].steps.forEach((st, k) => {
        const y = 2.05 + k * 0.82;
        const states = st.after.map((_, i) => (i === st.j || i === st.j + 1 ? (st.swap ? "current" : "compare") : "neutral"));
        arrRow(s, p, L, st.after, M, y, states, { w: 0.58, h: 0.5, size: 15 });
        L.text(s, `${st.before[st.j]} vs ${st.before[st.j + 1]}: ${st.swap ? "swap" : "no swap"}`, { x: 4.65, y: y + 0.08, w: 2.6, h: 0.4, fontFace: F.mono, fontSize: 14, color: st.swap ? C.tone.current : C.ink2 });
      });
      L.callout(s, `After pass 1: [${bub.passes[0].after.join(", ")}]. 9 is in its final place, so the next pass stops one position earlier.`, { x: 7.6, y: 2.05, w: 5.13, h: 1.6, fontSize: 17 });
      L.legend(s, p, 7.6, 4.0, ["compare", "current"]);
      L.text(s, "amber = the pair just swapped", { x: 7.6, y: 4.35, w: 5, h: 0.3, fontSize: 12, color: C.ink3 });
    }, { min: 4, say: "Each row is the array after one comparison. Amber pairs were swapped; blue pairs were compared and left alone." });

    D.slide("Bubble sort: all passes", (s, p, L) => {
      const rows = [["Pass", "Array after the pass", "Swaps", "Fixed at the end"]];
      let fixed = [];
      bub.passes.forEach((ps, k) => { const sw = ps.steps.filter((x) => x.swap).length; fixed = ps.after.slice(SORT_EX.length - 1 - k); rows.push([String(k + 1), "[" + ps.after.join(", ") + "]", String(sw), sw ? fixed.join(", ") : "no swaps: stop"]); });
      L.table(s, rows, { x: M, y: 1.5, w: 9.0, colW: [1.0, 3.6, 1.2, 3.2], monoCols: [0, 1, 2], size: 16, rowH: 0.5 });
      L.callout(s, `Total: ${bub.comps} comparisons, ${bub.swaps} swaps. Pass ${bub.passes.length} made no swaps, so the early-exit check stopped the sort before the last possible pass.`, { x: 9.9, y: 1.5, w: 2.83, h: 3.2, fontSize: 16 });
    }, { min: 3, say: "Point out the early exit. Without it, bubble sort always does n − 1 passes." });

    const sel = S.selection(SORT_EX);
    D.slide("Selection sort: find the minimum, swap it forward", (s, p, L) => {
      let arr = SORT_EX.slice();
      sel.passes.forEach((ps, k) => {
        const y = 1.55 + k * 0.95;
        const states = arr.map((_, i) => (i < ps.i ? "done" : i === ps.minIdx ? "current" : i === ps.i ? "compare" : "neutral"));
        arrRow(s, p, L, arr, M, y, states, { w: 0.6, h: 0.5, size: 15 });
        L.text(s, `pass ${k + 1}: min of [${arr.slice(ps.i).join(", ")}] is ${ps.minVal}` + (ps.swapped ? `, swap into index ${ps.i}` : ", already in place"), { x: 4.8, y: y + 0.08, w: 5.4, h: 0.4, fontFace: F.mono, fontSize: 13 });
        arr = ps.after;
      });
      L.callout(s, `Comparisons: ${sel.comps} (always n(n − 1)/2). Swaps: ${sel.swaps}, at most one per pass.`, { x: 10.35, y: 1.55, w: 2.38, h: 2.6, fontSize: 15 });
      L.legend(s, p, M, 6.4, ["current", "compare", "done"]);
    }, { min: 5, say: "Amber is the minimum found in that pass; blue is the position it goes to. Green is the growing sorted part.", ask: "Does selection sort finish early on sorted input? (No: it still scans everything.)" });

    const ins = S.insertion(SORT_EX);
    D.slide("Insertion sort: insert each key into the sorted part", (s, p, L) => {
      let arr = SORT_EX.slice();
      ins.passes.forEach((ps, k) => {
        const y = 1.55 + k * 0.95;
        const states = arr.map((_, i) => (i === ps.i ? "current" : i < ps.i ? "done" : "neutral"));
        arrRow(s, p, L, arr, M, y, states, { w: 0.6, h: 0.5, size: 15 });
        L.text(s, `key ${ps.key}: ${ps.shifts ? `shift ${ps.shifts}, insert at ${ps.pos}` : "no shift, stays at " + ps.pos}`, { x: 4.8, y: y + 0.08, w: 4.4, h: 0.4, fontFace: F.mono, fontSize: 14 });
        arr = ps.after;
      });
      arrRow(s, p, L, arr, M, 1.55 + ins.passes.length * 0.95, Array(6).fill("done"), { w: 0.6, h: 0.5, size: 15 });
      L.callout(s, `Comparisons: ${ins.comps}. Shifts: ${ins.shifts}. A key stops at the first element that is not larger, so sorted input needs only n − 1 comparisons.`, { x: 9.4, y: 1.55, w: 3.33, h: 2.9, fontSize: 15 });
    }, { min: 5, say: "Each row shows the array before inserting the amber key. Green is the sorted part. Use the card-sorting analogy.", watch: "Students who swap instead of shift; both work, shifting does fewer writes." });

    D.slide("Comparisons versus swaps", (s, p, L) => {
      L.text(s, "Sorting [5, 2, 8, 1, 9, 3]:", { x: M, y: 1.45, w: 6, h: 0.45, fontSize: 19 });
      L.table(s, [["Algorithm", "Comparisons", "Swaps or shifts"], ["Bubble sort", String(bub.comps), bub.swaps + " swaps"], ["Selection sort", String(sel.comps), sel.swaps + " swaps"], ["Insertion sort", String(ins.comps), ins.shifts + " shifts"]], { x: M, y: 2.0, w: 7.5, colW: [3.0, 2.0, 2.5], monoCols: [1, 2], size: 18, rowH: 0.55 });
      L.bullets(s, ["A swap writes three values; a shift writes one.", "Selection sort makes the fewest swaps, but never saves comparisons.", "Insertion sort adapts to the input: fewer inversions, less work.", "Counting both on small examples is how you compare algorithms without a computer."], { x: M, y: 4.4, w: 11.8, h: 2.0, fontSize: 17, gap: 6 });
    }, { min: 4, say: "These numbers come from the dry runs on the previous slides. Ask students to verify one of them." });

    D.slide("Pseudocode", (s, p, L) => {
      const blocks = [["Bubble sort", "for pass ← 0 to n − 2\n  swapped ← false\n  for j ← 0 to n − 2 − pass\n    if A[j] > A[j+1]\n      swap A[j], A[j+1]\n      swapped ← true\n  if not swapped: stop"], ["Selection sort", "for i ← 0 to n − 2\n  min ← i\n  for j ← i + 1 to n − 1\n    if A[j] < A[min]\n      min ← j\n  swap A[i], A[min]"], ["Insertion sort", "for i ← 1 to n − 1\n  key ← A[i]\n  j ← i − 1\n  while j ≥ 0 and A[j] > key\n    A[j+1] ← A[j]\n    j ← j − 1\n  A[j+1] ← key"]];
      blocks.forEach((b, i) => { const x = M + i * 4.1; L.label(s, b[0], { x, y: 1.4, w: 3.8 }); L.code(s, p, b[1], { x, y: 1.75, w: 3.9, h: 3.4, size: 14 }); });
      L.text(s, "Bubble: neighbours swap. Selection: the minimum jumps forward. Insertion: larger values slide right.", { x: M, y: 5.45, w: 12.1, h: 0.7, fontSize: 18 });
    }, { min: 4, say: "This is pseudocode, not three languages side by side. Ask students to name the one idea that distinguishes each." });

    const side = ["Save the key before shifting: the shift overwrites A[i].", "The j ≥ 0 test comes first so A[−1] is never read.", "Bubble and selection sort: appendix."];
    D.code("Implementation · insertion sort in C", "c", D.core("insertion_sort", "c"), side, { min: 2 });
    D.code("Implementation · insertion sort in C++", "cpp", D.core("insertion_sort", "cpp"), side, { min: 1 });
    D.code("Implementation · insertion sort in Python", "python", D.core("insertion_sort", "python"), side.concat(["In Python A[-1] is legal (the last element), so a missing j ≥ 0 check is a silent bug."]), { min: 1 });

    D.slide("Best, average and worst cases", (s, p, L) => {
      L.table(s, [["", "Best", "Average", "Worst", "Extra space", "Stable"], ["Bubble (with early exit)", "O(n)", "O(n²)", "O(n²)", "O(1)", "yes"], ["Selection", "O(n²)", "O(n²)", "O(n²)", "O(1)", "no"], ["Insertion", "O(n)", "O(n²)", "O(n²)", "O(1)", "yes"]], { x: M, y: 1.5, w: W - 2 * M, colW: [3.4, 1.6, 1.8, 1.6, 2.0, 1.73], monoCols: [1, 2, 3, 4], size: 17, rowH: 0.6, boldFirst: true });
      L.bullets(s, [["Best case:", "already sorted input. Bubble stops after one pass; insertion compares each key once."], ["Worst case:", "reverse-sorted input. Every pair is out of order: n(n − 1)/2 swaps or shifts."], ["Extra space:", "all three sort in place, using only a few variables."], ["Choose:", "insertion sort for small or nearly sorted data; selection sort when writes are expensive; for large data, merge sort (next lecture)."]], { x: M, y: 4.2, w: 11.8, h: 2.4, fontSize: 17, gap: 6 });
    }, { min: 4 });
    mistakes(D, [
      ["Inner loop j to n − 1 in bubble sort", "Reads A[j + 1] past the end", "j runs to n − 2 − pass"],
      ["Forget to save the key (insertion)", "The first shift overwrites it", "key ← A[i] before the loop"],
      ["Swap inside the inner loop (selection)", "Turns it into a different, slower sort", "Track the index; swap once per pass"],
      ["Memorise code without the idea", "Small changes break it", "Say the idea, then derive the loops"]
    ], { min: 3 });
    D.slide("Worked problem: the worst case", (s, p, L) => {
      const w = S.bubble([4, 3, 2, 1]);
      const rows = [["Pass", "After the pass", "Swaps"]].concat(w.passes.map((ps, k) => [String(k + 1), "[" + ps.after.join(", ") + "]", String(ps.steps.filter((x) => x.swap).length)]));
      L.text(s, "Bubble sort [4, 3, 2, 1]: every pair is out of order.", { x: M, y: 1.45, w: 12, h: 0.5, fontSize: 19 });
      L.table(s, rows, { x: M, y: 2.1, w: 6.0, colW: [1.2, 3.2, 1.6], monoCols: [0, 1, 2], size: 17, rowH: 0.5 });
      L.callout(s, `Comparisons ${w.comps}, swaps ${w.swaps}: 3 + 2 + 1 = n(n − 1)/2 with n = 4. For n = 10,000 that is about 50 million swaps.`, { x: 7.2, y: 2.1, w: 5.53, h: 2.0, fontSize: 17 });
      L.text(s, "Insertion sort on the same input also makes 6 shifts; selection sort makes 6 comparisons but only 2 swaps.", { x: M, y: 4.9, w: 12, h: 0.8, fontSize: 17, color: C.ink2 });
    }, { min: 4 });
    practice(D, ["Sort [4, 3, 2, 1] with bubble sort by hand. Count comparisons and swaps. (Check against the slide.) Then do the same with insertion sort.", "How many comparisons does insertion sort make on the already-sorted [1, 2, 3, 4, 5]? Selection sort?", "Which sort would you choose for an array that is sorted except for two neighbouring elements that are swapped? Why?"], { min: 3, answer: "(a) Bubble: 6 comparisons, 6 swaps; insertion: 6 comparisons, 6 shifts. (b) Insertion 4, selection 10. (c) Insertion sort: about n comparisons and one shift." });
    summary(D, ["Bubble: swap neighbours; the largest value bubbles to the end each pass.", "Selection: find the minimum of the unsorted part, swap it into place.", "Insertion: shift larger values right and drop the key into the gap.", "All three are O(n²) in the worst case and sort in place with O(1) extra space.", "Bubble (with early exit) and insertion are O(n) on sorted input."], "Merge sort: divide and conquer, and O(n log n).", { min: 2 });
    D.section("Appendix");
    [["bubble_sort", "Bubble sort"], ["selection_sort", "Selection sort"]].forEach(([t, nm]) => ["c", "cpp", "python"].forEach((lg) => D.code(`Appendix · ${nm} in ${{ c: "C", cpp: "C++", python: "Python" }[lg]}`, lg, D.core(t, lg), null, { min: 0 }, "appendix")));
  }
};

module.exports = [L1, L2, L3, L4, L5];
