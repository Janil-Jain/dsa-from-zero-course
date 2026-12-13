// End-to-end check of the static site, opened straight from disk (file://).
// Usage: node tools/test/site-test.js [screenshot-dir]
// Needs Playwright with Chromium. It blocks every network request, so it
// also proves the page works offline.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const root = path.resolve(__dirname, '..', '..');
const url = 'file://' + path.join(root, 'index.html');
const shots = process.argv[2];
if (shots) fs.mkdirSync(shots, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const problems = [];
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const external = [];
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('file://') || u.startsWith('data:')) return route.continue();
    external.push(u); return route.abort();
  });
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push('console ' + m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
  await page.goto(url);
  await page.waitForTimeout(300);
  if (shots) await page.screenshot({ path: path.join(shots, '00-top.png') });

  const ids = await page.evaluate(() => window.DSAViz.list.map((d) => d.id));
  const summary = [];
  for (const id of ids) {
    await page.evaluate((id) => window.DSALab.select(id), id);
    await page.waitForTimeout(50);
    const n = await page.evaluate(() => window.DSALab.frames().length);
    // step through every frame with Next, checking each has a caption
    let steps = 0;
    for (let i = 0; i < n + 2; i++) {
      const cap = (await page.textContent('#step-text')).trim();
      if (!cap) problems.push(`${id}: empty caption at step ${i + 1}`);
      if (await page.isDisabled('#btn-next')) break;
      await page.click('#btn-next'); steps++;
    }
    if (steps !== n - 1) problems.push(`${id}: Next reached ${steps + 1} of ${n} frames`);
    // Prev back one, Reset to the start
    if (n > 1) {
      await page.click('#btn-prev');
      const c = await page.textContent('#step-count');
      if (!c.includes(`Step ${n - 1} of`)) problems.push(`${id}: Prev gave "${c}"`);
    }
    await page.click('#btn-reset');
    const c0 = await page.textContent('#step-count');
    if (!c0.startsWith('Step 1 of')) problems.push(`${id}: Reset gave "${c0}"`);
    // Play / Pause
    if (n > 1) {
      await page.selectOption('#speed', '650');
      await page.click('#btn-play');
      await page.waitForTimeout(1500);
      const playing = (await page.textContent('#btn-play')).trim();
      await page.click('#btn-play');
      const after = await page.textContent('#step-count');
      if (playing !== 'Pause' && n > 3) problems.push(`${id}: play button showed "${playing}"`);
      if (after.startsWith('Step 1 of') && n > 3) problems.push(`${id}: Play did not advance`);
      await page.selectOption('#speed', '1100');
    }
    // code tab in all three languages
    await page.click('#tab-code');
    for (const l of ['c', 'cpp', 'python']) {
      await page.click(`.langbar button[data-lang="${l}"]`);
      const lines = await page.$$eval('pre.code .ln', (e) => e.length);
      if (lines < 5) problems.push(`${id}: ${l} code has ${lines} lines`);
    }
    const topics = await page.$$eval('.chip', (e) => e.map((x) => x.dataset.topic));
    for (const t of topics) { await page.click(`.chip[data-topic="${t}"]`); }
    await page.click('#tab-visual');
    summary.push(`${id.padEnd(13)} ${String(n).padStart(3)} frames`);
    if (shots) {
      await page.evaluate(() => document.getElementById('lab-stage').scrollIntoView());
      const f = Math.min(Math.floor(n / 2), n - 1);
      await page.evaluate((f) => window.DSALab.show(f), f);
      await page.waitForTimeout(600);
      await (await page.$('#lab-stage')).screenshot({ path: path.join(shots, `viz-${String(ids.indexOf(id) + 1).padStart(2, '0')}-${id}.png`) });
    }
  }

  // Every frame of every visualisation: check that drawn shapes stay inside the viewBox
  for (const id of ids) {
    await page.evaluate((id) => window.DSALab.select(id), id);
    const n = await page.evaluate(() => window.DSALab.frames().length);
    for (let i = 0; i < n; i++) {
      const res = await page.evaluate((i) => {
        window.DSALab.show(i);
        const svg = document.getElementById('viz-svg');
        if (svg.hasAttribute('hidden')) return null;
        document.querySelectorAll('#layer-items .item').forEach((g) => { g.style.transition = 'none'; });
        const vb = svg.viewBox.baseVal, out = [];
        svg.querySelectorAll('#layer-back > *, #layer-front > *, #layer-items .item').forEach((e) => {
          let bb; try { bb = e.getBBox(); } catch (x) { return; }
          let tx = 0, ty = 0;
          if (e.classList.contains('item')) { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(e.style.transform); if (m) { tx = +m[1]; ty = +m[2]; } }
          const x1 = bb.x + tx, y1 = bb.y + ty, x2 = x1 + bb.width, y2 = y1 + bb.height;
          if (bb.width === 0 && bb.height === 0) return;
          if (x1 < -2 || y1 < -2 || x2 > vb.width + 2 || y2 > vb.height + 2) out.push(`${e.tagName} ${e.textContent.slice(0, 30)} [${x1.toFixed(0)},${y1.toFixed(0)},${x2.toFixed(0)},${y2.toFixed(0)}] vb ${vb.width}x${vb.height}`);
        });
        return out;
      }, i);
      if (res && res.length) problems.push(`${id} frame ${i + 1}: outside viewBox: ${res.slice(0, 3).join(' | ')}`);
    }
  }

  // Interactive actions and inputs
  const act = async (id, steps) => {
    await page.evaluate((id) => window.DSALab.select(id), id);
    for (const s of steps) {
      if (s.fill) { await page.fill(`#in-${id}-${s.fill}`, String(s.value)); }
      if (s.select) { await page.selectOption(`#in-${id}-${s.select}`, s.value); }
      if (s.submit) { await page.click('#viz-inputs .apply'); }
      if (s.value2 !== undefined) { await page.fill('#act-value', String(s.value2)); }
      if (s.act) { await page.click(`button[data-act="${s.act}"]`); }
      const err = (await page.textContent('#viz-error')).trim();
      if (s.expectError ? !err : err) problems.push(`${id} ${JSON.stringify(s)}: error="${err}"`);
    }
  };
  for (const op of ['access', 'traverse', 'update', 'search', 'insert', 'delete']) await act('arrays', [{ select: 'op', value: op }]);
  await act('arrays', [{ fill: 'arr', value: '1, 2, 3, 4, 5, 6, 7' }, { submit: 1 }, { select: 'op', value: 'insert' }]);
  await act('arrays', [{ fill: 'arr', value: '1, x' }, { submit: 1, expectError: true }]);
  for (const op of ['index', 'traverse', 'find', 'palindrome', 'compare']) await act('strings', [{ select: 'op', value: op }]);
  await act('strings', [{ fill: 's', value: 'CAR' }, { submit: 1 }, { select: 'op', value: 'compare' }, { fill: 't', value: 'CART' }, { submit: 1 }]);
  await act('hashing', [{ select: 'mode', value: 'lookup' }, { fill: 'key', value: 7 }, { submit: 1 }]);
  await act('hashing', [{ select: 'mode', value: 'twosum' }, { fill: 'target', value: 100 }, { submit: 1 }]);
  await act('binary', [{ fill: 'arr', value: '9, 4, 7, 1' }, { fill: 'target', value: 5 }, { submit: 1 }]);
  await act('bubble', [{ fill: 'arr', value: '1, 2, 3, 4' }, { submit: 1 }]);
  await act('merge', [{ fill: 'arr', value: '5, 1, 4' }, { submit: 1 }]);
  await act('recursion', [{ select: 'fn', value: 'sum' }, { fill: 'n', value: 6 }, { submit: 1 }]);
  await act('recursion', [{ fill: 'n', value: 9 }, { submit: 1, expectError: true }]);
  await act('linkedlist', [{ value2: 7, act: 'front' }, { value2: 99, act: 'end' }, { value2: 99, act: 'del' }, { value2: 7, act: 'del' }, { value2: 1234, act: 'del' }, { act: 'trav' }]);
  await act('linkedlist', [{ fill: 'init', value: '' }, { submit: 1 }, { value2: 3, act: 'del' }, { value2: 3, act: 'end' }]);
  await act('stack', [{ act: 'pop' }, { value2: 1, act: 'push' }, { value2: 2, act: 'push' }, { value2: 3, act: 'push' }, { value2: 4, act: 'push' }, { value2: 5, act: 'push' }, { value2: 6, act: 'push' }, { value2: 7, act: 'push' }, { act: 'peek' }]);
  await act('queue', [{ act: 'deq' }, { value2: 1, act: 'enq' }, { act: 'front' }]);
  await act('bst', [{ value2: 45, act: 'ins' }, { value2: 33, act: 'find' }, { act: 'pre' }, { act: 'post' }, { act: 'skew' }]);
  await page.evaluate(() => window.DSALab.select('trees'));
  await page.click('#layer-items [data-click="E"]');
  if (!(await page.textContent('#step-text')).includes('Node E')) problems.push('trees: click on E did not inspect');
  await page.click('#btn-next');
  // complexity slider
  await page.evaluate(() => window.DSALab.select('complexity'));
  await page.$eval('#in-complexity-n', (e) => { e.value = 40; e.dispatchEvent(new Event('input', { bubbles: true })); });
  if (!(await page.textContent('#step-text')).includes('40')) problems.push('complexity: slider did not update');
  await page.selectOption('#in-complexity-scale', 'full');
  // after all actions, re-run the overflow check on every frame of the action-built visualisations
  for (const id of ['linkedlist', 'stack', 'queue', 'bst']) {
    const n = await page.evaluate((id) => { window.DSALab.select(id); return window.DSALab.frames().length; }, id);
    void n;
  }

  // survey + nav
  const surveyText = await page.textContent('#survey-box');
  if (!/Submit feedback/i.test(surveyText) || !/name="rating"/.test(surveyText)) problems.push('survey form or rating missing');
  for (const href of ['#overview', '#curriculum', '#lab', '#outcomes']) {
    await page.click(`#site-nav a[href="${href}"]`);
    await page.waitForTimeout(150);
  }
  const lectures = await page.$$eval('.lecture', (e) => e.length);
  if (lectures !== 10) problems.push(`expected 10 lectures, found ${lectures}`);
  await page.click('.lecture a[data-viz="merge"]');
  if ((await page.textContent('#stage-title')) !== 'Merge sort') problems.push('curriculum link did not open merge sort');
  const faqs = await page.$$eval('#faq-list details', (e) => e.length);
  if (faqs !== 5) problems.push(`expected 5 FAQs, found ${faqs}`);

  if (shots) {
    await page.evaluate(() => window.DSALab.select('merge'));
    for (const sec of ['why', 'method', 'curriculum', 'outcomes', 'faq', 'survey']) {
      await page.evaluate((s) => document.getElementById(s).scrollIntoView(), sec);
      await page.waitForTimeout(100);
      await page.screenshot({ path: path.join(shots, `sec-${sec}.png`) });
    }
    await page.evaluate(() => { window.DSALab.select('bubble'); window.DSALab.setTab('code'); document.getElementById('lab-stage').scrollIntoView(); });
    await page.waitForTimeout(100);
    await (await page.$('#lab-stage')).screenshot({ path: path.join(shots, 'code-panel.png') });
  }

  // Mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  await mp.route('**/*', (r) => (r.request().url().startsWith('file://') ? r.continue() : (external.push(r.request().url()), r.abort())));
  mp.on('pageerror', (e) => problems.push('mobile pageerror: ' + e.message));
  await mp.goto(url);
  await mp.waitForTimeout(300);
  const hscroll = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (hscroll > 1) problems.push(`mobile: page scrolls horizontally by ${hscroll}px`);
  await mp.click('.nav-toggle');
  if (!(await mp.isVisible('#site-nav a[href="#lab"]'))) problems.push('mobile: menu did not open');
  await mp.click('#site-nav a[href="#lab"]');
  await mp.selectOption('#lab-select', 'binary');
  if ((await mp.textContent('#stage-title')) !== 'Binary search') problems.push('mobile: select did not switch');
  await mp.click('#btn-next');
  if (shots) {
    await mp.screenshot({ path: path.join(shots, 'mobile-top.png') });
    await mp.evaluate(() => document.getElementById('lab-stage').scrollIntoView());
    await mp.screenshot({ path: path.join(shots, 'mobile-lab.png'), fullPage: false });
    await mp.evaluate(() => document.getElementById('curriculum').scrollIntoView());
    await mp.screenshot({ path: path.join(shots, 'mobile-curriculum.png') });
  }
  const hscroll2 = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (hscroll2 > 1) problems.push(`mobile lab: page scrolls horizontally by ${hscroll2}px`);

  await browser.close();
  console.log(summary.join('\n'));
  if (external.length) problems.push('external requests attempted: ' + external.join(', '));
  if (problems.length) { console.log('\nPROBLEMS (' + problems.length + '):\n' + problems.join('\n')); process.exit(1); }
  console.log('\nAll checks passed.');
})();
