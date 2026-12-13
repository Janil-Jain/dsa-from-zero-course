/* ==========================================================================
   Visual Lab: the 18 visualisations.

   Each visualisation is a definition object registered with DSAViz.register.
   Its frames(p, state) function returns a list of frames computed in advance,
   so Previous/Next/Play are deterministic: the same input always gives the
   same steps. A frame is a plain object:

     { items:   [{ key, x, y, svg, enter:[dx,dy] }]   keyed shapes; when a key
                                                       moves between frames it
                                                       slides (CSS transition)
       back:    "<svg markup>"   drawn behind the items (grid, edges, labels)
       front:   "<svg markup>"   drawn in front (pointers)
       html:    "<html>"         instead of SVG (problem-solving method)
       caption: "<html>"         what changed in this step
       vars:    [[label, value]] small table of variables
       view:    [w, h]           SVG viewBox size (defaults to def.view)
       opStart: true             first frame of a user action }

   Colour states used everywhere: neutral, current, compare, done, removed,
   faded, empty. They map to CSS classes .s-<state> in css/style.css.
   ========================================================================== */
(function () {
  "use strict";

  var V = (window.DSAViz = { list: [], byId: {} });
  function register(def) { def.n = V.list.length + 1; V.list.push(def); V.byId[def.id] = def; }

  /* ---------------------------------------------------------------- helpers */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function r(n) { return Math.round(n * 10) / 10; }
  function rect(x, y, w, h, cls, extra) {
    return '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" rx="3" class="' + cls + '"' + (extra ? " " + extra : "") + "/>";
  }
  function txt(x, y, t, cls, extra) {
    return '<text x="' + r(x) + '" y="' + r(y) + '" class="' + (cls || "") + '"' + (extra ? " " + extra : "") + ">" + esc(t) + "</text>";
  }
  function ln(x1, y1, x2, y2, cls, marker) {
    return '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '" class="' + cls + '"' + (marker ? ' marker-end="url(#' + marker + ')"' : "") + "/>";
  }
  function path(d, cls, marker) {
    return '<path d="' + d + '" class="' + cls + '"' + (marker ? ' marker-end="url(#' + marker + ')"' : "") + "/>";
  }
  function circle(cx, cy, rad, cls) {
    return '<circle cx="' + r(cx) + '" cy="' + r(cy) + '" r="' + rad + '" class="' + cls + '"/>';
  }
  function stCls(st) { return "s-" + (st === "faded" ? "neutral" : st || "neutral"); }
  function cellSvg(w, h, val, st) {
    var inner = rect(0, 0, w, h, stCls(st)) + txt(w / 2, h / 2 + 1, val, "t-val");
    return st === "faded" ? '<g class="s-faded">' + inner + "</g>" : inner;
  }
  function cellItem(key, x, y, w, h, val, st, enter) {
    return { key: key, x: x, y: y, svg: cellSvg(w, h, val, st), enter: enter };
  }
  /* Pointers drawn under cells. list: [{cx, label, tone}] */
  function pointers(list, yBottom) {
    var out = "", byX = {};
    list.forEach(function (p) {
      var k = Math.round(p.cx);
      (byX[k] = byX[k] || []).push(p);
    });
    Object.keys(byX).forEach(function (k) {
      var group = byX[k], cx = +k;
      var label = group.map(function (g) { return g.label; }).join(" = ");
      var tone = group[0].tone;
      out += ln(cx, yBottom + 26, cx, yBottom + 6, "l-ptr-" + tone);
      out += path("M" + (cx - 5) + "," + (yBottom + 12) + " L" + cx + "," + (yBottom + 5) + " L" + (cx + 5) + "," + (yBottom + 12), "l-ptr-" + tone);
      out += txt(cx, yBottom + 42, label, "t-ptr t-ptr-" + tone);
    });
    return out;
  }
  function rowStart(n, w, gap, W) { return (W - (n * w + (n - 1) * gap)) / 2; }
  function list(a) { return "[" + a.join(", ") + "]"; }
  function code(s) { return "<code>" + esc(s) + "</code>"; }
  function b(s) { return "<b>" + esc(s) + "</b>"; }

  function parseNums(str, o) {
    o = o || {};
    var min = o.min == null ? -99 : o.min, max = o.max == null ? 99 : o.max;
    var parts = String(str).split(/[\s,]+/).filter(Boolean);
    if (parts.length < (o.minLen || 1)) throw new Error("Enter at least " + (o.minLen || 1) + " whole numbers, separated by commas.");
    if (parts.length > (o.maxLen || 10)) throw new Error("Use at most " + (o.maxLen || 10) + " numbers so the diagram stays readable.");
    return parts.map(function (p) {
      if (!/^-?\d+$/.test(p)) throw new Error("“" + p + "” is not a whole number.");
      var v = parseInt(p, 10);
      if (v < min || v > max) throw new Error("Keep every value between " + min + " and " + max + ".");
      return v;
    });
  }
  function parseInt1(str, min, max, name) {
    var s = String(str).trim();
    if (!/^-?\d+$/.test(s)) throw new Error(name + " must be a whole number.");
    var v = parseInt(s, 10);
    if (v < min || v > max) throw new Error(name + " must be between " + min + " and " + max + ".");
    return v;
  }
  function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }

  V.util = { esc: esc, rect: rect, txt: txt, ln: ln, path: path, circle: circle, cellSvg: cellSvg, pointers: pointers };

  /* =========================================================================
     1. Complexity
     ========================================================================= */
  var CLASSES = [
    { id: "1", name: "O(1)", f: function () { return 1; }, cls: "1",
      say: "Constant time: the work does not depend on n. Reading " + code("arr[i]") + " or computing " + code("n(n+1)/2") + " takes the same few steps for 10 elements or 10 million." },
    { id: "log", name: "O(log n)", f: function (n) { return Math.log2(Math.max(n, 1)); }, cls: "log",
      say: "Logarithmic: every step halves what is left, as in binary search. Doubling n adds just <b>one</b> step." },
    { id: "n", name: "O(n)", f: function (n) { return n; }, cls: "n",
      say: "Linear: a fixed amount of work per element, as in linear search or summing an array. Doubling n doubles the work." },
    { id: "nlog", name: "O(n log n)", f: function (n) { return n * Math.log2(Math.max(n, 1)); }, cls: "nlog",
      say: "n log n: about log₂ n rounds with n work in each, as in merge sort. Doubling n slightly more than doubles the work." },
    { id: "n2", name: "O(n²)", f: function (n) { return n * n; }, cls: "n2",
      say: "Quadratic: work for every pair of elements, as in two nested loops or bubble sort. Doubling n multiplies the work by <b>four</b>." }
  ];
  function fmtNum(v) {
    if (v >= 1e12) return (v / 1e12).toFixed(1) + "×10¹²";
    if (v >= 1e9) return (v / 1e9).toFixed(1) + "×10⁹";
    if (v >= 1e6) return (v / 1e6).toFixed(1) + "×10⁶";
    if (v >= 1000) return Math.round(v).toLocaleString("en-US");
    if (Math.abs(v - Math.round(v)) < 0.05) return String(Math.round(v));
    return v.toFixed(1);
  }

  register({
    id: "complexity", lecture: 1, title: "Complexity analysis",
    intro: "Big-O describes how the number of steps grows as the input size n grows. It ignores constant factors and small inputs, and keeps the shape of the growth.",
    example: "Summing 1 to n with a loop does n additions: O(n). The formula n(n+1)/2 does three operations for any n: O(1). Both are correct; one scales much better.",
    complexity: [["Best for large n", "O(1)"], ["", "O(log n)"], ["", "O(n)"], ["", "O(n log n)"], ["Worst for large n", "O(n²)"]],
    cxNote: "Time complexity counts steps, not seconds. Actual running time also depends on the machine, the language, the compiler and constant factors.",
    code: ["complexity"],
    view: [760, 340],
    inputs: [
      { id: "n", label: "Input size n", type: "range", min: 2, max: 64, value: 16, live: true },
      { id: "scale", label: "Vertical axis", type: "select", value: "fit", live: true,
        options: [["fit", "Up to 2 · n log₂ n"], ["full", "Up to n²"]] }
    ],
    frames: function (p) {
      var n = +p.n, W = 760, X0 = 64, Y0 = 24, CW = 470, CH = 260;
      var ymax = p.scale === "full" ? n * n : Math.max(8, 2 * n * Math.log2(n));
      function sx(x) { return X0 + (x / n) * CW; }
      function sy(y) { return Y0 + CH - (y / ymax) * CH; }
      function axes() {
        var s = "";
        for (var g = 1; g <= 4; g++) s += ln(X0, Y0 + CH - (g * CH) / 4, X0 + CW, Y0 + CH - (g * CH) / 4, "l-grid");
        s += ln(X0, Y0, X0, Y0 + CH, "l-axis") + ln(X0, Y0 + CH, X0 + CW, Y0 + CH, "l-axis");
        s += txt(X0 - 8, Y0 + CH + 4, "0", "t-sm t-end") + txt(X0 - 8, Y0 + 4, fmtNum(ymax), "t-sm t-end") + txt(X0 - 8, Y0 + CH / 2 + 4, fmtNum(ymax / 2), "t-sm t-end");
        s += txt(sx(n), Y0 + CH + 18, String(n), "t-sm t-mid") + txt(sx(n / 2), Y0 + CH + 18, fmtNum(n / 2), "t-sm t-mid");
        s += txt(X0 + CW / 2, Y0 + CH + 36, "input size n", "t-lbl t-mid");
        s += txt(18, Y0 + CH / 2, "steps", "t-lbl t-mid", 'transform="rotate(-90 18 ' + (Y0 + CH / 2) + ')"');
        return s;
      }
      function curve(c, dim) {
        var pts = [], steps = 160, clipped = false;
        for (var i = 0; i <= steps; i++) {
          var x = 1 + ((n - 1) * i) / steps, y = c.f(x);
          if (y > ymax) {
            var xPrev = 1 + ((n - 1) * (i - 1)) / steps, yPrev = c.f(xPrev);
            var t = (ymax - yPrev) / (y - yPrev || 1);
            pts.push(sx(xPrev + t * (x - xPrev)) + "," + sy(ymax));
            clipped = true; break;
          }
          pts.push(r(sx(x)) + "," + r(sy(y)));
        }
        return { svg: '<polyline points="' + pts.join(" ") + '" class="curve c-' + c.cls + (dim ? " curve-dim" : "") + '"/>', clipped: clipped };
      }
      function legend(focus) {
        var s = txt(570, 40, "At n = " + n, "t-head");
        CLASSES.forEach(function (c, i) {
          var y = 72 + i * 40, dim = focus != null && focus !== i;
          s += '<g' + (dim ? ' class="s-faded"' : "") + ">";
          s += ln(570, y - 5, 596, y - 5, "curve c-" + c.cls);
          s += txt(606, y, c.name, "t-lbl") + txt(744, y, fmtNum(c.f(n)) + " steps", "t-sm t-end");
          s += "</g>";
        });
        s += txt(570, 290, "Doubling n to " + 2 * n + ":", "t-sm");
        if (focus != null) {
          var c = CLASSES[focus];
          s += txt(570, 310, fmtNum(c.f(n)) + " → " + fmtNum(c.f(2 * n)) + " steps", "t-lbl t-mono");
        } else {
          s += txt(570, 310, "n² goes " + fmtNum(n * n) + " → " + fmtNum(4 * n * n), "t-lbl t-mono");
        }
        return s;
      }
      var frames = [];
      var all = "", clippedNames = [];
      CLASSES.forEach(function (c) { var cv = curve(c, false); all += cv.svg; if (cv.clipped) clippedNames.push(c.name); });
      frames.push({
        back: axes() + all + legend(null),
        caption: "Five growth rates for inputs up to n = " + n + ". Drag the slider to change n. " +
          (clippedNames.length ? clippedNames.join(" and ") + " run off the top of the chart: switch the vertical axis to see all of it. " : "") +
          "Press Next to look at each one.",
        vars: [["n", n]]
      });
      CLASSES.forEach(function (c, i) {
        var s = "";
        CLASSES.forEach(function (d, j) { if (j !== i) s += curve(d, true).svg; });
        s += curve(c, false).svg;
        frames.push({
          back: axes() + s + legend(i),
          caption: "<b>" + c.name + "</b>. " + c.say,
          vars: [["n", n], [c.name + " at n", fmtNum(c.f(n))], ["at 2n", fmtNum(c.f(2 * n))]]
        });
      });
      return frames;
    },
    extra: function (p) {
      var n = +p.n;
      var rows = CLASSES.map(function (c) {
        return "<tr><td>" + c.name + "</td><td class='num'>" + fmtNum(c.f(n)) + "</td><td class='num'>" + fmtNum(c.f(2 * n)) + "</td><td class='num'>" + fmtNum(c.f(1e6)) + "</td></tr>";
      }).join("");
      return "<table><thead><tr><th>Growth</th><th class='num'>steps at n = " + n + "</th><th class='num'>at n = " + 2 * n + "</th><th class='num'>at n = 1,000,000</th></tr></thead><tbody>" + rows + "</tbody></table>" +
        "<p class='callout'><strong>Complexity is not running time.</strong> A common rough estimate is about 10⁸ simple steps per second. At n = 1,000,000 that makes O(n) about 0.01 s and O(n²) (10¹² steps) close to three hours, but the real numbers depend on the machine, the language and the constant factors Big-O hides. For small n, an O(n²) algorithm can even be faster than an O(n log n) one.</p>" +
        "<p class='callout'><strong>Space complexity</strong> counts extra memory the same way: a few variables is O(1); a second array of n elements is O(n).</p>";
    }
  });

  /* =========================================================================
     2. Arrays
     ========================================================================= */
  var ARR_CAP = 8;
  register({
    id: "arrays", lecture: 2, title: "Arrays",
    intro: "An array stores elements one after another in a single block, each in a numbered slot called an index. Because the slots are equally sized and consecutive, the position of any index can be calculated directly.",
    example: "In [7, 3, 9, 1, 5], arr[0] is 7 and arr[2] is 9. The last index is size − 1 = 4, not 5.",
    complexity: [["Access arr[i]", "O(1)"], ["Update arr[i]", "O(1)"], ["Traverse", "O(n)"], ["Search (unsorted)", "O(n)"], ["Insert / delete at i", "O(n)"], ["Insert at end (if room)", "O(1)"]],
    cxNote: "Insertion and deletion are O(n) because later elements must shift. At the end of the array nothing shifts.",
    code: ["arrays"],
    view: [760, 270],
    inputs: [
      { id: "arr", label: "Array (up to 7 values)", type: "text", value: "7, 3, 9, 1, 5" },
      { id: "op", label: "Operation", type: "select", value: "access", options: [["access", "Access arr[i]"], ["traverse", "Traverse (sum)"], ["update", "Update arr[i] = v"], ["search", "Search for v"], ["insert", "Insert v at index i"], ["delete", "Delete index i"]] },
      { id: "i", label: "Index i", type: "number", value: 2, showIf: function (p) { return ["access", "update", "insert", "delete"].indexOf(p.op) >= 0; } },
      { id: "v", label: "Value v", type: "number", value: 4, showIf: function (p) { return ["update", "search", "insert"].indexOf(p.op) >= 0; } }
    ],
    frames: function (p) {
      var vals = parseNums(p.arr, { maxLen: 7 });
      var W = 760, CW = 64, CH = 52, GAP = 8, Y = 64, x0 = rowStart(ARR_CAP, CW, GAP, W);
      var els = vals.map(function (v, k) { return { id: "e" + k, v: v, slot: k, st: "neutral" }; });
      var nextId = vals.length, frames = [];
      function sx(slot) { return x0 + slot * (CW + GAP); }
      function snap(caption, vars, ptrs, extraBack) {
        var size = els.length, back = "";
        for (var s = 0; s < ARR_CAP; s++) {
          back += rect(sx(s), Y, CW, CH, "s-empty") + txt(sx(s) + CW / 2, Y - 10, String(s), "t-idx");
          back += txt(sx(s) + CW / 2, Y + CH + 20, String(1000 + 4 * s), "t-idx");
        }
        back += txt(x0 - 12, Y - 10, "index", "t-sm t-end") + txt(x0 - 12, Y + CH + 20, "address", "t-sm t-end");
        back += txt(x0, Y + CH + 96, "size = " + size + ", capacity = " + ARR_CAP + ". Addresses are illustrative: start at 1000, 4 bytes per element.", "t-sm");
        frames.push({
          items: els.map(function (e) { return cellItem(e.id, sx(e.slot), Y, CW, CH, e.v, e.st, e.enter); }),
          back: back + (extraBack || ""),
          front: pointers((ptrs || []).map(function (q) { return { cx: sx(q.slot) + CW / 2, label: q.label, tone: q.tone }; }), Y + CH + 24),
          caption: caption, vars: vars || []
        });
        els.forEach(function (e) { delete e.enter; });
      }
      function reset() { els.forEach(function (e) { e.st = "neutral"; }); }
      var n = vals.length, op = p.op;
      snap("An array of " + n + " elements in a block of " + ARR_CAP + " slots. Indices start at 0, so the last element is at index " + (n - 1) + ".", [["size", n]]);
      if (op === "access" || op === "update") {
        var i = parseInt1(p.i, -99, 99, "Index i");
        if (i < 0 || i >= n) {
          snap("Index " + i + " is outside 0.." + (n - 1) + ". C does not check this (reading it is undefined behaviour), " + code("vector[]") + " in C++ does not check either, and Python raises " + code("IndexError") + ".", [["i", i], ["valid", "0.." + (n - 1)]]);
          return frames;
        }
        els[i].st = "compare";
        snap("To find arr[" + i + "], compute its address: base + i × size = 1000 + " + i + " × 4 = " + (1000 + 4 * i) + ". No searching through the other elements.", [["i", i], ["address", 1000 + 4 * i]], [{ slot: i, label: "i", tone: "compare" }]);
        if (op === "access") {
          els[i].st = "done";
          snap("arr[" + i + "] = " + els[i].v + ". One calculation however long the array is: O(1).", [["i", i], ["arr[i]", els[i].v]], [{ slot: i, label: "i", tone: "done" }]);
        } else {
          var v = parseInt1(p.v, -99, 99, "Value v"), old = els[i].v;
          els[i].v = v; els[i].st = "done";
          snap("arr[" + i + "] = " + v + " overwrites " + old + ". Updating is also a single step: O(1).", [["i", i], ["old", old], ["new", v]], [{ slot: i, label: "i", tone: "done" }]);
        }
      } else if (op === "traverse") {
        var sum = 0;
        for (var k = 0; k < n; k++) {
          reset(); for (var d = 0; d < k; d++) els[d].st = "faded";
          els[k].st = "current"; sum += els[k].v;
          snap("Visit index " + k + ": add " + els[k].v + " to the running sum.", [["i", k], ["sum", sum]], [{ slot: k, label: "i", tone: "current" }]);
        }
        reset(); els.forEach(function (e) { e.st = "done"; });
        snap("Every element was visited once: " + n + " steps for " + n + " elements, so traversal is O(n). Sum = " + sum + ".", [["sum", sum], ["steps", n]]);
      } else if (op === "search") {
        var t = parseInt1(p.v, -99, 99, "Value v"), found = -1;
        for (var s2 = 0; s2 < n; s2++) {
          reset(); for (var d2 = 0; d2 < s2; d2++) els[d2].st = "faded";
          els[s2].st = "compare";
          var hit = els[s2].v === t;
          snap("Is arr[" + s2 + "] = " + els[s2].v + " equal to " + t + "? " + (hit ? "Yes." : "No, move to the next index."), [["i", s2], ["comparisons", s2 + 1]], [{ slot: s2, label: "i", tone: "compare" }]);
          if (hit) { found = s2; break; }
        }
        reset();
        if (found >= 0) { els[found].st = "done"; snap("Found " + t + " at index " + found + " after " + (found + 1) + " comparison" + (found ? "s" : "") + ". In the worst case every element is checked: O(n).", [["result", found]], [{ slot: found, label: "i", tone: "done" }]); }
        else snap(t + " is not in the array. All " + n + " elements were checked: O(n).", [["result", -1], ["comparisons", n]]);
      } else if (op === "insert") {
        var ii = parseInt1(p.i, -99, 99, "Index i"), vv = parseInt1(p.v, -99, 99, "Value v");
        if (n >= ARR_CAP) { snap("The array is full (" + ARR_CAP + " of " + ARR_CAP + " slots). A fixed-size C array cannot grow; C++ vectors and Python lists allocate a bigger block and copy everything over.", [["size", n]]); return frames; }
        if (ii < 0 || ii > n) { snap("You can insert at any index from 0 to " + n + " (the end). " + ii + " is outside that range.", [["i", ii]]); return frames; }
        var moves = n - ii;
        snap("Insert " + vv + " at index " + ii + ". Slots " + ii + ".." + (n - 1) + " must each move one place right first: " + moves + " shift" + (moves === 1 ? "" : "s") + ".", [["i", ii], ["v", vv], ["shifts needed", moves]], [{ slot: ii, label: "i", tone: "compare" }]);
        for (var m = n - 1; m >= ii; m--) {
          reset(); els[m].st = "current"; els[m].slot = m + 1;
          snap("Copy arr[" + m + "] = " + els[m].v + " to index " + (m + 1) + ". We start from the end so nothing is overwritten before it is copied.", [["shifted", n - m]], [{ slot: m + 1, label: "i+1", tone: "current" }]);
        }
        reset();
        var ne = { id: "e" + nextId++, v: vv, slot: ii, st: "done", enter: [0, -40] };
        els.splice(ii, 0, ne);
        snap("Place " + vv + " at index " + ii + ". Size is now " + els.length + ". " + (moves ? "Inserting at index 0 would shift all n elements: O(n)." : "Inserting at the end needed no shifting: O(1)."), [["size", els.length], ["shifts", moves]], [{ slot: ii, label: "i", tone: "done" }]);
      } else if (op === "delete") {
        var di = parseInt1(p.i, -99, 99, "Index i");
        if (di < 0 || di >= n) { snap("Index " + di + " is outside 0.." + (n - 1) + ", so there is nothing to delete.", [["i", di]]); return frames; }
        els[di].st = "removed";
        snap("Delete arr[" + di + "] = " + els[di].v + ". The elements after it must move left to close the gap.", [["i", di]], [{ slot: di, label: "i", tone: "removed" }]);
        var gone = els.splice(di, 1)[0];
        reset();
        snap("Removed " + gone.v + ". Index " + di + " is now an empty gap.", [["size", els.length]]);
        for (var q = di; q < els.length; q++) {
          reset(); els[q].st = "current"; els[q].slot = q;
          snap("Copy arr[" + (q + 1) + "] = " + els[q].v + " to index " + q + ".", [["shifted", q - di + 1]], [{ slot: q, label: "", tone: "current" }]);
        }
        reset();
        snap("Size is now " + els.length + ". " + (els.length - di) + " element" + (els.length - di === 1 ? "" : "s") + " shifted. Deleting index 0 would shift all of them: O(n).", [["size", els.length]]);
      }
      return frames;
    }
  });

  /* =========================================================================
     3. Strings
     ========================================================================= */
  function parseStr(s, name, maxLen) {
    s = String(s);
    if (!s.length) throw new Error(name + " cannot be empty.");
    if (s.length > maxLen) throw new Error(name + " can be at most " + maxLen + " characters here.");
    return s;
  }
  function showCh(c) { return c === " " ? "␣" : c; }
  register({
    id: "strings", lecture: 2, title: "Strings",
    intro: "A string is a sequence of characters, stored and indexed like an array. Most string questions reduce to visiting characters by index and comparing them.",
    example: "In “LEVEL”, s[0] is L and s[4] is L. It reads the same from both ends, so it is a palindrome. Comparing “LEVEL” with “LEVER”, the first difference is at index 4.",
    complexity: [["Access s[i]", "O(1)"], ["Traverse / find", "O(n)"], ["Palindrome check", "O(n)"], ["Compare two strings", "O(min(n, m))"]],
    cxNote: "In C, strlen walks the whole string to find '\\0', so it is O(n). C++ std::string and Python store the length.",
    code: ["strings"],
    view: [760, 280],
    inputs: [
      { id: "s", label: "String s", type: "text", value: "LEVEL" },
      { id: "op", label: "Operation", type: "select", value: "palindrome", options: [["index", "Character at index i"], ["traverse", "Traverse"], ["find", "Find character c"], ["palindrome", "Palindrome check"], ["compare", "Compare s with t"]] },
      { id: "i", label: "Index i", type: "number", value: 2, showIf: function (p) { return p.op === "index"; } },
      { id: "c", label: "Character c", type: "text", value: "V", short: true, showIf: function (p) { return p.op === "find"; } },
      { id: "t", label: "String t", type: "text", value: "LEVER", showIf: function (p) { return p.op === "compare"; } }
    ],
    frames: function (p) {
      var s = parseStr(p.s, "String s", 11), n = s.length, W = 760, CW = 52, GAP = 6, frames = [];
      var op = p.op, t = op === "compare" ? parseStr(p.t, "String t", 11) : "";
      var Y1 = op === "compare" ? 46 : 70, Y2 = 170;
      var st1 = [], st2 = [];
      function x1(k) { return rowStart(Math.max(n, t.length || 0), CW, GAP, W) + k * (CW + GAP); }
      function reset() { st1 = s.split("").map(function () { return "neutral"; }); st2 = t.split("").map(function () { return "neutral"; }); }
      reset();
      function snap(caption, vars, ptrs) {
        var items = [], back = "";
        for (var k = 0; k < n; k++) { items.push(cellItem("a" + k, x1(k), Y1, CW, CW, showCh(s[k]), st1[k])); back += txt(x1(k) + CW / 2, Y1 - 10, String(k), "t-idx"); }
        if (op === "compare") {
          for (var j = 0; j < t.length; j++) items.push(cellItem("b" + j, x1(j), Y2, CW, CW, showCh(t[j]), st2[j]));
          back += txt(x1(0) - 14, Y1 + CW / 2 + 5, "s", "t-lbl t-end t-mono") + txt(x1(0) - 14, Y2 + CW / 2 + 5, "t", "t-lbl t-end t-mono");
        } else {
          back += txt(x1(0) - 14, Y1 + CW / 2 + 5, "s", "t-lbl t-end t-mono");
          back += txt(x1(0), Y1 + CW + 100, "length = " + n + "    indices 0.." + (n - 1), "t-sm");
        }
        frames.push({ items: items, back: back, front: pointers((ptrs || []).map(function (q) { return { cx: x1(q.k) + CW / 2, label: q.label, tone: q.tone }; }), op === "compare" ? Y2 + CW : Y1 + CW), caption: caption, vars: vars || [] });
      }
      if (op === "index") {
        var i = parseInt1(p.i, -99, 99, "Index i");
        snap("The string “" + s + "” has " + n + " characters at indices 0 to " + (n - 1) + ".", [["length", n]]);
        if (i < 0 || i >= n) { snap("Index " + i + " is outside 0.." + (n - 1) + ". Like arrays, valid indices stop at length − 1.", [["i", i]]); return frames; }
        st1[i] = "done";
        snap("s[" + i + "] = '" + s[i] + "'. Like an array, any index is reached directly: O(1).", [["i", i], ["s[i]", "'" + s[i] + "'"]], [{ k: i, label: "i", tone: "done" }]);
      } else if (op === "traverse") {
        snap("Traverse “" + s + "” from index 0 to " + (n - 1) + ", printing each character.", [["length", n]]);
        var out = "";
        for (var k = 0; k < n; k++) {
          reset(); for (var d = 0; d < k; d++) st1[d] = "done"; st1[k] = "current"; out += s[k];
          snap("i = " + k + ": print '" + s[k] + "'.", [["i", k], ["printed", out]], [{ k: k, label: "i", tone: "current" }]);
        }
        reset(); st1 = st1.map(function () { return "done"; });
        snap("Visited all " + n + " characters: O(n).", [["printed", out]]);
      } else if (op === "find") {
        var c = String(p.c);
        if (c.length !== 1) throw new Error("Character c must be exactly one character.");
        snap("Find the first '" + c + "' in “" + s + "” by checking characters left to right.", []);
        var f = -1;
        for (var k2 = 0; k2 < n; k2++) {
          reset(); for (var d2 = 0; d2 < k2; d2++) st1[d2] = "faded"; st1[k2] = "compare";
          var hit = s[k2] === c;
          snap("Is s[" + k2 + "] = '" + s[k2] + "' equal to '" + c + "'? " + (hit ? "Yes." : "No."), [["i", k2], ["comparisons", k2 + 1]], [{ k: k2, label: "i", tone: "compare" }]);
          if (hit) { f = k2; break; }
        }
        reset();
        if (f >= 0) { st1[f] = "done"; snap("First '" + c + "' is at index " + f + ". Characters are compared exactly, so 'v' and 'V' are different.", [["result", f]], [{ k: f, label: "i", tone: "done" }]); }
        else snap("'" + c + "' does not occur in the string. All " + n + " characters were checked: O(n).", [["result", -1]]);
      } else if (op === "palindrome") {
        snap("A palindrome reads the same in both directions. Put one index at each end and move them towards each other.", [["left", 0], ["right", n - 1]], [{ k: 0, label: "left", tone: "compare" }, { k: n - 1, label: "right", tone: "compare" }]);
        var L = 0, R = n - 1, ok = true, cmp = 0;
        while (L < R) {
          reset();
          for (var a = 0; a < L; a++) st1[a] = "done";
          for (var z = R + 1; z < n; z++) st1[z] = "done";
          st1[L] = st1[R] = "compare"; cmp++;
          if (s[L] === s[R]) {
            snap("s[" + L + "] = '" + s[L] + "' and s[" + R + "] = '" + s[R] + "' match. Move left right and right left.", [["left", L], ["right", R], ["comparisons", cmp]], [{ k: L, label: "left", tone: "compare" }, { k: R, label: "right", tone: "compare" }]);
            L++; R--;
          } else {
            st1[L] = st1[R] = "removed";
            snap("s[" + L + "] = '" + s[L] + "' but s[" + R + "] = '" + s[R] + "'. One mismatch is enough: not a palindrome.", [["left", L], ["right", R], ["comparisons", cmp]], [{ k: L, label: "left", tone: "removed" }, { k: R, label: "right", tone: "removed" }]);
            ok = false; break;
          }
        }
        if (ok) {
          reset(); st1 = st1.map(function () { return "done"; });
          snap("left met right: every pair matched, so “" + s + "” is a palindrome. " + cmp + " comparison" + (cmp === 1 ? "" : "s") + " for " + n + " characters: about n/2, which is O(n).", [["comparisons", cmp]]);
        }
      } else if (op === "compare") {
        snap("Compare “" + s + "” with “" + t + "” character by character, the way a dictionary orders words.", []);
        var k3 = 0, res = 0;
        while (k3 < n && k3 < t.length) {
          reset();
          for (var e = 0; e < k3; e++) { st1[e] = "done"; st2[e] = "done"; }
          st1[k3] = st2[k3] = "compare";
          if (s[k3] !== t[k3]) {
            res = s.charCodeAt(k3) - t.charCodeAt(k3);
            st1[k3] = st2[k3] = "current";
            snap("Index " + k3 + ": '" + s[k3] + "' (code " + s.charCodeAt(k3) + ") vs '" + t[k3] + "' (code " + t.charCodeAt(k3) + "). First difference: “" + (res < 0 ? s : t) + "” comes first.", [["i", k3], ["s[i]", s[k3]], ["t[i]", t[k3]]], [{ k: k3, label: "i", tone: "current" }]);
            return frames;
          }
          snap("Index " + k3 + ": '" + s[k3] + "' = '" + t[k3] + "'. Equal so far, move on.", [["i", k3]], [{ k: k3, label: "i", tone: "compare" }]);
          k3++;
        }
        reset();
        for (var e2 = 0; e2 < k3; e2++) { st1[e2] = "done"; st2[e2] = "done"; }
        if (n === t.length) snap("Both strings ended together with no difference: they are equal.", []);
        else snap("All " + k3 + " shared characters match and “" + (n < t.length ? s : t) + "” ran out first, so the shorter string comes first.", []);
      }
      return frames;
    }
  });

  /* =========================================================================
     4. Hashing
     ========================================================================= */
  var BUCKETS = 3;
  function hashMod(k) { return ((k % BUCKETS) + BUCKETS) % BUCKETS; }
  register({
    id: "hashing", lecture: 3, title: "Hashing, frequency counting and Two Sum",
    intro: "A hash table stores key–value pairs. A hash function turns each key into a bucket number, so a lookup goes straight to one bucket instead of searching everything. Keys that land in the same bucket (a collision) share it.",
    example: "Counting [5, 2, 5, 3, 2, 5, 4, 3, 2, 2] with h(k) = k mod 3: 5 and 2 both land in bucket 2, so that bucket holds a short chain. The result is 2→4, 3→2, 4→1, 5→3.",
    complexity: [["Insert / lookup (average)", "O(1)"], ["Insert / lookup (worst)", "O(n)"], ["Frequency count of n items", "O(n) expected"], ["Two Sum with a map", "O(n) expected"], ["Two Sum brute force", "O(n²)"], ["Extra space", "O(n)"]],
    cxNote: "O(1) is the average with a good hash function and enough buckets. If many keys collide into one bucket, a lookup has to walk a long chain: O(n) in the worst case.",
    code: ["frequency", "two_sum"],
    view: [760, 330],
    inputs: [
      { id: "mode", label: "Demonstration", type: "select", value: "freq", options: [["freq", "Frequency counting"], ["lookup", "Lookup a key"], ["twosum", "Two Sum"]] },
      { id: "arr", label: "Array (values 0–99)", type: "text", value: "5, 2, 5, 3, 2, 5, 4, 3, 2, 2", showIf: function (p) { return p.mode !== "twosum"; } },
      { id: "key", label: "Key to look up", type: "number", value: 3, showIf: function (p) { return p.mode === "lookup"; } },
      { id: "tarr", label: "Array", type: "text", value: "2, 6, 5, 8, 11", showIf: function (p) { return p.mode === "twosum"; } },
      { id: "target", label: "Target", type: "number", value: 14, showIf: function (p) { return p.mode === "twosum"; } }
    ],
    frames: function (p) { return p.mode === "twosum" ? twoSumFrames(p) : freqFrames(p); }
  });

  function freqFrames(p) {
    var arr = parseNums(p.arr, { min: 0, max: 99, maxLen: 12 }), n = arr.length;
    var W = 760, CW = 46, GAP = 6, AY = 34, x0 = rowStart(n, CW, GAP, W), frames = [];
    var buckets = [[], [], []]; // entries {k, c, st}
    var ast = arr.map(function () { return "neutral"; }), bst = ["neutral", "neutral", "neutral"];
    var BX = 150, BY = 150, BH = 40, BG = 16, EW = 86;
    function snap(caption, vars, hashText) {
      var back = "", items = [];
      for (var i = 0; i < n; i++) {
        items.push(cellItem("a" + i, x0 + i * (CW + GAP), AY, CW, CW, arr[i], ast[i]));
        back += txt(x0 + i * (CW + GAP) + CW / 2, AY + CW + 16, String(i), "t-idx");
      }
      back += txt(30, BY - 18, "Hash table", "t-head");
      back += txt(190, BY - 18, "hash function  h(k) = k mod 3", "t-lbl t-mono");
      if (hashText) back += txt(470, BY - 18, hashText, "t-lbl t-mono", 'style="font-weight:600"');
      for (var bkt = 0; bkt < BUCKETS; bkt++) {
        var y = BY + bkt * (BH + BG);
        back += txt(BX - 14, y + BH / 2 + 5, "bucket " + bkt, "t-sm t-end");
        back += rect(BX, y, 34, BH, stCls(bst[bkt])) + txt(BX + 17, y + BH / 2 + 1, String(bkt), "t-val");
        var ex = BX + 60;
        back += ln(BX + 34, y + BH / 2, ex - 2, y + BH / 2, buckets[bkt].length ? "l-link" : "l-link-faded", buckets[bkt].length ? "arrow" : null);
        if (!buckets[bkt].length) back += txt(ex + 4, y + BH / 2 + 5, "empty", "t-sm");
        buckets[bkt].forEach(function (e, j) {
          var X = ex + j * (EW + 30);
          items.push({ key: "k" + e.k, x: X, y: y, svg: rect(0, 0, EW, BH, stCls(e.st)) + ln(EW / 2, 0, EW / 2, BH, "l-rule") + txt(EW / 4, BH / 2 + 1, e.k, "t-val") + txt((3 * EW) / 4, BH / 2 + 1, e.c, "t-val") });
          if (j < buckets[bkt].length - 1) back += ln(X + EW, y + BH / 2, X + EW + 28, y + BH / 2, "l-link", "arrow");
        });
      }
      back += txt(BX + 60, BY + 3 * (BH + BG) + 6, "each entry: key | count", "t-sm");
      frames.push({ items: items, back: back, caption: caption, vars: vars || [] });
    }
    function clear() { ast = ast.map(function (s, i) { return s === "done" ? "done" : "neutral"; }); bst = ["neutral", "neutral", "neutral"]; buckets.forEach(function (bk) { bk.forEach(function (e) { e.st = "neutral"; }); }); }
    function summary() { var all = []; buckets.forEach(function (bk) { bk.forEach(function (e) { all.push(e); }); }); all.sort(function (a, c) { return a.k - c.k; }); return all.map(function (e) { return e.k + "→" + e.c; }).join(", "); }

    if (p.mode === "lookup") {
      arr.forEach(function (k) { var bk = buckets[hashMod(k)], e = bk.filter(function (x) { return x.k === k; })[0]; if (e) e.c++; else bk.push({ k: k, c: 1, st: "neutral" }); });
      var key = parseInt1(p.key, 0, 99, "Key");
      snap("The hash table built from the array: " + summary() + ". Now look up key " + key + ".", [["key", key]]);
      var hb = hashMod(key); bst[hb] = "compare";
      snap("h(" + key + ") = " + key + " mod 3 = " + hb + ". Only bucket " + hb + " can contain " + key + "; the other buckets are never examined.", [["key", key], ["bucket", hb]], "h(" + key + ") = " + hb);
      var chain = buckets[hb], cmp = 0, found = null;
      for (var j = 0; j < chain.length; j++) {
        clear(); bst[hb] = "compare"; chain[j].st = "current"; cmp++;
        var hit = chain[j].k === key;
        snap("Compare with key " + chain[j].k + " in the chain: " + (hit ? "match." : "not " + key + ", follow the chain."), [["key", key], ["comparisons", cmp]], "h(" + key + ") = " + hb);
        if (hit) { found = chain[j]; break; }
      }
      clear();
      if (found) { found.st = "done"; snap("Found: " + key + " appears " + found.c + " time" + (found.c === 1 ? "" : "s") + ". " + cmp + " comparison" + (cmp === 1 ? "" : "s") + ", independent of the array length when chains stay short.", [["count", found.c], ["comparisons", cmp]], "h(" + key + ") = " + hb); }
      else { bst[hb] = "removed"; snap(key + " is not in the table. We checked only bucket " + hb + " (" + cmp + " comparison" + (cmp === 1 ? "" : "s") + "), not all " + n + " array elements.", [["comparisons", cmp]], "h(" + key + ") = " + hb); }
      return frames;
    }

    snap("Count how many times each value appears. Walk the array once; for each value, update its count in the hash table.", [["n", n]]);
    for (var i = 0; i < n; i++) {
      var k = arr[i], h = hashMod(k);
      clear(); ast[i] = "current"; bst[h] = "compare";
      var bk = buckets[h], ex = bk.filter(function (e) { return e.k === k; })[0];
      var others = bk.filter(function (e) { return e.k !== k; }).map(function (e) { return e.k; });
      snap("Read arr[" + i + "] = " + k + ". h(" + k + ") = " + k + " mod 3 = " + h + ", so go to bucket " + h + ".", [["i", i], ["key", k], ["bucket", h]], "h(" + k + ") = " + k + " mod 3 = " + h);
      if (ex) {
        ex.c++; ex.st = "done";
        snap("Key " + k + " is already in bucket " + h + (others.length ? " (sharing it with " + others.join(", ") + ")" : "") + ": increase its count to " + ex.c + ".", [["i", i], ["count[" + k + "]", ex.c]], "h(" + k + ") = " + h);
      } else {
        bk.push({ k: k, c: 1, st: "done" });
        snap(others.length ? "Collision: bucket " + h + " already holds key " + others.join(", ") + ". Different keys can share a bucket, so add " + k + " to the chain with count 1." : "Bucket " + h + " has no key " + k + " yet: insert it with count 1.", [["i", i], ["count[" + k + "]", 1]], "h(" + k + ") = " + h);
      }
      ast[i] = "done";
    }
    clear();
    snap("Done after one pass over " + n + " elements. Counts: " + summary() + ". Each update cost O(1) on average, so the whole count is O(n) expected.", [["distinct keys", buckets[0].length + buckets[1].length + buckets[2].length]]);
    return frames;
  }

  function twoSumFrames(p) {
    var arr = parseNums(p.tarr, { maxLen: 10 }), target = parseInt1(p.target, -198, 198, "Target"), n = arr.length;
    var W = 760, CW = 60, GAP = 8, AY = 40, x0 = rowStart(n, CW, GAP, W), frames = [];
    var ast = arr.map(function () { return "neutral"; }), seen = []; // {v, idx, st}
    var TX = 250, TY = 172, RH = 30;
    function snap(caption, vars, ptr, needText) {
      var items = [], back = "";
      for (var i = 0; i < n; i++) {
        items.push(cellItem("a" + i, x0 + i * (CW + GAP), AY, CW, 52, arr[i], ast[i]));
        back += txt(x0 + i * (CW + GAP) + CW / 2, AY - 10, String(i), "t-idx");
      }
      back += txt(TX, TY - 16, "seen  (value → index)", "t-head");
      back += rect(TX, TY, 180, RH, "s-band") + txt(TX + 45, TY + 20, "value", "t-sm t-mid") + txt(TX + 135, TY + 20, "index", "t-sm t-mid");
      if (!seen.length) back += txt(TX + 90, TY + RH + 22, "(empty)", "t-sm t-mid");
      seen.forEach(function (e, j) {
        items.push({ key: "s" + e.v, x: TX, y: TY + RH + j * RH, svg: rect(0, 0, 180, RH, stCls(e.st)) + ln(90, 0, 90, RH, "l-rule") + txt(45, RH / 2 + 1, e.v, "t-val") + txt(135, RH / 2 + 1, e.idx, "t-val") });
      });
      back += txt(480, TY + 6, "target = " + target, "t-lbl t-mono");
      if (needText) back += txt(480, TY + 34, needText, "t-lbl t-mono");
      frames.push({ items: items, back: back, front: ptr != null ? pointers([{ cx: x0 + ptr * (CW + GAP) + CW / 2, label: "i", tone: "current" }], AY + 52) : "", caption: caption, vars: vars || [], view: [760, Math.max(330, TY + RH * (uniq(arr).length + 1) + 24)] });
    }
    function clear() { seen.forEach(function (e) { e.st = "neutral"; }); ast = ast.map(function (s) { return s === "faded" ? "faded" : "neutral"; }); }
    var pairs = (n * (n - 1)) / 2;
    snap("Find two indices whose values add up to " + target + ". Brute force checks every pair: " + n + " elements give " + pairs + " pairs, O(n²). Instead, walk once and remember every value already seen.", [["target", target]]);
    for (var i = 0; i < n; i++) {
      var x = arr[i], need = target - x, hitE = seen.filter(function (e) { return e.v === need; })[0];
      clear(); ast[i] = "current";
      if (hitE) {
        hitE.st = "done"; ast[i] = "done"; ast[hitE.idx] = "done";
        snap("i = " + i + ", x = " + x + ". need = " + target + " − " + x + " = " + need + ". " + need + " is in seen at index " + hitE.idx + ". Answer: indices " + hitE.idx + " and " + i + " (" + need + " + " + x + " = " + target + ").", [["i", i], ["x", x], ["need", need], ["answer", "(" + hitE.idx + ", " + i + ")"]], i, "need = " + target + " − " + x + " = " + need);
        return frames;
      }
      snap("i = " + i + ", x = " + x + ". need = " + target + " − " + x + " = " + need + ". Is " + need + " in seen? No" + (seen.length ? "" : " (seen is empty)") + ".", [["i", i], ["x", x], ["need", need]], i, "need = " + target + " − " + x + " = " + need);
      var old = seen.filter(function (e) { return e.v === x; })[0];
      if (old) { old.idx = i; old.st = "current"; } else seen.push({ v: x, idx: i, st: "current" });
      snap("Store " + x + " → " + i + " in seen, so a later element can pair with it. We check before storing, so an element is never paired with itself.", [["i", i], ["seen size", seen.length]], i);
      ast[i] = "faded";
    }
    clear();
    snap("Reached the end: no two values add up to " + target + ". Still only one pass: O(n) expected time, O(n) extra space.", [["answer", "none"]]);
    return frames;
  }

  /* =========================================================================
     5. Linear search
     ========================================================================= */
  register({
    id: "linear", lecture: 4, title: "Linear search",
    intro: "Check the elements one by one from the start until the target is found or the array ends. It needs no preparation and works on unsorted data.",
    example: "Searching for 38 in [3, 8, 12, 17, 23, 31, 38, 45, 52] checks 3, 8, 12, 17, 23, 31 and then finds 38: 7 comparisons.",
    complexity: [["Best case (first element)", "O(1)"], ["Worst case (last / absent)", "O(n)"], ["Average case", "O(n)"], ["Extra space", "O(1)"]],
    cxNote: "Linear search is the right choice for small or unsorted arrays, or when you search only once.",
    code: ["linear_search"],
    view: [760, 220],
    inputs: [
      { id: "arr", label: "Array", type: "text", value: "3, 8, 12, 17, 23, 31, 38, 45, 52" },
      { id: "target", label: "Target", type: "number", value: 38 }
    ],
    frames: function (p) {
      var arr = parseNums(p.arr, { maxLen: 11 }), t = parseInt1(p.target, -99, 99, "Target"), n = arr.length;
      var W = 760, CW = 58, GAP = 6, Y = 50, x0 = rowStart(n, CW, GAP, W), frames = [], st = arr.map(function () { return "neutral"; });
      function snap(caption, vars, ptr, tone) {
        frames.push({
          items: arr.map(function (v, i) { return cellItem("a" + i, x0 + i * (CW + GAP), Y, CW, 52, v, st[i]); }),
          back: arr.map(function (v, i) { return txt(x0 + i * (CW + GAP) + CW / 2, Y - 10, String(i), "t-idx"); }).join("") + txt(x0, Y + 150, "target = " + t, "t-lbl t-mono"),
          front: ptr != null ? pointers([{ cx: x0 + ptr * (CW + GAP) + CW / 2, label: "i", tone: tone }], Y + 52) : "",
          caption: caption, vars: vars
        });
      }
      snap("Search for " + t + " by checking each element from index 0.", [["target", t], ["comparisons", 0]]);
      for (var i = 0; i < n; i++) {
        st[i] = "compare";
        var hit = arr[i] === t;
        snap("Compare arr[" + i + "] = " + arr[i] + " with " + t + ": " + (hit ? "equal." : "not equal, move right."), [["i", i], ["comparisons", i + 1]], i, "compare");
        if (hit) { st[i] = "done"; snap("Found " + t + " at index " + i + " after " + (i + 1) + " comparison" + (i ? "s" : "") + ".", [["result", i], ["comparisons", i + 1]], i, "done"); return frames; }
        st[i] = "faded";
      }
      snap(t + " is not in the array. Every one of the " + n + " elements was compared: the worst case, O(n). Return −1.", [["result", -1], ["comparisons", n]]);
      return frames;
    }
  });

  /* =========================================================================
     6. Binary search
     ========================================================================= */
  register({
    id: "binary", lecture: 4, title: "Binary search",
    intro: "On a sorted array, compare the target with the middle element. Because the array is sorted, one comparison tells us which half cannot contain the target, so we discard it. The search space halves every step.",
    example: "Searching for 38 in the same 9 sorted values: mid = 23 (go right), mid = 38. Found in 2 comparisons; linear search needed 7. For 1,000,000 elements binary search needs at most 20.",
    complexity: [["Best case (middle)", "O(1)"], ["Worst case", "O(log n)"], ["Average case", "O(log n)"], ["Extra space (iterative)", "O(1)"]],
    cxNote: "The array must be sorted. On unsorted data the discarded half might contain the target, so binary search can wrongly report “not found”.",
    code: ["binary_search"],
    view: [760, 250],
    inputs: [
      { id: "arr", label: "Sorted array", type: "text", value: "3, 8, 12, 17, 23, 31, 38, 45, 52" },
      { id: "target", label: "Target", type: "number", value: 38 }
    ],
    frames: function (p) {
      var arr = parseNums(p.arr, { maxLen: 11 }), t = parseInt1(p.target, -99, 99, "Target"), n = arr.length, note = "";
      var sorted = arr.slice().sort(function (a, c) { return a - c; });
      if (sorted.join() !== arr.join()) { note = "Your input was not sorted, so it has been sorted first. Binary search on unsorted data can miss values that are present. "; arr = sorted; }
      var W = 760, CW = 58, GAP = 6, Y = 50, x0 = rowStart(n, CW, GAP, W), frames = [];
      function snap(caption, vars, lo, hi, mid, midSt, ptrList) {
        var back = arr.map(function (v, i) { return txt(x0 + i * (CW + GAP) + CW / 2, Y - 10, String(i), "t-idx"); }).join("");
        if (lo <= hi) back += rect(x0 + lo * (CW + GAP) - 5, Y - 5, (hi - lo + 1) * (CW + GAP) - GAP + 10, 62, "s-band");
        back += txt(x0, Y + 175, "target = " + t + "      search space: " + (lo <= hi ? (hi - lo + 1) + " element" + (hi === lo ? "" : "s") : "empty"), "t-lbl t-mono");
        frames.push({
          items: arr.map(function (v, i) { var s = i === mid ? midSt : (i >= lo && i <= hi ? "neutral" : "faded"); return cellItem("a" + i, x0 + i * (CW + GAP), Y, CW, 52, v, s); }),
          back: back, front: pointers(ptrList.map(function (q) { return { cx: x0 + q[0] * (CW + GAP) + CW / 2, label: q[1], tone: q[2] }; }), Y + 52),
          caption: caption, vars: vars
        });
      }
      var lo = 0, hi = n - 1, c = 0;
      snap(note + "Search for " + t + ". Start with the whole array: low = 0, high = " + hi + ".", [["low", lo], ["high", hi], ["comparisons", 0]], lo, hi, -1, "", [[lo, "low", "ink"], [hi, "high", "ink"]]);
      while (lo <= hi) {
        var mid = lo + Math.floor((hi - lo) / 2); c++;
        snap("mid = low + (high − low) / 2 = " + lo + " + " + Math.floor((hi - lo) / 2) + " = " + mid + ". Compare arr[" + mid + "] = " + arr[mid] + " with " + t + ".", [["low", lo], ["high", hi], ["mid", mid], ["comparisons", c]], lo, hi, mid, "compare", [[lo, "low", "ink"], [hi, "high", "ink"], [mid, "mid", "compare"]]);
        if (arr[mid] === t) {
          snap("arr[" + mid + "] = " + t + ". Found at index " + mid + " after " + c + " comparison" + (c === 1 ? "" : "s") + ". Linear search would have needed " + (mid + 1) + ".", [["result", mid], ["comparisons", c]], lo, hi, mid, "done", [[mid, "mid", "done"]]);
          return frames;
        }
        if (arr[mid] < t) {
          snap(arr[mid] + " < " + t + ": everything at or left of mid is also smaller, because the array is sorted. Discard it: low = mid + 1 = " + (mid + 1) + ".", [["low", mid + 1], ["high", hi], ["comparisons", c]], mid + 1, hi, mid, "removed", [[mid, "mid", "removed"]]);
          lo = mid + 1;
        } else {
          snap(arr[mid] + " > " + t + ": everything at or right of mid is also larger. Discard it: high = mid − 1 = " + (mid - 1) + ".", [["low", lo], ["high", mid - 1], ["comparisons", c]], lo, mid - 1, mid, "removed", [[mid, "mid", "removed"]]);
          hi = mid - 1;
        }
      }
      snap("low = " + lo + " is now greater than high = " + hi + ": the search space is empty, so " + t + " is not present. " + c + " comparisons; log₂ " + n + " ≈ " + Math.log2(n).toFixed(1) + ".", [["result", -1], ["comparisons", c]], lo, hi, -1, "", []);
      return frames;
    }
  });

  /* =========================================================================
     7-9. Sorting: shared bar renderer
     ========================================================================= */
  function sortScene(vals) {
    var n = vals.length, W = 760, slot = Math.min(84, 640 / n), bw = slot - 16, base = 236, x0 = (W - n * slot) / 2 + 8;
    var maxV = Math.max.apply(null, vals.map(Math.abs).concat([1]));
    var els = vals.map(function (v, i) { return { id: "b" + i, v: v, pos: i, st: "neutral", lift: 0 }; });
    var frames = [];
    function bx(pos) { return x0 + pos * slot; }
    function bar(e) {
      var h = 18 + (Math.abs(e.v) / maxV) * 150;
      var inner = rect(0, -h, bw, h, stCls(e.st)) + txt(bw / 2, -h - 10, e.v, "t-val");
      return e.st === "faded" ? '<g class="s-faded">' + inner + "</g>" : inner;
    }
    return {
      els: els, n: n,
      at: function (pos) { return els.filter(function (e) { return e.pos === pos; })[0]; },
      snap: function (caption, vars, opts) {
        opts = opts || {};
        var back = "";
        if (opts.band) back += rect(bx(opts.band[0]) - 8, 34, (opts.band[1] - opts.band[0] + 1) * slot, base - 34 + 4, opts.bandCls || "s-band-done") + txt(bx(opts.band[0]) - 2, 50, opts.bandLabel || "sorted", "t-sm");
        back += ln(x0 - 16, base, x0 + n * slot, base, "l-axis");
        for (var i = 0; i < n; i++) back += txt(bx(i) + bw / 2, base + 18, String(i), "t-idx");
        frames.push({
          items: els.map(function (e) { return { key: e.id, x: bx(e.pos), y: base - e.lift, svg: bar(e) }; }),
          back: back, front: opts.ptrs ? pointers(opts.ptrs.map(function (q) { return { cx: bx(q[0]) + bw / 2, label: q[1], tone: q[2] }; }), base + 18) : "",
          caption: caption, vars: vars
        });
      },
      frames: frames
    };
  }
  var SORT_INPUT = { id: "arr", label: "Array (2–10 values)", type: "text", value: "5, 2, 8, 1, 9, 3" };

  register({
    id: "bubble", lecture: 5, title: "Bubble sort",
    intro: "Compare each pair of neighbours and swap them if they are in the wrong order. Each pass carries the largest remaining value to the end, like a bubble rising. Stop early if a pass makes no swaps.",
    example: "On [5, 2, 8, 1, 9, 3] the first pass ends with 9 in the last position. After at most n − 1 passes every value is in place.",
    complexity: [["Best case (already sorted)", "O(n)"], ["Average case", "O(n²)"], ["Worst case (reversed)", "O(n²)"], ["Swaps (worst)", "O(n²)"], ["Extra space", "O(1)"], ["Stable", "yes"]],
    cxNote: "The O(n) best case needs the early-exit check: a pass with no swaps proves the array is sorted.",
    code: ["bubble_sort"],
    view: [760, 300],
    inputs: [SORT_INPUT],
    frames: function (p) {
      var vals = parseNums(p.arr, { minLen: 2, maxLen: 10, min: 1, max: 99 }), S = sortScene(vals), n = vals.length, cmp = 0, sw = 0;
      function sorted(k) { S.els.forEach(function (e) { e.st = e.pos >= n - k ? "done" : "neutral"; }); }
      S.snap("Bubble sort " + list(vals) + ". In each pass compare neighbours left to right and swap if the left one is larger.", [["comparisons", 0], ["swaps", 0]]);
      for (var pass = 0; pass < n - 1; pass++) {
        var swapped = false;
        for (var j = 0; j < n - 1 - pass; j++) {
          var a = S.at(j), c = S.at(j + 1); sorted(pass); a.st = c.st = "compare"; cmp++;
          if (a.v > c.v) {
            S.snap("Pass " + (pass + 1) + ": compare " + a.v + " and " + c.v + ". " + a.v + " > " + c.v + ", so they are out of order.", [["pass", pass + 1], ["comparisons", cmp], ["swaps", sw]], { ptrs: [[j, "j", "compare"], [j + 1, "j+1", "compare"]] });
            a.pos = j + 1; c.pos = j; a.st = c.st = "current"; sw++; swapped = true;
            S.snap("Swap them: " + c.v + " moves left, " + a.v + " moves right.", [["pass", pass + 1], ["comparisons", cmp], ["swaps", sw]], { ptrs: [[j, "j", "current"], [j + 1, "j+1", "current"]] });
          } else {
            S.snap("Pass " + (pass + 1) + ": compare " + a.v + " and " + c.v + ". " + a.v + " ≤ " + c.v + ": already in order, no swap.", [["pass", pass + 1], ["comparisons", cmp], ["swaps", sw]], { ptrs: [[j, "j", "compare"], [j + 1, "j+1", "compare"]] });
          }
        }
        sorted(pass + 1);
        if (!swapped) {
          S.els.forEach(function (e) { e.st = "done"; });
          S.snap("Pass " + (pass + 1) + " made no swaps, so every neighbour is in order: the array is sorted. Stop early.", [["comparisons", cmp], ["swaps", sw]]);
          return S.frames;
        }
        S.snap("End of pass " + (pass + 1) + ": " + S.at(n - 1 - pass).v + " has bubbled to index " + (n - 1 - pass) + ", its final place. The next pass can stop one position earlier.", [["pass", pass + 1], ["comparisons", cmp], ["swaps", sw]]);
      }
      S.els.forEach(function (e) { e.st = "done"; });
      S.snap("Sorted: " + list(S.els.slice().sort(function (x, y) { return x.pos - y.pos; }).map(function (e) { return e.v; })) + ". " + cmp + " comparisons and " + sw + " swaps.", [["comparisons", cmp], ["swaps", sw]]);
      return S.frames;
    }
  });

  register({
    id: "selection", lecture: 5, title: "Selection sort",
    intro: "Scan the unsorted part to find its smallest value, then swap it into the first unsorted position. The sorted part grows from the left by one element per pass.",
    example: "On [5, 2, 8, 1, 9, 3] the first pass finds 1 and swaps it with 5. The second pass finds 2, already in place.",
    complexity: [["Best case", "O(n²)"], ["Average case", "O(n²)"], ["Worst case", "O(n²)"], ["Swaps", "at most n − 1"], ["Extra space", "O(1)"], ["Stable", "no"]],
    cxNote: "Selection sort always scans the whole unsorted part, so even sorted input costs about n²/2 comparisons. Its strength is making very few swaps.",
    code: ["selection_sort"],
    view: [760, 300],
    inputs: [SORT_INPUT],
    frames: function (p) {
      var vals = parseNums(p.arr, { minLen: 2, maxLen: 10, min: 1, max: 99 }), S = sortScene(vals), n = vals.length, cmp = 0, sw = 0;
      function base(i) { S.els.forEach(function (e) { e.st = e.pos < i ? "done" : "neutral"; }); }
      S.snap("Selection sort " + list(vals) + ". Each pass finds the minimum of the unsorted part.", [["comparisons", 0], ["swaps", 0]]);
      for (var i = 0; i < n - 1; i++) {
        var minPos = i; base(i); S.at(i).st = "current";
        S.snap("Pass " + (i + 1) + ": the unsorted part is indices " + i + ".." + (n - 1) + ". Assume the first, " + S.at(i).v + ", is the minimum.", [["pass", i + 1], ["min", S.at(i).v], ["comparisons", cmp]], { band: i > 0 ? [0, i - 1] : null, ptrs: [[i, "min", "current"]] });
        for (var j = i + 1; j < n; j++) {
          base(i); S.at(minPos).st = "current"; S.at(j).st = "compare"; cmp++;
          var smaller = S.at(j).v < S.at(minPos).v;
          var msg = "Is " + S.at(j).v + " smaller than the current minimum " + S.at(minPos).v + "? " + (smaller ? "Yes: " + S.at(j).v + " becomes the new minimum." : "No.");
          if (smaller) minPos = j;
          base(i); S.at(minPos).st = "current"; if (!smaller) S.at(j).st = "compare";
          S.snap(msg, [["pass", i + 1], ["min", S.at(minPos).v], ["comparisons", cmp], ["swaps", sw]], { band: i > 0 ? [0, i - 1] : null, ptrs: smaller ? [[minPos, "min", "current"]] : [[minPos, "min", "current"], [j, "j", "compare"]] });
        }
        if (minPos !== i) {
          var a = S.at(i), m = S.at(minPos); a.pos = minPos; m.pos = i; sw++;
          base(i); m.st = "current"; a.st = "compare";
          S.snap("Swap the minimum " + m.v + " with " + a.v + " at index " + i + ". One swap for the whole pass.", [["pass", i + 1], ["comparisons", cmp], ["swaps", sw]], { band: i > 0 ? [0, i - 1] : null });
        } else {
          S.snap("The minimum " + S.at(i).v + " is already at index " + i + ": no swap needed.", [["pass", i + 1], ["comparisons", cmp], ["swaps", sw]], { band: i > 0 ? [0, i - 1] : null });
        }
        base(i + 1);
        S.snap("Index " + i + " now holds " + S.at(i).v + " for good. The sorted part is 0.." + i + ".", [["pass", i + 1], ["comparisons", cmp], ["swaps", sw]], { band: [0, i] });
      }
      S.els.forEach(function (e) { e.st = "done"; });
      S.snap("Sorted. The last element is automatically in place. " + cmp + " comparisons (always n(n−1)/2 = " + (n * (n - 1)) / 2 + ") and " + sw + " swaps.", [["comparisons", cmp], ["swaps", sw]], { band: [0, n - 1] });
      return S.frames;
    }
  });

  register({
    id: "insertion", lecture: 5, title: "Insertion sort",
    intro: "Keep the left part sorted. Pick up the next element (the key), shift the larger sorted elements one place right, and drop the key into the gap. It is how most people sort cards in their hand.",
    example: "On [5, 2, 8, 1, 9, 3], key 2 shifts 5 right and lands at index 0. Key 8 needs no shift. Key 1 shifts 8, 5 and 2.",
    complexity: [["Best case (already sorted)", "O(n)"], ["Average case", "O(n²)"], ["Worst case (reversed)", "O(n²)"], ["Extra space", "O(1)"], ["Stable", "yes"]],
    cxNote: "Each key stops at the first element that is not larger, so nearly sorted input needs very few shifts. That makes insertion sort useful in practice for small or almost sorted data.",
    code: ["insertion_sort"],
    view: [760, 300],
    inputs: [SORT_INPUT],
    frames: function (p) {
      var vals = parseNums(p.arr, { minLen: 2, maxLen: 10, min: 1, max: 99 }), S = sortScene(vals), n = vals.length, cmp = 0, sh = 0;
      function base(i) { S.els.forEach(function (e) { e.st = "neutral"; e.lift = 0; }); }
      S.snap("Insertion sort " + list(vals) + ". A single element, index 0, is already a sorted part.", [["comparisons", 0], ["shifts", 0]], { band: [0, 0] });
      for (var i = 1; i < n; i++) {
        base(); var key = S.at(i); key.st = "current"; key.lift = 40;
        S.snap("Pick up key = arr[" + i + "] = " + key.v + ". The sorted part is 0.." + (i - 1) + ". Find where " + key.v + " belongs in it.", [["i", i], ["key", key.v], ["comparisons", cmp], ["shifts", sh]], { band: [0, i - 1] });
        var j = i - 1;
        while (j >= 0) {
          var e = S.at(j); cmp++;
          e.st = "compare";
          if (e.v > key.v) {
            S.snap(e.v + " > " + key.v + ": shift " + e.v + " one place right.", [["i", i], ["key", key.v], ["j", j], ["comparisons", cmp], ["shifts", sh]], { band: [0, i - 1], ptrs: [[j, "j", "compare"]] });
            e.pos = j + 1; key.pos = j; sh++; e.st = "neutral";
            S.snap("Shifted " + e.v + " to index " + (j + 1) + ". The gap moves left to index " + j + ".", [["i", i], ["key", key.v], ["comparisons", cmp], ["shifts", sh]], { band: [0, i] });
            j--;
          } else {
            S.snap(e.v + " ≤ " + key.v + ": stop. Everything to its left is smaller still.", [["i", i], ["key", key.v], ["j", j], ["comparisons", cmp], ["shifts", sh]], { band: [0, i - 1], ptrs: [[j, "j", "compare"]] });
            e.st = "neutral";
            break;
          }
        }
        key.lift = 0; key.st = "done";
        S.snap((j < 0 ? "Reached the start of the array. " : "") + "Drop " + key.v + " into index " + (j + 1) + ". The sorted part is now 0.." + i + ".", [["i", i], ["comparisons", cmp], ["shifts", sh]], { band: [0, i] });
      }
      S.els.forEach(function (e) { e.st = "done"; });
      S.snap("Sorted with " + cmp + " comparisons and " + sh + " shifts.", [["comparisons", cmp], ["shifts", sh]], { band: [0, n - 1] });
      return S.frames;
    }
  });

  /* =========================================================================
     10. Merge sort
     ========================================================================= */
  register({
    id: "merge", lecture: 6, title: "Merge sort",
    intro: "Divide and conquer: split the array into halves until each piece has one element (already sorted), then merge pieces back together in sorted order. The top half of the diagram divides; the bottom half merges.",
    example: "[38, 27, 43, 3, 9, 82, 10, 19] splits into eight single elements. They merge into pairs [27, 38], [3, 43], [9, 82], [10, 19], then fours, then the full sorted array.",
    complexity: [["Best case", "O(n log n)"], ["Average case", "O(n log n)"], ["Worst case", "O(n log n)"], ["Extra space", "O(n)"], ["Recursion depth", "O(log n)"], ["Stable", "yes"]],
    cxNote: "There are about log₂ n levels of splitting, and merging all the pieces on one level touches each of the n elements once. n work on each of log n levels gives O(n log n).",
    code: ["merge_sort"],
    view: [760, 440],
    inputs: [{ id: "arr", label: "Array (2–8 values)", type: "text", value: "38, 27, 43, 3, 9, 82, 10, 19" }],
    frames: function (p) {
      var vals = parseNums(p.arr, { minLen: 2, maxLen: 8, min: 0, max: 99 }), n = vals.length;
      var D = Math.ceil(Math.log2(n)), W = 760, CW = 50, GAP = 18, ROWH = 56, TOP = 34, CELL = 44, CH = 34;
      var splitDepth = {}; // boundary index m (between m-1 and m) -> depth that created it
      (function mark(lo, hi, d) { if (lo >= hi) return; var mid = lo + Math.floor((hi - lo) / 2); splitDepth[mid + 1] = d; mark(lo, mid, d + 1); mark(mid + 1, hi, d + 1); })(0, n - 1, 0);
      function bcount(i, d) { var c = 0; for (var m = 1; m <= i; m++) if (splitDepth[m] != null && splitDepth[m] < d) c++; return c; }
      function rowX0(d) { var total = bcount(n - 1, d); return (W - (n * CW + total * GAP)) / 2; }
      function cx(i, d) { return rowX0(d) + i * CW + bcount(i, d) * GAP; }
      function ry(row) { return TOP + row * ROWH; }
      var rows = 2 * D + 1, view = [W, TOP + rows * ROWH + 4];
      var segs = {}, order = [], edges = [], frames = [];
      function key(row, lo, hi) { return row + ":" + lo + "-" + hi; }
      function addSeg(row, lo, hi, d, vs, kind) { var k = key(row, lo, hi); segs[k] = { row: row, lo: lo, hi: hi, d: d, vals: vs, st: vs.map(function () { return "neutral"; }), kind: kind }; order.push(k); return k; }
      function segBox(k) { var s = segs[k]; return { x1: cx(s.lo, s.d), x2: cx(s.hi, s.d) + CELL, y1: ry(s.row), y2: ry(s.row) + CH }; }
      function snap(caption, vars, activeKey) {
        var back = "";
        back += rect(8, ry(0) - 12, W - 16, (D + 1) * ROWH - 4, "s-band");
        back += rect(8, ry(D + 1) - 12, W - 16, D * ROWH, "s-band-done");
        back += txt(18, ry(0) + 6, "DIVIDE", "t-head") + txt(18, ry(D + 1) + 6, "MERGE", "t-head");
        edges.forEach(function (e) {
          var a = segBox(e.from), c = segBox(e.to), A0 = segs[e.from], C0 = segs[e.to];
          var x1, x2;
          if (e.kind === "divide") { x1 = (cx(C0.lo, A0.d) + cx(C0.hi, A0.d) + CELL) / 2; x2 = (c.x1 + c.x2) / 2; }
          else { x1 = (a.x1 + a.x2) / 2; x2 = (cx(A0.lo, C0.d) + cx(A0.hi, C0.d) + CELL) / 2; }
          back += path("M" + r(x1) + "," + r(a.y2 + 2) + " C" + r(x1) + "," + r(a.y2 + 14) + " " + r(x2) + "," + r(c.y1 - 16) + " " + r(x2) + "," + r(c.y1 - 3), e.kind === "merge" ? "l-link-done" : "l-link", e.kind === "merge" ? "arrow-done" : "arrow");
        });
        order.forEach(function (k) {
          var s = segs[k];
          if (k === activeKey) { var bx = segBox(k); back += rect(bx.x1 - 4, bx.y1 - 4, bx.x2 - bx.x1 + 8, CH + 8, "s-white", 'style="stroke:var(--current-line);stroke-width:2;fill:none"'); }
          for (var i = s.lo; i <= s.hi; i++) {
            var v = s.vals[i - s.lo], st = s.st[i - s.lo];
            if (v == null) back += rect(cx(i, s.d), ry(s.row), CELL, CH, "s-empty");
            else {
              var g = rect(cx(i, s.d), ry(s.row), CELL, CH, stCls(st)) + txt(cx(i, s.d) + CELL / 2, ry(s.row) + CH / 2 + 1, v, "t-val");
              back += st === "faded" ? '<g class="s-faded">' + g + "</g>" : g;
            }
          }
        });
        frames.push({ back: back, caption: caption, vars: vars || [], view: view });
      }
      var levelsMerged = 0, totalMoves = 0;
      var root = addSeg(0, 0, n - 1, 0, vals.slice(), "divide");
      snap("Merge sort " + list(vals) + ". First divide: split every piece in half until each piece has one element.", [["n", n], ["levels", D]], root);
      function ms(lo, hi, d, k) {
        if (lo === hi) {
          segs[k].st = ["done"];
          snap("[" + segs[k].vals[0] + "] has one element, so it is already sorted. This is the base case: no further split.", [["range", lo + ".." + hi]], k);
          return k;
        }
        var mid = lo + Math.floor((hi - lo) / 2);
        var src = segs[k].vals;
        var L = addSeg(d + 1, lo, mid, d + 1, src.slice(0, mid - lo + 1), "divide");
        var R = addSeg(d + 1, mid + 1, hi, d + 1, src.slice(mid - lo + 1), "divide");
        edges.push({ from: k, to: L, kind: "divide" }, { from: k, to: R, kind: "divide" });
        snap("Divide " + list(src) + " at mid = " + mid + " into " + list(src.slice(0, mid - lo + 1)) + " and " + list(src.slice(mid - lo + 1)) + ".", [["range", lo + ".." + hi], ["mid", mid], ["depth", d + 1]], k);
        var Ls = ms(lo, mid, d + 1, L), Rs = ms(mid + 1, hi, d + 1, R);
        var T = addSeg(2 * D - d, lo, hi, d, new Array(hi - lo + 1).fill(null), "merge");
        edges.push({ from: Ls, to: T, kind: "merge" }, { from: Rs, to: T, kind: "merge" });
        var A = segs[Ls], B = segs[Rs], t = segs[T];
        A.st = A.st.map(function () { return "neutral"; }); B.st = B.st.map(function () { return "neutral"; });
        snap("Both halves are sorted. Merge " + list(A.vals) + " and " + list(B.vals) + ": repeatedly take the smaller front element.", [["merging", (hi - lo + 1) + " elements"]], T);
        var i = 0, j = 0, out = 0;
        while (i < A.vals.length || j < B.vals.length) {
          var fromA, msg;
          if (i < A.vals.length && j < B.vals.length) {
            A.st[i] = "compare"; B.st[j] = "compare";
            fromA = A.vals[i] <= B.vals[j];
            msg = A.vals[i] + (fromA ? " ≤ " : " > ") + B.vals[j] + ": take " + (fromA ? A.vals[i] : B.vals[j]) + ".";
          } else if (i < A.vals.length) { fromA = true; A.st[i] = "compare"; msg = "The right half is used up: copy " + A.vals[i] + " from the left half."; }
          else { fromA = false; B.st[j] = "compare"; msg = "The left half is used up: copy " + B.vals[j] + " from the right half."; }
          var v = fromA ? A.vals[i] : B.vals[j];
          t.vals[out] = v; t.st[out] = "current"; totalMoves++;
          snap(msg, [["placed", (out + 1) + " of " + (hi - lo + 1)]], T);
          if (fromA) { A.st[i] = "faded"; i++; } else { B.st[j] = "faded"; j++; }
          t.st[out] = "neutral"; out++;
          if (i < A.vals.length) A.st[i] = A.st[i] === "faded" ? "faded" : "neutral";
          if (j < B.vals.length) B.st[j] = B.st[j] === "faded" ? "faded" : "neutral";
        }
        t.st = t.st.map(function () { return "done"; });
        levelsMerged++;
        snap(list(t.vals) + " is sorted: " + (hi - lo + 1) + " elements placed with " + (hi - lo + 1) + " moves.", [["range", lo + ".." + hi]], T);
        return T;
      }
      var fin = ms(0, n - 1, 0, root);
      snap("Done: " + list(segs[fin].vals) + ". " + D + " level" + (D === 1 ? "" : "s") + " of splitting; each level of merging moved all " + n + " elements once (" + totalMoves + " moves in total, about n log₂ n).", [["moves", totalMoves], ["n log₂ n", (n * Math.log2(n)).toFixed(1)]], fin);
      return frames;
    }
  });

  /* =========================================================================
     11. Recursion
     ========================================================================= */
  register({
    id: "recursion", lecture: 7, title: "Recursion and the call stack",
    intro: "A recursive function calls itself on a smaller version of the problem. A base case answers the smallest version directly. Every call waits on the call stack until the call it made returns.",
    example: "factorial(4) = 4 × factorial(3) = 4 × 3 × factorial(2) = 4 × 3 × 2 × factorial(1), and factorial(1) = 1 is the base case. The results then return upwards: 1, 2, 6, 24.",
    complexity: [["Time (n calls)", "O(n)"], ["Stack space (n frames)", "O(n)"], ["Loop version, space", "O(1)"]],
    cxNote: "Each waiting call keeps a stack frame in memory. Without a base case the calls never stop and the program crashes with a stack overflow.",
    code: ["recursion"],
    view: [760, 420],
    inputs: [
      { id: "fn", label: "Function", type: "select", value: "fact", options: [["fact", "factorial(n)"], ["sum", "sum_to_n(n)"]] },
      { id: "n", label: "n (1–6)", type: "number", value: 4 }
    ],
    frames: function (p) {
      var n = parseInt1(p.n, 1, 6, "n"), fact = p.fn === "fact", name = fact ? "factorial" : "sum_to_n";
      var baseN = fact ? 1 : 0, calls = [], frames = [];
      for (var k = n; k >= baseN; k--) calls.push(k);
      var depthMax = calls.length, view = [760, Math.max(300, 50 + depthMax * 52 + 40)];
      var status = calls.map(function () { return "hidden"; }), result = calls.map(function () { return null; });
      var SX = 505, SW = 200, SB = view[1] - 24, SH = 40;
      function opSym() { return fact ? " × " : " + "; }
      function snap(caption, vars, active) {
        var back = "";
        back += txt(30, 22, "Calls (each one waits for the call below it)", "t-head");
        back += txt(SX, 22, "Call stack", "t-head");
        back += ln(SX - 6, SB + 2, SX + SW + 6, SB + 2, "l-axis");
        var stackDepth = 0;
        calls.forEach(function (c, d) {
          if (status[d] === "hidden") return;
          var x = 30 + d * 18, y = 40 + d * 52, w = 150;
          var st = status[d] === "active" ? "current" : status[d] === "returned" ? "done" : status[d] === "base" ? "done" : "compare";
          if (d > 0) back += path("M" + (x - 10) + "," + (y - 52 + 36) + " V" + (y + 18) + " H" + (x - 2), "l-link", "arrow");
          back += rect(x, y, w, 36, stCls(st)) + txt(x + 12, y + 23, name + "(" + c + ")", "t-lbl t-mono");
          var expr;
          if (c === baseN) expr = status[d] === "returned" || status[d] === "base" ? "base case → " + (fact ? 1 : 0) : "";
          else if (result[d] != null) expr = "= " + c + opSym() + result[d + 1] + " = " + result[d];
          else expr = "= " + c + opSym() + name + "(" + (c - 1) + ")  waiting";
          back += txt(x + w + 12, y + 23, expr, "t-sm t-mono");
          if (status[d] === "active" || status[d] === "waiting" || status[d] === "base") {
            var sy = SB - (stackDepth + 1) * (SH + 4);
            var top = status[d] === "active" || status[d] === "base";
            back += rect(SX, sy, SW, SH, stCls(top ? "current" : "neutral")) + txt(SX + 12, sy + 25, name + "(" + c + ")", "t-lbl t-mono") + txt(SX + SW - 12, sy + 25, "n = " + c, "t-sm t-end");
            stackDepth++;
          }
        });
        if (stackDepth) back += txt(SX + SW + 10, SB - stackDepth * (SH + 4) + 25, "← top", "t-sm");
        else back += txt(SX + SW / 2, SB - 20, "(empty)", "t-sm t-mid");
        frames.push({ back: back, caption: caption, vars: vars, view: view });
      }
      snap("Compute " + name + "(" + n + "). The stack is empty before the first call.", [["stack depth", 0]]);
      for (var d = 0; d < calls.length; d++) {
        if (d > 0) status[d - 1] = "waiting";
        var c = calls[d];
        if (c === baseN) {
          status[d] = "base"; result[d] = fact ? 1 : 0;
          snap("Call " + name + "(" + c + "). " + (fact ? "n ≤ 1" : "n = 0") + " is the base case: return " + result[d] + " straight away, with no further call. The stack is " + (d + 1) + " frame" + (d ? "s" : "") + " deep, its maximum.", [["n", c], ["stack depth", d + 1]]);
        } else {
          status[d] = "active";
          snap("Call " + name + "(" + c + "). n = " + c + " is not the base case, so it needs " + name + "(" + (c - 1) + ") first. A new frame is pushed on the stack.", [["n", c], ["stack depth", d + 1]]);
        }
      }
      for (var u = calls.length - 1; u >= 0; u--) {
        status[u] = "returned";
        if (u > 0) status[u - 1] = "active";
        if (u < calls.length - 1) result[u] = fact ? calls[u] * result[u + 1] : calls[u] + result[u + 1];
        if (u === calls.length - 1) {
          snap(name + "(" + calls[u] + ") returns " + result[u] + " and its frame is popped. Control goes back to the call that was waiting for it.", [["returned", result[u]], ["stack depth", u]]);
        } else {
          snap(name + "(" + calls[u] + ") receives " + result[u + 1] + " and returns " + calls[u] + opSym() + result[u + 1] + " = " + result[u] + ". Its frame is popped.", [["returned", result[u]], ["stack depth", u]]);
        }
      }
      snap(name + "(" + n + ") = " + result[0] + ". " + calls.length + " calls were made and up to " + calls.length + " frames were on the stack at once: O(n) time and O(n) space.", [["result", result[0]], ["calls", calls.length]]);
      return frames;
    }
  });

  /* =========================================================================
     12. Backtracking
     ========================================================================= */
  var MAZE = ["S...#", ".##.#", "...##", ".####", "....E"];
  var DIRS = [[0, 1, "right"], [1, 0, "down"], [0, -1, "left"], [-1, 0, "up"]];
  register({
    id: "backtracking", lecture: 7, title: "Backtracking in a maze",
    intro: "Find a path from S to E. At each cell, choose a direction and explore it. If every option from a cell fails, undo that choice (step back) and try the next option at the previous cell. Directions are tried in a fixed order: right, down, left, up.",
    example: "Going right first from S leads into a dead end at (1,3). The search backs out cell by cell to S, then tries down, meets a second dead end at (2,2), backs out again, and finally reaches E.",
    complexity: [["Cells on one path", "O(rows × cols)"], ["Worst case, general problems", "exponential"], ["Extra space (recursion)", "O(path length)"]],
    cxNote: "Backtracking can try a huge number of options in the worst case. Its value is that it gives up on a choice as soon as it fails, instead of building every complete path.",
    code: ["backtracking"],
    view: [760, 330],
    frames: function () {
      var N = 5, CS = 52, GX = 40, GY = 34, frames = [], onPath = [], dead = {}, log = [];
      function isOn(r0, c0) { return onPath.some(function (q) { return q[0] === r0 && q[1] === c0; }); }
      (function solve(r0, c0, from) {
        if (r0 < 0 || c0 < 0 || r0 >= N || c0 >= N || MAZE[r0][c0] === "#" || isOn(r0, c0)) return false;
        onPath.push([r0, c0, from]); log.push({ t: "enter", r: r0, c: c0, dir: from, path: onPath.slice() });
        if (MAZE[r0][c0] === "E") return true;
        for (var k = 0; k < 4; k++) if (solve(r0 + DIRS[k][0], c0 + DIRS[k][1], DIRS[k][2])) return true;
        var reasons = DIRS.map(function (dd) {
          var rr = r0 + dd[0], cc = c0 + dd[1], why;
          if (rr < 0 || cc < 0 || rr >= N || cc >= N) why = "outside the maze";
          else if (MAZE[rr][cc] === "#") why = "a wall";
          else if (isOn(rr, cc)) why = "already on the path";
          else why = "already explored and failed";
          return dd[2] + " is " + why;
        });
        onPath.pop(); log.push({ t: "back", r: r0, c: c0, reasons: reasons, path: onPath.slice() });
        return false;
      })(0, 0, null);
      function cname(q) { return "(" + q[0] + "," + q[1] + ")"; }
      function snap(caption, vars, cur, finalDone) {
        var back = "", pathSet = {};
        (cur.path || []).forEach(function (q, i) { pathSet[q[0] + "," + q[1]] = i; });
        for (var r0 = 0; r0 < N; r0++) for (var c0 = 0; c0 < N; c0++) {
          var x = GX + c0 * CS, y = GY + r0 * CS, ch = MAZE[r0][c0], k2 = r0 + "," + c0, cls;
          if (ch === "#") cls = "s-wall";
          else if (pathSet[k2] != null) cls = finalDone ? "s-done" : "s-current";
          else if (dead[k2]) cls = "s-removed";
          else cls = "s-white";
          back += '<rect x="' + x + '" y="' + y + '" width="' + CS + '" height="' + CS + '" class="' + cls + '"/>';
          if (ch === "S" || ch === "E") back += txt(x + CS / 2, y + CS / 2 + 1, ch, "t-val");
          else if (dead[k2] && pathSet[k2] == null) back += txt(x + CS / 2, y + CS / 2 + 1, "×", "t-val t-ptr-removed");
        }
        for (var i = 0; i < N; i++) { back += txt(GX + i * CS + CS / 2, GY - 8, String(i), "t-idx") + txt(GX - 10, GY + i * CS + CS / 2 + 4, String(i), "t-idx"); }
        if (cur.r != null) back += '<circle cx="' + (GX + cur.c * CS + CS / 2) + '" cy="' + (GY + cur.r * CS + CS / 2) + '" r="' + (MAZE[cur.r][cur.c] === "." ? 9 : 19) + '" class="l-ptr-ink" style="fill:none;stroke-width:2.5"/>';
        var PX = 360;
        back += txt(PX, GY + 2, "Current path (choices made so far)", "t-head");
        var pth = cur.path || [];
        var shown = pth.slice(-10);
        shown.forEach(function (q, i) {
          var idx = pth.length - shown.length + i;
          back += txt(PX, GY + 28 + i * 22, (idx + 1) + ".  " + cname(q) + (q[2] ? "   via " + q[2] : "   start"), "t-lbl t-mono");
        });
        if (!pth.length) back += txt(PX, GY + 28, "(empty)", "t-sm");
        frames.push({ back: back, caption: caption, vars: vars });
      }
      var backs = 0;
      snap("The maze: dark cells are walls. Start at S (0,0) and look for E (4,4). Each recursive call handles one cell.", [["path length", 0], ["backtracks", 0]], { path: [] });
      log.forEach(function (ev, i) {
        if (ev.t === "enter") {
          var last = i === log.length - 1;
          var cap = ev.dir ? "Choose: move " + ev.dir + " to (" + ev.r + "," + ev.c + ") and add it to the path." : "Start at S (0,0) and add it to the path.";
          if (last) cap = "Move " + ev.dir + " to (" + ev.r + "," + ev.c + "): this is E, the exit. Stop and keep the path.";
          snap(cap, [["path length", ev.path.length], ["backtracks", backs]], { r: ev.r, c: ev.c, path: ev.path }, false);
        } else {
          backs++; dead[ev.r + "," + ev.c] = true;
          var prev = ev.path[ev.path.length - 1];
          snap("Dead end at (" + ev.r + "," + ev.c + "): " + ev.reasons.join(", ") + ". Un-choose: remove it from the path" + (prev ? " and return to " + cname(prev) + " to try its next direction." : "."), [["path length", ev.path.length], ["backtracks", backs]], { r: prev ? prev[0] : null, c: prev ? prev[1] : null, path: ev.path });
        }
      });
      var fin = log[log.length - 1];
      snap("Path found: " + fin.path.length + " cells, shown in green. " + backs + " choices were undone along the way. Red cells are the dead ends that were explored and abandoned.", [["path length", fin.path.length], ["backtracks", backs]], { path: fin.path }, true);
      return frames;
    },
    extra: function () {
      return "<p class='callout'><strong>Backtracking versus ordinary recursion.</strong> Factorial makes one recursive call and never changes its mind. Backtracking makes a <em>choice</em> among several options, explores it recursively, and if that fails it <em>undoes the choice</em> (removes the cell from the path) before trying the next option. Choose, explore, un-choose: the undo step is what makes it backtracking.</p>";
    }
  });

  /* =========================================================================
     13. Linked list
     ========================================================================= */
  register({
    id: "linkedlist", lecture: 8, title: "Singly linked list",
    intro: "Each node holds a value and a link to the next node: a pointer in C and C++, a reference in Python. The list is reached through head, and the last node's link is NULL. Nodes can live anywhere in memory; only the links give the order.",
    example: "head → [10|•] → [20|•] → [30|/]. To add 5 at the front: make a node, point it at 10, then move head to it. Nothing else moves.",
    complexity: [["Access the i-th node", "O(n)"], ["Insert / delete at front", "O(1)"], ["Insert at end (no tail pointer)", "O(n)"], ["Delete a value (find it)", "O(n)"], ["Search", "O(n)"], ["Extra memory", "one link per node"]],
    cxNote: "Changing links is O(1); finding the right place is what costs O(n). Arrays are the opposite: finding index i is O(1), shifting is O(n).",
    code: ["linked_list"],
    view: [760, 300],
    init: function () { return { ops: [{ t: "trav" }, { t: "front", v: 5 }, { t: "end", v: 40 }, { t: "del", v: 20 }] }; },
    inputs: [{ id: "init", label: "Starting list", type: "text", value: "10, 20, 30" }],
    actions: [{ id: "trav", label: "Traverse" }, { id: "front", label: "Insert at front", value: true }, { id: "end", label: "Insert at end", value: true }, { id: "del", label: "Delete value", value: true }],
    actionValue: 25,
    act: function (state, p, id, v) {
      if (id !== "trav" && (v === "" || !/^-?\d+$/.test(String(v).trim()))) throw new Error("Enter a whole number in the value box first.");
      state.ops.push({ t: id, v: id === "trav" ? null : parseInt(v, 10) });
    },
    frames: function (p, state) {
      var init = String(p.init).trim() === "" ? [] : parseNums(p.init, { maxLen: 6 });
      var nodes = init.map(function (v, i) { return { id: "n" + i, v: v, next: null }; });
      for (var i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
      var head = nodes[0] || null, uid = nodes.length, frames = [];
      var NW = 100, NH = 46, STEP = 146, X0 = 110, Y = 96, BELOW = 206;
      function chain() { var a = [], c = head; while (c) { a.push(c); c = c.next; } return a; }
      function layout(extra) {
        var ch = chain(), pos = {};
        ch.forEach(function (nd, k) { pos[nd.id] = [X0 + k * STEP, Y]; });
        (extra || []).forEach(function (e) { pos[e.node.id] = e.at; });
        return pos;
      }
      function snap(caption, vars, o) {
        o = o || {};
        var pos = layout(o.loose), all = [], seenIds = {}, back = "", front = "";
        chain().concat((o.loose || []).map(function (e) { return e.node; })).forEach(function (nd) { if (!seenIds[nd.id]) { seenIds[nd.id] = 1; all.push(nd); } });
        var maxX = 0;
        all.forEach(function (nd) { maxX = Math.max(maxX, pos[nd.id][0]); });
        var W = Math.max(760, maxX + NW + 90);
        var headTarget = o.headAt !== undefined ? o.headAt : head;
        back += txt(22, Y + NH / 2 + 5, "head", "t-ptr t-ptr-ink", 'style="text-anchor:start"');
        if (headTarget) {
          var hp = pos[headTarget.id], hy = hp[1] + NH / 2;
          var hd = Math.abs(hp[1] - Y) < 1 ? "M64," + (Y + NH / 2) + " L" + (hp[0] - 3) + "," + hy : "M40," + (Y + NH / 2 + 12) + " C40," + (hy + 10) + " " + (hp[0] - 40) + "," + hy + " " + (hp[0] - 3) + "," + hy;
          back += path(hd, o.hlHead ? "l-link-hl" : "l-link", o.hlHead ? "arrow-hl" : "arrow");
        } else back += txt(22, Y + NH / 2 + 24, "= NULL (empty list)", "t-sm");
        all.forEach(function (nd) {
          var p0 = pos[nd.id];
          if (nd.next && pos[nd.next.id]) {
            var q = pos[nd.next.id], x1 = p0[0] + 78, y1 = p0[1] + NH / 2, x2 = q[0] - 3, y2 = q[1] + NH / 2;
            var hl = o.hlLink && o.hlLink === nd.id, faded = o.fadeLink && o.fadeLink === nd.id;
            var cls = hl ? "l-link-hl" : faded ? "l-link-faded" : "l-link", mk = hl ? "arrow-hl" : faded ? null : "arrow";
            var d;
            if (o.bypass && o.bypass === nd.id) d = "M" + x1 + "," + (p0[1] + 4) + " C" + (x1 + 20) + "," + (p0[1] - 64) + " " + (q[0] + 28) + "," + (q[1] - 64) + " " + (q[0] + 28) + "," + (q[1] - 3);
            else if (Math.abs(y1 - y2) < 1 && x2 > x1) d = "M" + x1 + "," + y1 + " L" + x2 + "," + y2;
            else if (q[1] < p0[1]) d = "M" + x1 + "," + y1 + " C" + (x1 + 40) + "," + y1 + " " + (q[0] + 50) + "," + (q[1] + NH + 50) + " " + (q[0] + 50) + "," + (q[1] + NH + 3);
            else d = "M" + x1 + "," + y1 + " C" + (x1 + 40) + "," + y1 + " " + (q[0] + 50) + "," + (q[1] - 50) + " " + (q[0] + 50) + "," + (q[1] - 3);
            back += path(d, cls, mk);
          } else if (!nd.next && o.noNull !== nd.id) {
            back += path("M" + (p0[0] + 78) + "," + (p0[1] + NH / 2) + " L" + (p0[0] + NW + 22) + "," + (p0[1] + NH / 2), "l-link", "arrow") + txt(p0[0] + NW + 26, p0[1] + NH / 2 + 5, "NULL", "t-sm t-mono");
          }
        });
        var items = all.filter(function (nd) { return !(o.hide && o.hide[nd.id]); }).map(function (nd) {
          var st = (o.st && o.st[nd.id]) || "neutral", p0 = pos[nd.id];
          var svg = rect(0, 0, 56, NH, stCls(st)) + rect(56, 0, 44, NH, "s-white") + txt(28, NH / 2 + 1, nd.v, "t-val");
          svg += nd.next ? circle(78, NH / 2, 4, "arrow-head") : ln(60, NH - 4, 96, 4, "l-link");
          return { key: nd.id, x: p0[0], y: p0[1], svg: st === "faded" ? '<g class="s-faded">' + svg + "</g>" : svg, enter: o.enter && o.enter[nd.id] };
        });
        (o.ptrs || []).forEach(function (q) {
          if (!q.node) return;
          var p0 = pos[q.node.id], cx = p0[0] + 28, yb = p0[1] + NH;
          front += ln(cx, yb + 28, cx, yb + 6, "l-ptr-" + q.tone) + path("M" + (cx - 5) + "," + (yb + 12) + " L" + cx + "," + (yb + 5) + " L" + (cx + 5) + "," + (yb + 12), "l-ptr-" + q.tone) + txt(cx, yb + 44, q.label, "t-ptr t-ptr-" + q.tone);
        });
        back += txt(22, 288, "each node:  data | next", "t-sm");
        frames.push({ items: items, back: back, front: front, caption: caption, vars: vars || [], view: [W, 300], opStart: o.opStart });
      }
      function listStr() { return chain().map(function (nd) { return nd.v; }).join(" → ") + (head ? " → NULL" : "NULL"); }
      snap(head ? "A linked list of " + chain().length + " nodes: " + listStr() + ". head points to the first node; the last node's next is NULL." : "An empty list: head is NULL.", [["length", chain().length]]);
      state.ops.forEach(function (op) {
        var ch = chain();
        if (op.t === "trav") {
          if (!head) { snap("Traverse: head is NULL, so there is nothing to visit.", [], { opStart: true }); return; }
          var out = [];
          ch.forEach(function (nd, k) {
            var st = {}; ch.forEach(function (m, j) { st[m.id] = j < k ? "done" : "neutral"; }); st[nd.id] = "current"; out.push(nd.v);
            snap(k === 0 ? "Traverse: start with current = head. Visit " + nd.v + "." : "current = current.next. Visit " + nd.v + ".", [["visited", out.join(", ")]], { st: st, ptrs: [{ node: nd, label: "current", tone: "current" }], opStart: k === 0 });
          });
          var st2 = {}; ch.forEach(function (m) { st2[m.id] = "done"; });
          snap("current = current.next is NULL: stop. " + ch.length + " nodes visited by following links: O(n).", [["visited", out.join(", ")]], { st: st2 });
        } else if (op.t === "front") {
          var nn = { id: "n" + uid++, v: op.v, next: null }, at = [X0, BELOW];
          var st3 = {}; st3[nn.id] = "current";
          var ent = {}; ent[nn.id] = [0, 40];
          snap("Insert " + op.v + " at the front. Step 1: create a node with data = " + op.v + " and next = NULL. Nothing points to it yet.", [], { loose: [{ node: nn, at: at }], st: st3, enter: ent, opStart: true });
          nn.next = head;
          snap("Step 2: newNode.next = head, so the new node points to " + (head ? head.v : "NULL") + ". Do this before moving head, or the rest of the list would be lost.", [], { loose: [{ node: nn, at: at }], st: st3, hlLink: nn.id });
          snap("Step 3: head = newNode. The new node is now the first node.", [], { loose: [{ node: nn, at: at }], st: st3, headAt: nn, hlHead: true });
          head = nn;
          var st4 = {}; st4[nn.id] = "done";
          snap("The list is " + listStr() + ". Two links changed and no node moved in memory: O(1).", [["length", chain().length]], { st: st4 });
        } else if (op.t === "end") {
          var ne = { id: "n" + uid++, v: op.v, next: null };
          var atE = [X0 + ch.length * STEP, BELOW];
          var st5 = {}; st5[ne.id] = "current"; var en = {}; en[ne.id] = [0, 40];
          snap("Insert " + op.v + " at the end. Step 1: create a node with data = " + op.v + " and next = NULL.", [], { loose: [{ node: ne, at: atE }], st: st5, enter: en, opStart: true });
          if (!head) {
            snap("The list is empty, so head = newNode.", [], { loose: [{ node: ne, at: atE }], st: st5, headAt: ne, hlHead: true });
            head = ne;
          } else {
            ch.forEach(function (nd, k) {
              var st6 = {}; st6[ne.id] = "current"; st6[nd.id] = "compare";
              snap(k === 0 ? "Step 2: start temp at head and walk until temp.next is NULL." : "temp.next is not NULL: temp = temp.next.", [["temp", nd.v]], { loose: [{ node: ne, at: atE }], st: st6, ptrs: [{ node: nd, label: "temp", tone: "compare" }] });
            });
            var last = ch[ch.length - 1]; last.next = ne;
            var st7 = {}; st7[ne.id] = "current"; st7[last.id] = "compare";
            snap("temp (" + last.v + ") is the last node. Step 3: temp.next = newNode.", [], { loose: [{ node: ne, at: atE }], st: st7, hlLink: last.id, ptrs: [{ node: last, label: "temp", tone: "compare" }] });
          }
          var st8 = {}; st8[ne.id] = "done";
          snap("The list is " + listStr() + ". Walking to the end took O(n). Keeping a separate tail pointer would make this O(1).", [["length", chain().length]], { st: st8 });
        } else if (op.t === "del") {
          if (!head) { snap("Delete " + op.v + ": the list is empty, nothing to delete.", [], { opStart: true }); return; }
          if (head.v === op.v) {
            var st9 = {}; st9[head.id] = "removed";
            snap("Delete " + op.v + ": it is in the first node. head = head.next.", [], { st: st9, headAt: head.next, hlHead: true, opStart: true });
            var old = head; head = head.next;
            snap("Free the old first node. The list is " + listStr() + ". O(1).", [["length", chain().length]], {});
            void old;
            return;
          }
          var prev = head, k2 = 0;
          snap("Delete " + op.v + ". We need the node before it, because that node's next must change. Start with prev = head.", [], { st: (function () { var s = {}; s[head.id] = "compare"; return s; })(), ptrs: [{ node: head, label: "prev", tone: "compare" }], opStart: true });
          while (prev.next && prev.next.v !== op.v) {
            var s1 = {}; s1[prev.id] = "compare";
            snap("prev.next holds " + prev.next.v + ", not " + op.v + ". Move prev forward.", [], { st: s1, ptrs: [{ node: prev.next, label: "prev", tone: "compare" }] });
            prev = prev.next; k2++;
          }
          if (!prev.next) {
            var s2 = {}; s2[prev.id] = "compare";
            snap("prev.next is NULL: we reached the end without finding " + op.v + ". The list is unchanged.", [], { st: s2, ptrs: [{ node: prev, label: "prev", tone: "compare" }] });
            return;
          }
          var target = prev.next, s3 = {}; s3[prev.id] = "compare"; s3[target.id] = "removed";
          snap("prev.next holds " + op.v + ": this is the node to delete.", [], { st: s3, ptrs: [{ node: prev, label: "prev", tone: "compare" }, { node: target, label: "target", tone: "removed" }] });
          var idx = chain().indexOf(target);
          prev.next = target.next;
          var loose = [{ node: target, at: [X0 + idx * STEP, Y] }];
          for (var c2 = target.next, kk2 = idx + 1; c2; c2 = c2.next, kk2++) loose.push({ node: c2, at: [X0 + kk2 * STEP, Y] });
          var s4 = {}; s4[prev.id] = "compare"; s4[target.id] = "removed";
          snap("prev.next = target.next: " + prev.v + " now points to " + (target.next ? target.next.v : "NULL") + ", skipping " + op.v + ".", [], { st: s4, loose: loose, bypass: target.next ? prev.id : null, hlLink: prev.id, fadeLink: target.id, noNull: target.next ? null : prev.id, ptrs: [{ node: prev, label: "prev", tone: "compare" }, { node: target, label: "target", tone: "removed" }] });
          snap("Free the target node. The list is " + listStr() + ". Unlinking was O(1); finding the node was O(n).", [["length", chain().length]], {});
        }
      });
      return frames;
    },
    extra: function () {
      return "<h4>Array or linked list?</h4><table><thead><tr><th>Operation</th><th>Array</th><th>Linked list</th></tr></thead><tbody>" +
        "<tr><td>Access element i</td><td>O(1): compute the position</td><td>O(n): follow i links</td></tr>" +
        "<tr><td>Insert or delete at the front</td><td>O(n): shift everything</td><td>O(1): change two links</td></tr>" +
        "<tr><td>Insert at the end</td><td>O(1) if there is room</td><td>O(n), or O(1) with a tail pointer</td></tr>" +
        "<tr><td>Insert or delete in the middle</td><td>O(n) shifting</td><td>O(1) relinking once you are there; getting there is O(n)</td></tr>" +
        "<tr><td>Search for a value</td><td>O(n); O(log n) if sorted</td><td>O(n), even if sorted</td></tr>" +
        "<tr><td>Memory</td><td>one block, no overhead</td><td>scattered nodes, one extra link each</td></tr></tbody></table>";
    }
  });

  /* =========================================================================
     14. Stack
     ========================================================================= */
  var STACK_CAP = 6;
  register({
    id: "stack", lecture: 9, title: "Stack (LIFO)",
    intro: "A stack only lets you add or remove at one end, the top. The last element pushed is the first one popped: Last In, First Out. Think of a pile of plates.",
    example: "push 10, push 20, push 30, then pop returns 30, not 10. peek looks at the top without removing it.",
    complexity: [["push", "O(1)"], ["pop", "O(1)"], ["peek / top", "O(1)"], ["isEmpty", "O(1)"], ["Search for a value", "O(n)"]],
    cxNote: "Popping from an empty stack is an underflow error; pushing onto a full fixed-size stack is an overflow. Always check isEmpty() before pop() or peek().",
    code: ["stack"],
    view: [760, 320],
    init: function () { return { ops: [["push", 10], ["push", 20], ["push", 30], ["peek"], ["pop"], ["pop"], ["push", 40], ["pop"], ["pop"], ["pop"]] }; },
    actions: [{ id: "push", label: "Push", value: true }, { id: "pop", label: "Pop" }, { id: "peek", label: "Peek" }],
    actionValue: 50,
    act: function (state, p, id, v) {
      if (id === "push" && (v === "" || !/^-?\d+$/.test(String(v).trim()))) throw new Error("Enter a whole number to push.");
      state.ops.push(id === "push" ? ["push", parseInt(v, 10)] : [id]);
    },
    frames: function (p, state) {
      var st = [], uid = 0, frames = [], CX = 300, CW = 160, BOT = 288, SH = 40, log = [];
      function sy(i) { return BOT - (i + 1) * SH - 2; }
      function snap(caption, vars, o) {
        o = o || {};
        var back = path("M" + CX + "," + (BOT - STACK_CAP * SH - 8) + " V" + BOT + " H" + (CX + CW) + " V" + (BOT - STACK_CAP * SH - 8), "l-ptr-ink");
        for (var i = 0; i < STACK_CAP; i++) back += txt(CX - 12, sy(i) + 25, String(i), "t-idx");
        back += txt(CX - 12, BOT + 22, "index", "t-sm t-end");
        if (st.length) back += txt(CX + CW + 16, sy(st.length - 1) + 25, "← top = " + (st.length - 1), "t-ptr t-ptr-ink", 'style="text-anchor:start"');
        else back += txt(CX + CW + 16, BOT - 14, "top = −1 (empty)", "t-ptr t-ptr-ink", 'style="text-anchor:start"');
        back += txt(30, 34, "Operations so far", "t-head");
        log.slice(-10).forEach(function (l, k) { back += txt(30, 58 + k * 22, l, "t-lbl t-mono"); });
        var items = st.map(function (e, i) { return { key: e.id, x: CX + 10, y: sy(i) + 3, svg: rect(0, 0, CW - 20, SH - 6, stCls(e.st)) + txt((CW - 20) / 2, (SH - 6) / 2 + 1, e.v, "t-val"), enter: e.enter }; });
        if (o.popped) items.push({ key: o.popped.id, x: CX + CW + 120, y: 40, svg: '<g class="s-faded">' + rect(0, 0, CW - 20, SH - 6, "s-removed") + txt((CW - 20) / 2, (SH - 6) / 2 + 1, o.popped.v, "t-val") + "</g>" });
        frames.push({ items: items, back: back, caption: caption, vars: vars, opStart: o.opStart });
        st.forEach(function (e) { delete e.enter; e.st = "neutral"; });
      }
      snap("An empty stack with room for " + STACK_CAP + " elements (an array-based stack). top = −1 means empty.", [["top", -1], ["size", 0]]);
      state.ops.forEach(function (op) {
        if (op[0] === "push") {
          if (st.length === STACK_CAP) { log.push("push " + op[1] + "  → overflow"); snap("push(" + op[1] + "): overflow. All " + STACK_CAP + " slots are full, so a fixed-size stack cannot accept it.", [["top", st.length - 1], ["size", st.length]], { opStart: true }); return; }
          st.push({ id: "s" + uid++, v: op[1], st: "current", enter: [0, -70] });
          log.push("push " + op[1]);
          snap("push(" + op[1] + "): top goes from " + (st.length - 2) + " to " + (st.length - 1) + " and " + op[1] + " is stored there.", [["top", st.length - 1], ["size", st.length]], { opStart: true });
        } else if (op[0] === "pop") {
          if (!st.length) { log.push("pop      → underflow"); snap("pop(): underflow. The stack is empty, so there is nothing to pop. Check isEmpty() first.", [["top", -1], ["size", 0]], { opStart: true }); return; }
          var e = st.pop(); log.push("pop      → " + e.v);
          snap("pop() removes and returns " + e.v + ", the most recently pushed value (LIFO). top is now " + (st.length - 1) + ".", [["returned", e.v], ["top", st.length - 1], ["size", st.length]], { popped: e, opStart: true });
        } else {
          if (!st.length) { log.push("peek     → empty"); snap("peek(): the stack is empty, there is no top element.", [["top", -1]], { opStart: true }); return; }
          st[st.length - 1].st = "compare"; log.push("peek     → " + st[st.length - 1].v);
          snap("peek() returns " + st[st.length - 1].v + " but leaves it on the stack.", [["returned", st[st.length - 1].v], ["top", st.length - 1], ["size", st.length]], { opStart: true });
        }
      });
      return frames;
    },
    extra: function () {
      return "<p class='callout'><strong>Where stacks appear:</strong> undo in an editor (the last change is undone first), matching brackets such as <code>{[()]}</code>, the browser's back button, and the call stack that runs recursive functions (Lecture 7).</p>";
    }
  });

  /* =========================================================================
     15. Queue
     ========================================================================= */
  register({
    id: "queue", lecture: 9, title: "Queue (FIFO)",
    intro: "A queue adds at the rear and removes from the front. The first element in is the first one out: First In, First Out, like a line at a counter.",
    example: "enqueue 10, 20, 30, then dequeue returns 10, the element that has waited longest.",
    complexity: [["enqueue", "O(1)"], ["dequeue", "O(1)"], ["front / peek", "O(1)"], ["isEmpty", "O(1)"], ["Search for a value", "O(n)"]],
    cxNote: "In this drawing everyone steps forward after a dequeue, like people in a line. A real array-based queue does not shift: it moves a front index instead (the circular queue in the code), which keeps dequeue O(1).",
    code: ["queue"],
    view: [760, 280],
    init: function () { return { ops: [["enq", 10], ["enq", 20], ["enq", 30], ["front"], ["deq"], ["enq", 40], ["deq"], ["deq"], ["deq"], ["deq"]] }; },
    actions: [{ id: "enq", label: "Enqueue", value: true }, { id: "deq", label: "Dequeue" }, { id: "front", label: "Front" }],
    actionValue: 50,
    act: function (state, p, id, v) {
      if (id === "enq" && (v === "" || !/^-?\d+$/.test(String(v).trim()))) throw new Error("Enter a whole number to enqueue.");
      state.ops.push(id === "enq" ? ["enq", parseInt(v, 10)] : [id]);
    },
    frames: function (p, state) {
      var q = [], uid = 0, frames = [], X0 = 170, CW = 64, GAP = 10, Y = 100, MAXQ = 7, log = [];
      function qx(i) { return X0 + i * (CW + GAP); }
      function snap(caption, vars, o) {
        o = o || {};
        var back = "";
        back += txt(X0 - 60, Y + 32, "out ←", "t-sm t-end") + txt(qx(MAXQ) + 10, Y + 32, "← in", "t-sm");
        back += ln(X0 - 14, Y - 14, qx(MAXQ) - GAP + 14, Y - 14, "l-rule") + ln(X0 - 14, Y + 66, qx(MAXQ) - GAP + 14, Y + 66, "l-rule");
        var front = "";
        if (q.length) {
          front += pointers([{ cx: qx(0) + CW / 2, label: "front", tone: "ink" }], Y + 52);
          if (q.length > 1) front += pointers([{ cx: qx(q.length - 1) + CW / 2, label: "rear", tone: "ink" }], Y + 52);
          else front = pointers([{ cx: qx(0) + CW / 2, label: "front = rear", tone: "ink" }], Y + 52);
        } else back += txt(X0 + 150, Y + 32, "empty queue", "t-sm t-mid");
        back += txt(30, 230, "Operations: " + (log.slice(-6).join(",  ") || "none yet"), "t-sm t-mono");
        var items = q.map(function (e, i) { return cellItem(e.id, qx(i), Y, CW, 52, e.v, e.st, e.enter); });
        if (o.out) items.push(cellItem(o.out.id, X0 - 140, Y, CW, 52, o.out.v, "faded"));
        frames.push({ items: items, back: back, front: front, caption: caption, vars: vars, opStart: o.opStart });
        q.forEach(function (e) { delete e.enter; e.st = "neutral"; });
      }
      snap("An empty queue. Elements join at the rear (right) and leave from the front (left).", [["size", 0]]);
      state.ops.forEach(function (op) {
        if (op[0] === "enq") {
          if (q.length >= MAXQ) { log.push("enqueue " + op[1] + " (full)"); snap("This drawing has room for " + MAXQ + " elements; dequeue some first.", [["size", q.length]], { opStart: true }); return; }
          q.push({ id: "q" + uid++, v: op[1], st: "current", enter: [80, 0] }); log.push("enqueue " + op[1]);
          snap("enqueue(" + op[1] + "): it joins at the rear" + (q.length === 1 ? ". It is both front and rear." : ", behind " + q[q.length - 2].v + "."), [["size", q.length], ["front", q[0].v], ["rear", op[1]]], { opStart: true });
        } else if (op[0] === "deq") {
          if (!q.length) { log.push("dequeue (underflow)"); snap("dequeue(): underflow. The queue is empty.", [["size", 0]], { opStart: true }); return; }
          var e = q.shift(); log.push("dequeue → " + e.v);
          snap("dequeue() removes and returns " + e.v + " from the front: it was waiting longest (FIFO)." + (q.length ? " " + q[0].v + " is the new front." : " The queue is now empty."), [["returned", e.v], ["size", q.length]], { out: e, opStart: true });
        } else {
          if (!q.length) { log.push("front (empty)"); snap("front(): the queue is empty.", [["size", 0]], { opStart: true }); return; }
          q[0].st = "compare"; log.push("front → " + q[0].v);
          snap("front() returns " + q[0].v + " without removing it.", [["returned", q[0].v], ["size", q.length]], { opStart: true });
        }
      });
      return frames;
    },
    extra: function () {
      return "<p class='callout'><strong>Where queues appear:</strong> print jobs, customer requests on a server, keyboard input buffers, and breadth-first search in trees and graphs, which you will meet after this course.</p>";
    }
  });

  /* =========================================================================
     16. Trees
     ========================================================================= */
  var TREE = {
    A: { x: 380, y: 50, kids: ["B", "C"] }, B: { x: 220, y: 130, kids: ["D", "E"], parent: "A" }, C: { x: 540, y: 130, kids: ["F", "G"], parent: "A" },
    D: { x: 140, y: 210, kids: [], parent: "B" }, E: { x: 300, y: 210, kids: ["H"], parent: "B" }, F: { x: 460, y: 210, kids: [], parent: "C" },
    G: { x: 620, y: 210, kids: [], parent: "C" }, H: { x: 350, y: 290, kids: [], parent: "E" }
  };
  function tDepth(k) { var d = 0; while (TREE[k].parent) { k = TREE[k].parent; d++; } return d; }
  function tHeight(k) { var h = -1; TREE[k].kids.forEach(function (c) { h = Math.max(h, tHeight(c)); }); return h + 1; }
  function tSub(k) { var a = [k]; TREE[k].kids.forEach(function (c) { a = a.concat(tSub(c)); }); return a; }
  function treeFrame(st, caption, o) {
    o = o || {};
    var back = "";
    if (o.levels) for (var lv = 0; lv <= 3; lv++) back += txt(40, 55 + lv * 80, (o.levels === "depth" ? "depth " : "level ") + lv, "t-sm");
    Object.keys(TREE).forEach(function (k) { TREE[k].kids.forEach(function (c) { var hl = o.edges && o.edges.indexOf(k + c) >= 0; back += ln(TREE[k].x, TREE[k].y, TREE[c].x, TREE[c].y, hl ? "l-link-hl" : "l-link"); }); });
    var items = Object.keys(TREE).map(function (k) {
      var svg = circle(0, 0, 22, stCls(st[k] || "neutral")) + txt(0, 1, k, "t-val");
      if (o.badge) svg += circle(24, -20, 11, "s-white") + txt(24, -19, o.badge(k), "t-sm t-mid", 'dominant-baseline="central" style="fill:var(--ink)!important;font-weight:600"');
      return { key: k, x: TREE[k].x, y: TREE[k].y, svg: '<g data-click="' + k + '">' + svg + "</g>" };
    });
    return { items: items, back: back, caption: caption, vars: o.vars || [] };
  }
  register({
    id: "trees", lecture: 10, title: "Trees: the vocabulary",
    intro: "A tree stores items in a hierarchy. One node is the root; every other node has exactly one parent, and nodes can have children. There are no cycles. Click any node to inspect it.",
    example: "A file system is a tree: a folder (parent) contains files and folders (children); files are leaves. An organisation chart is another.",
    complexity: [["Nodes", "n"], ["Edges", "n − 1"], ["Height (balanced binary)", "about log₂ n"], ["Height (worst, a chain)", "n − 1"]],
    cxNote: "Depth and height are counted in edges here, so the root has depth 0 and a leaf has height 0. Some books count nodes instead; check which convention a question uses.",
    code: ["bst"],
    view: [760, 330],
    frames: function () {
      var f = [], all = Object.keys(TREE);
      function S(map) { var s = {}; all.forEach(function (k) { s[k] = "neutral"; }); Object.keys(map || {}).forEach(function (k) { s[k] = map[k]; }); return s; }
      f.push(treeFrame(S(), "A tree with 8 nodes and 7 edges. Press Next to walk through the vocabulary, or click a node."));
      f.push(treeFrame(S({ A: "current" }), "The <b>root</b> is the top node, the only one without a parent. Here it is A."));
      f.push(treeFrame(S({ B: "current", D: "compare", E: "compare" }), "B is the <b>parent</b> of D and E. D and E are B's <b>children</b>, and they are <b>siblings</b> of each other. Every node except the root has exactly one parent.", { edges: ["BD", "BE"] }));
      f.push(treeFrame(S({ D: "done", H: "done", F: "done", G: "done" }), "A <b>leaf</b> is a node with no children: D, H, F and G. Nodes with children (A, B, C, E) are internal nodes."));
      f.push(treeFrame(S({ B: "current", D: "done", E: "done", H: "done" }), "The <b>subtree</b> rooted at B is B together with all its descendants: B, D, E and H. Every node is the root of its own subtree, which is why tree algorithms are naturally recursive.", { edges: ["BD", "BE", "EH"] }));
      f.push(treeFrame(S(), "The <b>depth</b> of a node is the number of edges from the root down to it. A has depth 0, B and C depth 1, H depth 3. Nodes at the same depth form a level.", { badge: tDepth, levels: "depth" }));
      f.push(treeFrame(S({ A: "current" }), "The <b>height</b> of a node is the number of edges on the longest path down to a leaf. Leaves have height 0. The height of the tree is the root's height: A → B → E → H gives 3.", { badge: tHeight, edges: ["AB", "BE", "EH"] }));
      f.push(treeFrame(S(), "Every node here has at most two children, so this is a <b>binary tree</b>. A node's two children are called its left child and right child. A binary search tree adds an ordering rule (next visualisation)."));
      return f;
    },
    click: function (p, state, k) {
      if (!TREE[k]) return null;
      var all = Object.keys(TREE), s = {}, sub = tSub(k), t = TREE[k];
      all.forEach(function (x) { s[x] = sub.indexOf(x) >= 0 ? "done" : "neutral"; });
      s[k] = "current"; if (t.parent) s[t.parent] = "compare";
      var cap = "Node <b>" + k + "</b>: " + (t.parent ? "parent " + t.parent : "the root, no parent") + "; " + (t.kids.length ? "children " + t.kids.join(" and ") : "no children, so it is a leaf") + "; depth " + tDepth(k) + "; height " + tHeight(k) + "; its subtree is " + sub.join(", ") + ".";
      var fr = treeFrame(s, cap, { vars: [["depth", tDepth(k)], ["height", tHeight(k)], ["subtree size", sub.length]] });
      return fr;
    }
  });

  /* =========================================================================
     17. Binary search tree
     ========================================================================= */
  register({
    id: "bst", lecture: 10, title: "Binary search tree",
    intro: "A binary search tree (BST) keeps one rule at every node: values in the left subtree are smaller, values in the right subtree are larger. To search or insert, compare at each node and go left or right, so only one path from the root is visited.",
    example: "Inserting 45 into the tree built from 50, 30, 70, 20, 40, 60, 80: 45 < 50 go left, 45 > 30 go right, 45 > 40 go right: an empty spot, so 45 becomes the right child of 40.",
    complexity: [["Search / insert (balanced)", "O(log n)"], ["Search / insert (worst, a chain)", "O(n)"], ["Traversal", "O(n)"], ["Space", "O(n)"]],
    cxNote: "Search costs one comparison per level, so it depends on the height h: O(h). Inserting values in sorted order builds a chain with h = n − 1, and search degrades to O(n). Self-balancing trees fix this; they are beyond this course.",
    code: ["bst"],
    view: [760, 360],
    init: function () { return { ops: [["ins", 45], ["find", 60], ["find", 65], ["in"]] }; },
    inputs: [{ id: "init", label: "Build from (up to 12 values)", type: "text", value: "50, 30, 70, 20, 40, 60, 80" }],
    actions: [{ id: "ins", label: "Insert", value: true }, { id: "find", label: "Search", value: true }, { id: "in", label: "Inorder" }, { id: "pre", label: "Preorder" }, { id: "post", label: "Postorder" }, { id: "skew", label: "Build from sorted input" }],
    actionValue: 55,
    act: function (state, p, id, v) {
      if (id === "skew") { p.init = "10, 20, 30, 40, 50"; state.ops = [["find", 50]]; return "start"; }
      if ((id === "ins" || id === "find") && (v === "" || !/^-?\d+$/.test(String(v).trim()))) throw new Error("Enter a whole number in the value box first.");
      if (id === "ins" || id === "find") {
        var x = parseInt(v, 10);
        if (x < 1 || x > 99) throw new Error("Use values from 1 to 99.");
        state.ops.push([id, x]);
      } else state.ops.push([id]);
    },
    frames: function (p, state) {
      var init = parseNums(p.init, { maxLen: 12, min: 1, max: 99 }), root = null, frames = [];
      function ins(node, v) { if (!node) return { v: v, l: null, r: null }; if (v < node.v) node.l = ins(node.l, v); else if (v > node.v) node.r = ins(node.r, v); return node; }
      init.forEach(function (v) { root = ins(root, v); });
      function nodesInorder(nd, d, out) { if (!nd) return out; nodesInorder(nd.l, d + 1, out); out.push({ nd: nd, d: d }); nodesInorder(nd.r, d + 1, out); return out; }
      function height(nd) { return nd ? 1 + Math.max(height(nd.l), height(nd.r)) : -1; }
      function count(nd) { return nd ? 1 + count(nd.l) + count(nd.r) : 0; }
      function snap(caption, vars, o) {
        o = o || {};
        var lst = nodesInorder(root, 0, []), n = lst.length, W = 760;
        var sp = n > 1 ? Math.min(66, (W - 100) / (n - 1)) : 0, x0 = (W - sp * (n - 1)) / 2, pos = new Map();
        var maxD = 0;
        lst.forEach(function (e, i) { pos.set(e.nd, [x0 + i * sp, 44 + e.d * 62]); maxD = Math.max(maxD, e.d); });
        var H = 44 + maxD * 62 + 110, back = "", items = [];
        lst.forEach(function (e) {
          [e.nd.l, e.nd.r].forEach(function (c) { if (c) { var a = pos.get(e.nd), z = pos.get(c); var hl = o.path && o.path.indexOf(e.nd) >= 0 && o.path.indexOf(c) >= 0; back += ln(a[0], a[1], z[0], z[1], hl ? "l-link-hl" : "l-link"); } });
        });
        lst.forEach(function (e) {
          var q = pos.get(e.nd), st = (o.st && o.st.get(e.nd)) || "neutral";
          var svg = circle(0, 0, 21, stCls(st)) + txt(0, 1, e.nd.v, "t-val");
          if (o.badge && o.badge.has(e.nd)) svg += circle(20, -19, 10, "s-white") + txt(20, -18, o.badge.get(e.nd), "t-sm t-mid", 'dominant-baseline="central" style="fill:var(--ink)!important;font-weight:600"');
          items.push({ key: "v" + e.nd.v, x: q[0], y: q[1], svg: st === "faded" ? '<g class="s-faded">' + svg + "</g>" : svg, enter: o.enter === e.nd ? [0, -30] : null });
        });
        if (o.ghost) {
          var gp = pos.get(o.ghost.parent), gx = gp[0] + (o.ghost.side === "l" ? -34 : 34), gy = gp[1] + 62;
          back += ln(gp[0], gp[1], gx, gy, "l-link-faded") + '<circle cx="' + gx + '" cy="' + gy + '" r="19" class="s-empty" style="stroke:var(--removed-line)"/>' + txt(gx, gy + 4, "null", "t-sm t-mid");
        }
        if (o.output) {
          back += txt(40, H - 44, o.outLabel || "Visited:", "t-head");
          o.output.forEach(function (v, i) { back += rect(40 + i * 46, H - 34, 40, 28, "s-done") + txt(60 + i * 46, H - 19, v, "t-val"); });
        }
        frames.push({ items: items, back: back, caption: caption, vars: vars || [], view: [W, Math.max(260, H)], opStart: o.opStart });
      }
      var n0 = count(root), h0 = height(root);
      var skewNote = n0 > 2 && h0 === n0 - 1 ? " Because the values arrived in sorted order, every node has only one child: the tree is a chain of height " + h0 + ", no better than a linked list." : "";
      snap("BST built by inserting " + init.join(", ") + " in that order. At every node, smaller values are on the left and larger on the right." + skewNote, [["nodes", n0], ["height", h0]]);
      state.ops.forEach(function (op) {
        var t = op[0];
        if (t === "ins" || t === "find") {
          var v = op[1], cur = root, path = [], st = new Map(), cmp = 0, parent = null, side = null;
          if (!root) {
            if (t === "ins") { root = { v: v, l: null, r: null }; st.set(root, "done"); snap("The tree is empty, so " + v + " becomes the root.", [["nodes", 1]], { st: st, enter: root, opStart: true }); }
            else snap("The tree is empty: " + v + " is not found.", [], { opStart: true });
            return;
          }
          var first = true;
          while (cur) {
            path.push(cur); cmp++;
            var m = new Map();
            path.slice(0, -1).forEach(function (x) { m.set(x, "compare"); }); m.set(cur, "current");
            if (v === cur.v) {
              m.set(cur, "done");
              snap((first ? (t === "ins" ? "Insert " : "Search for ") + v + ". " : "") + v + " = " + cur.v + ": " + (t === "find" ? "found after " + cmp + " comparison" + (cmp === 1 ? "" : "s") + "." : "already in the tree. This BST ignores duplicates."), [["comparisons", cmp]], { st: m, path: path, opStart: first });
              return;
            }
            var goLeft = v < cur.v;
            snap((first ? (t === "ins" ? "Insert " : "Search for ") + v + ", starting at the root. " : "") + v + (goLeft ? " < " : " > ") + cur.v + ": go " + (goLeft ? "left" : "right") + ".", [["comparisons", cmp]], { st: m, path: path, opStart: first });
            first = false; parent = cur; side = goLeft ? "l" : "r"; cur = goLeft ? cur.l : cur.r;
          }
          if (t === "find") {
            var m2 = new Map(); path.forEach(function (x) { m2.set(x, "compare"); });
            snap("The " + (side === "l" ? "left" : "right") + " child of " + parent.v + " is empty: " + v + " is not in the tree. " + cmp + " comparisons, one per level on the path.", [["comparisons", cmp], ["height", height(root)]], { st: m2, path: path, ghost: { parent: parent, side: side } });
          } else {
            var nn = { v: v, l: null, r: null }; parent[side] = nn;
            var m3 = new Map(); path.forEach(function (x) { m3.set(x, "compare"); }); m3.set(nn, "done");
            snap("The " + (side === "l" ? "left" : "right") + " child of " + parent.v + " is empty: place " + v + " there. " + cmp + " comparisons. The BST rule still holds everywhere.", [["comparisons", cmp], ["nodes", count(root)], ["height", height(root)]], { st: m3, path: path.concat([nn]), enter: nn });
          }
        } else {
          var order = [], name = { in: "Inorder", pre: "Preorder", post: "Postorder" }[t];
          var rule = { in: "left subtree, node, right subtree", pre: "node, left subtree, right subtree", post: "left subtree, right subtree, node" }[t];
          (function walk(nd) { if (!nd) return; if (t === "pre") order.push(nd); walk(nd.l); if (t === "in") order.push(nd); walk(nd.r); if (t === "post") order.push(nd); })(root);
          if (!order.length) { snap(name + ": the tree is empty.", [], { opStart: true }); return; }
          snap(name + " traversal visits: " + rule + ", applied recursively at every node.", [], { opStart: true, output: [], outLabel: name + ":" });
          var badge = new Map(), out = [];
          order.forEach(function (nd, i) {
            badge.set(nd, i + 1); out.push(nd.v);
            var m4 = new Map(); order.slice(0, i).forEach(function (x) { m4.set(x, "done"); }); m4.set(nd, "current");
            var why = t === "in" ? (nd.l ? "its left subtree is finished" : "it has no left subtree") : t === "pre" ? "a node is visited before its subtrees" : (nd.l || nd.r ? "both its subtrees are finished" : "it is a leaf");
            snap("Visit " + nd.v + ": " + why + ".", [["visited", i + 1 + " of " + order.length]], { st: m4, badge: badge, output: out.slice(), outLabel: name + ":" });
          });
          var m5 = new Map(); order.forEach(function (x) { m5.set(x, "done"); });
          var end = t === "in" ? " Inorder traversal of a BST always gives the values in sorted order." : t === "pre" ? " Preorder lists a node before everything below it, so it can be used to copy a tree." : " Postorder finishes children before parents, so it is the order for deleting a tree.";
          snap(name + ": " + out.join(", ") + "." + end + " Each node visited once: O(n).", [], { st: m5, badge: badge, output: out, outLabel: name + ":" });
        }
      });
      return frames;
    }
  });

  /* =========================================================================
     18. Problem-solving method
     ========================================================================= */
  var PS_STEPS = ["Understand the problem", "Identify input and output", "Work through a small example", "Find a basic approach", "Improve the approach", "Identify the data structure", "Analyse complexity", "Test edge cases"];
  function psTable(s, counts, hl) {
    var h = "<table><tr><th>index</th>" + s.split("").map(function (c, i) { return "<th>" + i + "</th>"; }).join("") + "</tr><tr><th>char</th>" +
      s.split("").map(function (c, i) { return "<td class='" + (i === hl ? "hl" : "") + "'>" + c + "</td>"; }).join("") + "</tr>";
    if (counts) h += "<tr><th>count</th>" + s.split("").map(function (c, i) { return "<td class='" + (i === hl ? "hl" : "") + "'>" + counts[c] + "</td>"; }).join("") + "</tr>";
    return h + "</table>";
  }
  register({
    id: "problem", lecture: 10, title: "A method for solving problems",
    intro: "Unfamiliar OA questions become manageable when you follow the same steps every time instead of jumping to code. Here the eight steps are applied to a short OA-style problem.",
    example: "Problem: given a string of lowercase letters, return the index of the first character that appears exactly once, or −1 if there is none. For “swiss” the answer is 1 ('w').",
    complexity: [["Basic approach (recount each)", "O(n²)"], ["Improved (count once)", "O(n)"], ["Extra space (26 counters)", "O(1)"]],
    cxNote: "Two separate loops of n steps each are 2n steps, still O(n). Nested loops multiply; consecutive loops add.",
    code: ["first_unique"],
    view: [760, 300],
    frames: function () {
      var problem = "<div class='ps-problem'><b>Problem.</b> Given a string <code>s</code> of lowercase letters, return the index of the first character that appears exactly once. If every character repeats, return <code>-1</code>.</div>";
      var counts = { s: 3, w: 1, i: 1 };
      var bodies = [
        "<p>Restate it in your own words: <em>scan from the left; the answer is the first position whose character never appears anywhere else.</em></p><p>Ask about anything unclear before solving:</p><ul><li>Only lowercase letters? (Yes.)</li><li>Return the index or the character? (The index.)</li><li>What if nothing is unique? (Return −1.)</li></ul>",
        "<ul><li><b>Input:</b> a string <code>s</code>, length n, for example up to 10⁵ characters, letters a to z.</li><li><b>Output:</b> one integer: an index from 0 to n − 1, or −1.</li></ul><p>The size limit matters: with n = 10⁵, an O(n²) solution does about 10¹⁰ steps, far too slow for a typical time limit. That already hints we need something close to O(n).</p>",
        "<p>Do it by hand for <code>s = \"swiss\"</code>. Count each character:</p>" + psTable("swiss", counts, 1) + "<p>Scanning left to right, s has count 3, then w has count 1. The answer is <b>1</b>. Note that i (index 2) is also unique, but w comes first.</p>",
        "<p>The most direct idea: for each position i, count how many times <code>s[i]</code> appears by scanning the whole string.</p><pre>for i in 0..n-1:\n    count = 0\n    for j in 0..n-1:\n        if s[j] == s[i]: count += 1\n    if count == 1: return i\nreturn -1</pre><p>It is correct, and it is a good first answer to say out loud. But two nested loops give <b>O(n²)</b>.</p>",
        "<p>Look for <em>repeated work</em>. In “swiss” the brute force counts 's' three separate times, getting 3 each time.</p><p>Count every character <b>once</b>, store the counts, then make a second pass to find the first character with count 1:</p><pre>count = table of 26 zeros\nfor ch in s: count[ch] += 1\nfor i in 0..n-1:\n    if count[s[i]] == 1: return i\nreturn -1</pre>",
        "<p>We need to look up a count by character, quickly and many times. That is exactly a <b>frequency table</b> (Lecture 3):</p><ul><li>An array of 26 integers indexed by <code>ch - 'a'</code> works because the alphabet is fixed and small.</li><li>A hash map (<code>dict</code>, <code>unordered_map</code>) works for any characters.</li></ul><p>Recognising “count things, then look them up” is the key step that turns O(n²) into O(n).</p>",
        "<ul><li><b>Time:</b> first pass n steps, second pass at most n steps: 2n, which is <b>O(n)</b>.</li><li><b>Space:</b> 26 counters whatever n is: <b>O(1)</b> extra. With a hash map over k distinct characters it is O(k).</li></ul><p>For n = 10⁵ that is about 2 × 10⁵ steps instead of 10¹⁰.</p>",
        "<p>Test the cases that break careless solutions:</p><table><tr><th>input</th><th>expected</th><th>why test it</th></tr><tr><td>\"aabb\"</td><td>-1</td><td>nothing unique</td></tr><tr><td>\"z\"</td><td>0</td><td>single character</td></tr><tr><td>\"aabbc\"</td><td>4</td><td>answer at the very end</td></tr><tr><td>\"level\"</td><td>2</td><td>unique in the middle</td></tr><tr><td>\"\"</td><td>-1</td><td>empty string, if allowed</td></tr></table><p>The C, C++ and Python versions in the code tab run several of these and check that the brute force and the improved version agree.</p>"
      ];
      var caps = [
        "Step 1: make sure you know exactly what is being asked before you think about code.",
        "Step 2: pin down the input, the output and the constraints. The constraints tell you how fast the solution must be.",
        "Step 3: solve a small example by hand. It checks your understanding and often shows the method.",
        "Step 4: find any correct approach first, and state its complexity.",
        "Step 5: improve it by removing repeated work.",
        "Step 6: name the data structure that supports the improvement.",
        "Step 7: analyse the time and space of the final approach.",
        "Step 8: test edge cases before you submit."
      ];
      return PS_STEPS.map(function (name, i) {
        var lis = PS_STEPS.map(function (n2, j) { return "<li class='" + (j < i ? "done" : j === i ? "now" : "") + "'>" + n2 + "</li>"; }).join("");
        return { html: "<div class='ps'><ol class='ps-steps'>" + lis + "</ol><div class='ps-body'>" + (i === 0 ? problem : "") + "<h5>" + (i + 1) + ". " + name + "</h5>" + bodies[i] + "</div></div>", caption: caps[i], vars: [["step", (i + 1) + " of 8"]] };
      });
    }
  });
})();
