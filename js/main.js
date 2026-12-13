/* ==========================================================================
   Page rendering, the Visual Lab controller and the code explorer.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.COURSE, V = window.DSAViz, CODE = window.CODE_DATA || {};
  var U = V.util, esc = U.esc;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* file:// may block storage */ } }
  };

  /* ------------------------------------------------------------ navigation */
  var toggle = document.querySelector(".nav-toggle"), nav = $("site-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
  if ("IntersectionObserver" in window) {
    var links = {};
    nav.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  }

  /* ------------------------------------------------------------ hero figure */
  (function hero() {
    var svg = document.querySelector(".hero-svg");
    var a = [3, 8, 12, 17, 23, 31, 38, 45, 52], W = 420, cw = 40, gap = 4, x0 = (W - (9 * cw + 8 * gap)) / 2, out = "";
    var stages = [
      [0, 8, 4, "compare", "9 candidates: middle is 23 < 45, keep the right half"],
      [5, 8, 6, "compare", "4 candidates: middle is 38 < 45, keep the right half"],
      [7, 8, 7, "done", "2 candidates: middle is 45, found at index 7"]
    ];
    a.forEach(function (v, i) { out += U.txt(x0 + i * (cw + gap) + cw / 2, 16, String(i), "t-idx"); });
    stages.forEach(function (s, k) {
      var y = 28 + k * 90;
      a.forEach(function (v, i) {
        var st = i === s[2] ? s[3] : (i >= s[0] && i <= s[1] ? "neutral" : "faded");
        out += '<g transform="translate(' + (x0 + i * (cw + gap)) + "," + y + ')">' + U.cellSvg(cw, 40, v, st) + "</g>";
      });
      out += U.txt(x0, y + 62, s[4], "t-sm");
    });
    svg.insertAdjacentHTML("beforeend", out);
  })();

  /* ---------------------------------------------------------- static parts */
  $("method-flow").innerHTML = C.method.map(function (m) { return "<li><strong>" + esc(m.name) + "</strong><span>" + esc(m.text) + "</span></li>"; }).join("");

  $("syllabus").innerHTML = C.lectures.map(function (L) {
    var viz = L.viz.map(function (id) { var d = V.byId[id]; return d ? '<li><a href="#lab" data-viz="' + id + '">' + esc(d.title) + "</a></li>" : ""; }).join("");
    return '<li class="lecture" id="lecture-' + L.n + '">' +
      '<div class="lecture-num" aria-hidden="true">' + String(L.n).padStart(2, "0") + "</div>" +
      "<div><h3><span class='sr-only'>Lecture " + L.n + ": </span>" + esc(L.title) + "</h3>" +
      '<p class="topics">' + esc(L.topics) + "</p>" +
      '<p class="learn-label">You will learn</p><ul class="learn">' + L.learn.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="lecture-meta"><p>Lecture ' + L.n + " · 1 hour</p><p>Visual demonstration:</p><ul class=\"vlinks\">" + viz + "</ul></div></li>";
  }).join("");
  $("syllabus").addEventListener("click", function (e) {
    var a = e.target.closest("a[data-viz]");
    if (a) { select(a.getAttribute("data-viz")); }
  });

  $("outcomes-list").innerHTML = C.outcomes.map(function (o) { return "<li><div><strong>" + esc(o[0]) + ":</strong> <span>" + esc(o[1]) + "</span></div></li>"; }).join("");
  $("faq-list").innerHTML = C.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><div class='answer'>" + f.a.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div></details>"; }).join("");

  (function survey() {
    $("survey-box").innerHTML = "<div class='survey-intro'><p class='section-num'>07</p><h2>Course feedback</h2>" +
      "<p>Tell us how the course is going and which topics you would like covered.</p>" +
      "<p class='assure'>Your feedback is sent securely through Web3Forms.</p></div>" +
      "<form class='survey-form' id='survey-form' action='https://api.web3forms.com/submit' method='POST'>" +
      "<input type='hidden' name='d3a7f463-2f8b-45c3-b928-a5d8e46b5a8d' value=''>" +
      "<label for='survey-name'>Name</label><input id='survey-name' type='text' name='name' autocomplete='name' required>" +
      "<label for='survey-email'>Email</label><input id='survey-email' type='email' name='email' autocomplete='email' required>" +
      "<fieldset class='rating-field'><legend>How would you rate the course? (1 = low, 5 = high)</legend><div class='rating-options'>" +
      [1, 2, 3, 4, 5].map(function (n) { return "<label><input type='radio' name='rating' value='" + n + "' required><span>" + n + "</span></label>"; }).join("") +
      "</div></fieldset><label for='survey-message'>Comments or topics you would like covered</label>" +
      "<textarea id='survey-message' name='message' rows='4' required></textarea>" +
      "<button class='btn btn-primary' type='submit'>Submit feedback</button>" +
      "<p class='survey-status' id='survey-status' role='status' aria-live='polite'></p></form>";
    var form = $("survey-form"), status = $("survey-status"), button = form.querySelector("button[type='submit']");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      button.disabled = true;
      status.textContent = "Sending your feedback…";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (response) {
          if (!response.ok) throw new Error("Submission failed");
          return response.json();
        })
        .then(function (result) {
          if (!result.success) throw new Error("Submission failed");
          status.textContent = "Thanks — your feedback has been submitted.";
          form.reset();
        })
        .catch(function () { status.textContent = "We couldn't confirm the submission. Please check the access key and try again."; })
        .then(function () { button.disabled = false; });
    });
  })();

  /* ============================================================ Visual Lab */
  var svg = $("viz-svg"), layerBack = $("layer-back"), layerItems = $("layer-items"), layerFront = $("layer-front");
  var htmlBox = $("viz-html"), form = $("viz-inputs");
  var cur = null, P = {}, S = null, frames = [], idx = 0, timer = null, transient = false;

  // index list + mobile select
  var listHtml = "", selHtml = "", lastLec = 0;
  V.list.forEach(function (d) {
    if (d.lecture !== lastLec) {
      var L = C.lectures[d.lecture - 1];
      listHtml += '<li class="grp">Lecture ' + d.lecture + "</li>";
      if (lastLec) selHtml += "</optgroup>";
      selHtml += '<optgroup label="Lecture ' + d.lecture + ": " + esc(L.title) + '">';
      lastLec = d.lecture;
    }
    listHtml += '<li><button type="button" data-viz="' + d.id + '"><span class="n">' + d.n + "</span>" + esc(d.title) + "</button></li>";
    selHtml += '<option value="' + d.id + '">' + d.n + ". " + esc(d.title) + "</option>";
  });
  $("lab-list").innerHTML = listHtml;
  $("lab-select").innerHTML = selHtml + "</optgroup>";
  $("lab-list").addEventListener("click", function (e) { var b = e.target.closest("button[data-viz]"); if (b) select(b.getAttribute("data-viz"), true); });
  $("lab-select").addEventListener("change", function () { select(this.value, true); });

  function defaults(def) {
    var p = {};
    (def.inputs || []).forEach(function (i) { p[i.id] = i.value; });
    return p;
  }

  function buildInputs(def) {
    form.innerHTML = "";
    var hasApply = false;
    (def.inputs || []).forEach(function (inp) {
      var id = "in-" + def.id + "-" + inp.id, f;
      if (inp.type === "select") {
        f = el("label", { class: "field field-sel", for: id }, esc(inp.label));
        var s = el("select", { id: id, "data-key": inp.id });
        inp.options.forEach(function (o) { var op = el("option", { value: o[0] }, esc(o[1])); s.appendChild(op); });
        f.appendChild(s);
      } else if (inp.type === "range") {
        f = el("label", { class: "field", for: id }, esc(inp.label) + ': <span class="range-val" id="' + id + '-val"></span>');
        f.appendChild(el("input", { id: id, type: "range", min: inp.min, max: inp.max, step: 1, "data-key": inp.id }));
      } else {
        f = el("label", { class: "field" + (inp.type === "number" || inp.short ? " field-num" : ""), for: id }, esc(inp.label));
        var ii = el("input", { id: id, type: inp.type === "number" ? "number" : "text", "data-key": inp.id, spellcheck: "false" });
        if (inp.short) { ii.setAttribute("maxlength", "1"); ii.style.width = "4rem"; ii.style.minWidth = "0"; }
        f.appendChild(ii);
        hasApply = true;
      }
      f.dataset.field = inp.id;
      form.appendChild(f);
    });
    if (hasApply || (def.inputs || []).some(function (i) { return i.type === "select" && !i.live; })) {
      form.appendChild(el("button", { type: "submit", class: "apply" }, "Run with these values"));
    }
    syncForm();
  }
  function syncForm() {
    if (!cur) return;
    (cur.inputs || []).forEach(function (inp) {
      var e = $("in-" + cur.id + "-" + inp.id);
      if (!e) return;
      e.value = P[inp.id];
      if (inp.type === "range") $("in-" + cur.id + "-" + inp.id + "-val").textContent = P[inp.id];
      var wrap = e.closest(".field");
      wrap.hidden = inp.showIf ? !inp.showIf(P) : false;
    });
  }
  function readForm() {
    (cur.inputs || []).forEach(function (inp) {
      var e = $("in-" + cur.id + "-" + inp.id);
      if (e) P[inp.id] = e.value;
    });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); stop(); readForm(); recompute(0); });
  form.addEventListener("input", function (e) {
    var key = e.target.getAttribute("data-key"), inp = (cur.inputs || []).filter(function (i) { return i.id === key; })[0];
    if (!inp) return;
    if (inp.type === "range") { P[key] = e.target.value; $(e.target.id + "-val").textContent = e.target.value; if (inp.live) recompute(idx, true); }
  });
  form.addEventListener("change", function (e) {
    var key = e.target.getAttribute("data-key"), inp = (cur.inputs || []).filter(function (i) { return i.id === key; })[0];
    if (!inp || inp.type !== "select") return;
    readForm(); syncForm();
    recompute(inp.live ? idx : 0, !!inp.live);
  });

  function buildActions(def) {
    var box = $("viz-actions");
    box.innerHTML = "";
    if (!def.actions) return;
    box.appendChild(el("p", { class: "act-label" }, "Add an operation. It is appended to the steps above and the view jumps to it."));
    if (def.actions.some(function (a) { return a.value; })) {
      var f = el("label", { class: "field field-num", for: "act-value" }, "Value");
      f.appendChild(el("input", { id: "act-value", type: "number", value: def.actionValue }));
      box.appendChild(f);
    }
    def.actions.forEach(function (a) {
      var btn = el("button", { type: "button", class: "act", "data-act": a.id }, esc(a.label));
      box.appendChild(btn);
    });
  }
  $("viz-actions").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]");
    if (!b) return;
    var v = $("act-value") ? $("act-value").value : "";
    try {
      readForm();
      var res = cur.act(S, P, b.getAttribute("data-act"), v);
      syncForm();
      $("viz-error").textContent = "";
      stop();
      if (recompute(0)) {
        if (res === "start") show(0);
        else { var last = 0; frames.forEach(function (f, i) { if (f.opStart) last = i; }); show(last); }
      }
    } catch (err) { $("viz-error").textContent = err.message; }
  });

  function select(id, focusStage) {
    var def = V.byId[id];
    if (!def) return;
    stop();
    cur = def; P = defaults(def); S = def.init ? def.init() : null;
    $("lab-list").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-current", b.getAttribute("data-viz") === id ? "true" : "false"); });
    $("lab-select").value = id;
    $("stage-lecture").textContent = "Lecture " + def.lecture + " · Visualisation " + def.n + " of " + V.list.length;
    $("stage-title").textContent = def.title;
    $("stage-intro").textContent = def.intro;
    $("viz-example").textContent = def.example;
    $("viz-complexity").innerHTML = def.complexity.map(function (c) { return "<tr><th>" + esc(c[0]) + "</th><td>" + esc(c[1]) + "</td></tr>"; }).join("");
    $("viz-cx-note").textContent = def.cxNote || "";
    $("viz-svg-title").textContent = def.title + " diagram";
    buildInputs(def);
    buildActions(def);
    recompute(0);
    renderCode();
    store.set("dsa-viz", id);
    if (focusStage) setTab("visual");
  }

  function recompute(startIdx, keep) {
    try {
      var fr = cur.frames(P, S);
      if (!fr || !fr.length) throw new Error("Nothing to show for this input.");
      frames = fr;
      $("viz-error").textContent = "";
    } catch (err) {
      $("viz-error").textContent = err.message;
      if (!frames.length || frames.owner !== cur) { frames = []; clearStage(); }
      return false;
    }
    frames.owner = cur;
    $("viz-extra").innerHTML = cur.extra ? cur.extra(P, S) : "";
    if (!keep) clearStage();
    show(Math.min(startIdx || 0, frames.length - 1));
    return true;
  }

  function clearStage() { layerBack.innerHTML = ""; layerItems.innerHTML = ""; layerFront.innerHTML = ""; }

  var NS = "http://www.w3.org/2000/svg";
  function renderFrame(f) {
    if (f.html != null) {
      svg.setAttribute("hidden", ""); htmlBox.hidden = false; htmlBox.innerHTML = f.html;
    } else {
      htmlBox.hidden = true; svg.removeAttribute("hidden");
      var view = f.view || cur.view || [760, 300];
      svg.setAttribute("viewBox", "0 0 " + view[0] + " " + view[1]);
      layerBack.innerHTML = f.back || "";
      layerFront.innerHTML = f.front || "";
      var existing = {};
      Array.prototype.forEach.call(layerItems.children, function (g) { existing[g.getAttribute("data-key")] = g; });
      var keep = {};
      (f.items || []).forEach(function (it) {
        var g = existing[it.key];
        var tf = "translate(" + it.x + "px," + it.y + "px)";
        if (!g) {
          g = document.createElementNS(NS, "g");
          g.setAttribute("class", "item");
          g.setAttribute("data-key", it.key);
          g.innerHTML = it.svg;
          if (it.enter && !reduceMotion) {
            g.style.transition = "none";
            g.style.transform = "translate(" + (it.x + it.enter[0]) + "px," + (it.y + it.enter[1]) + "px)";
            g.style.opacity = "0";
            layerItems.appendChild(g);
            void g.getBoundingClientRect();
            g.style.transition = "";
            g.style.opacity = "1";
          } else layerItems.appendChild(g);
          g.style.transform = tf;
        } else {
          if (g._svg !== it.svg) g.innerHTML = it.svg;
          g.style.transform = tf;
          layerItems.appendChild(g); // keep paint order as listed
        }
        g._svg = it.svg;
        keep[it.key] = true;
      });
      Object.keys(existing).forEach(function (k) { if (!keep[k]) existing[k].remove(); });
    }
    $("step-text").innerHTML = f.caption || "";
    $("step-vars").innerHTML = (f.vars || []).map(function (v) { return "<div><dt>" + esc(v[0]) + "</dt><dd>" + esc(v[1]) + "</dd></div>"; }).join("");
  }

  function show(i) {
    idx = Math.max(0, Math.min(i, frames.length - 1));
    transient = false;
    if (!frames.length) return;
    renderFrame(frames[idx]);
    $("step-count").textContent = "Step " + (idx + 1) + " of " + frames.length;
    $("btn-prev").disabled = idx === 0;
    $("btn-next").disabled = idx === frames.length - 1;
    $("btn-play").disabled = frames.length < 2;
    if (idx === frames.length - 1) stop();
  }

  function play() {
    if (frames.length < 2) return;
    if (idx >= frames.length - 1) show(0);
    $("btn-play").textContent = "Pause";
    $("btn-play").setAttribute("aria-pressed", "true");
    var ms = +$("speed").value * (reduceMotion ? 1.3 : 1);
    timer = setInterval(function () {
      if (idx >= frames.length - 1) { stop(); return; }
      show(idx + 1);
    }, ms);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    $("btn-play").textContent = "Play";
    $("btn-play").setAttribute("aria-pressed", "false");
  }
  $("btn-play").addEventListener("click", function () { if (timer) stop(); else play(); });
  $("btn-next").addEventListener("click", function () { stop(); show(transient ? idx : idx + 1); });
  $("btn-prev").addEventListener("click", function () { stop(); show(transient ? idx : idx - 1); });
  $("btn-reset").addEventListener("click", function () {
    stop();
    P = defaults(cur); S = cur.init ? cur.init() : null;
    syncForm();
    if ($("act-value")) $("act-value").value = cur.actionValue;
    recompute(0);
  });
  $("speed").addEventListener("change", function () { if (timer) { stop(); play(); } });

  // clickable nodes (trees)
  svg.addEventListener("click", function (e) {
    var t = e.target.closest("[data-click]");
    if (!t || !cur.click) return;
    stop();
    var f = cur.click(P, S, t.getAttribute("data-click"));
    if (!f) return;
    renderFrame(f);
    transient = true;
    $("step-count").textContent = "Inspecting";
    $("btn-prev").disabled = false; $("btn-next").disabled = false;
  });

  // keyboard: arrows and space when focus is inside the stage but not in a field
  $("lab-stage").addEventListener("keydown", function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if ($("panel-visual").hidden) return;
    if (e.key === "ArrowRight") { e.preventDefault(); $("btn-next").click(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); $("btn-prev").click(); }
    else if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); $("btn-play").click(); }
  });

  /* tabs */
  function setTab(which) {
    var vis = which === "visual";
    $("tab-visual").setAttribute("aria-selected", vis); $("tab-code").setAttribute("aria-selected", !vis);
    $("tab-visual").tabIndex = vis ? 0 : -1; $("tab-code").tabIndex = vis ? -1 : 0;
    $("panel-visual").hidden = !vis; $("panel-code").hidden = vis;
    if (!vis) stop();
  }
  $("tab-visual").addEventListener("click", function () { setTab("visual"); });
  $("tab-code").addEventListener("click", function () { setTab("code"); });
  document.querySelector(".tabs").addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      var toCode = $("tab-visual").getAttribute("aria-selected") === "true";
      setTab(toCode ? "code" : "visual");
      (toCode ? $("tab-code") : $("tab-visual")).focus();
    }
  });

  /* ======================================================== code explorer */
  var lang = store.get("dsa-lang") || "python", codeTopic = null;
  var LANG_LABEL = { c: "C", cpp: "C++", python: "Python" };
  var KW = {
    c: "if else for while do return break continue struct sizeof void const static switch case default typedef",
    cpp: "if else for while do return break continue struct class sizeof void const static switch case default using namespace new delete nullptr true false auto public private template",
    python: "if elif else for while return break continue def class in not and or is None True False import from as pass lambda global"
  };
  var TYPES = { c: "int char long float double unsigned bool", cpp: "int char long float double unsigned bool string vector unordered_map unordered_set stack queue map set", python: "" };
  function highlight(src, lg) {
    var kws = KW[lg].split(" "), types = TYPES[lg].split(" ").filter(Boolean);
    var re = lg === "python"
      ? /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|f"(?:[^"\\]|\\.)*")|(\b\d+\b)|([A-Za-z_]\w*)/gm
      : /(\/\/.*$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\b)|(#\s*\w+|[A-Za-z_]\w*)/gm;
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var t = m[0];
      if (m[1]) out += '<span class="tk-c">' + esc(t) + "</span>";
      else if (m[2]) out += '<span class="tk-s">' + esc(t) + "</span>";
      else if (m[3]) out += '<span class="tk-n">' + esc(t) + "</span>";
      else if (t[0] === "#") out += '<span class="tk-p">' + esc(t) + "</span>";
      else if (kws.indexOf(t) >= 0) out += '<span class="tk-k">' + esc(t) + "</span>";
      else if (types.indexOf(t) >= 0) out += '<span class="tk-t">' + esc(t) + "</span>";
      else out += esc(t);
      last = m.index + t.length;
    }
    out += esc(src.slice(last));
    // wrap lines (spans never cross lines except block comments: split them safely)
    return out.split("\n").map(function (lnTxt) { return '<span class="ln">' + (lnTxt || " ") + "</span>"; }).join("");
  }
  function fixMultiline(html) {
    // re-open spans broken by the line split
    var lines = html.split('<span class="ln">').slice(1), openCls = null, res = "";
    lines.forEach(function (l) {
      var body = l.replace(/<\/span>$/, "");
      if (openCls) body = '<span class="' + openCls + '">' + body;
      var opens = (body.match(/<span class="[^"]+">/g) || []).length, closes = (body.match(/<\/span>/g) || []).length;
      if (opens > closes) { var mm = body.match(/<span class="([^"]+)">(?!.*<span)/); openCls = mm ? mm[1] : null; body += "</span>"; } else openCls = null;
      res += '<span class="ln">' + body + "</span>";
    });
    return res;
  }

  function renderCode() {
    var topics = cur.code || [];
    if (codeTopic == null || topics.indexOf(codeTopic) < 0) codeTopic = topics[0];
    $("code-topics").innerHTML = topics.length > 1 ? topics.map(function (t) { return '<button type="button" class="chip" data-topic="' + t + '" aria-pressed="' + (t === codeTopic) + '">' + esc(CODE[t] ? CODE[t].title : t) + "</button>"; }).join("") : "";
    var d = CODE[codeTopic];
    if (!d) { $("code-body").innerHTML = "<p>Code reference not found. Run <code>python3 tools/build_code.py</code>.</p>"; return; }
    var lb = ["c", "cpp", "python"].map(function (l) { return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '">' + LANG_LABEL[l] + "</button>"; }).join("");
    var output = d.outputNote && lang === "c" ? "<p class='out-note'>" + esc(d.outputNote) + "</p>" : "";
    var out = d.output[lang] || "";
    $("code-body").innerHTML =
      "<h4>" + esc(d.title) + "</h4><p class='code-summary'>" + esc(d.summary) + "</p>" +
      "<h4 class='code-h'>Pseudocode (language independent)</h4><pre class='block pseudo'>" + esc(d.pseudocode) + "</pre>" +
      "<h4 class='code-h'>Implementation</h4><div class='langbar' role='group' aria-label='Language'>" + lb + "</div>" +
      "<p class='lang-note'>" + d.langNotes[lang] + "</p>" +
      "<div class='code-actions'><button type='button' class='copy' id='copy-code'>Copy code</button></div>" +
      "<pre class='block code' aria-label='" + LANG_LABEL[lang] + " code'><code>" + fixMultiline(highlight(d.code[lang].replace(/\n$/, ""), lang)) + "</code></pre>" +
      "<h4 class='code-h'>Important points</h4><ul class='keypoints'>" + d.keyPoints.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul>" +
      "<h4 class='code-h'>Output when run</h4>" + output + "<pre class='block'>" + esc(out) + "</pre>" +
      "<p class='out-note'>File: <code>code/" + lang + "/" + codeTopic + "." + (lang === "python" ? "py" : lang) + "</code>. The C and C++ programs were compiled and every program was run to produce this output.</p>";
  }
  $("panel-code").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set("dsa-lang", lang); renderCode(); var nb = document.querySelector('.langbar button[data-lang="' + lang + '"]'); if (nb) nb.focus(); }
    else if (b.dataset.topic) { codeTopic = b.dataset.topic; renderCode(); }
    else if (b.id === "copy-code") {
      var txt = CODE[codeTopic].code[lang];
      var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy code"; }, 1500); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, function () { b.textContent = "Select the code to copy"; });
      else {
        var ta = el("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { b.textContent = "Select the code to copy"; }
        ta.remove();
      }
    }
  });

  // start
  var startId = (location.hash.match(/^#viz-([\w-]+)$/) || [])[1] || store.get("dsa-viz") || "complexity";
  select(V.byId[startId] ? startId : "complexity");
  if (location.hash.indexOf("#viz-") === 0) { setTimeout(function () { $("lab").scrollIntoView(); }, 0); }
  window.DSALab = { select: select, show: show, frames: function () { return frames; }, current: function () { return cur; }, setTab: setTab };
})();
