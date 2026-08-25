/**
 * Rendering fingerprint for regression-checking refactors.
 *
 * The page templates are the live site's markup kept verbatim, so the only
 * meaningful test of a refactor is "does every element still land in the same
 * place". This drives headless Chrome over each route at several widths and
 * records each element's box and key computed styles.
 *
 *   npx ng serve --port 4321
 *   node tools/measure-render.js before.json 4321   # capture
 *   ...make the change...
 *   node tools/measure-render.js after.json 4321
 *   node tools/measure-render.js --diff before.json after.json
 *
 * Note: the home page's logo carousel autoplays, so its `.swiper-slide` left
 * offsets differ between any two runs. Diff two captures of *unchanged* code
 * first to see that noise floor before believing a difference is real.
 */
const fs = require('node:fs');
const { spawn } = require('node:child_process');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PAGES = ['home', 'solutions', 'about', 'blog', 'case-studies', 'faq', 'why-us', 'team', 'careers', 'reviews-awards', 'partnerships', 'how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers', 'industries__trashed/disaster_management', 'citizen_connect', 'solutions/disaster_management', 'solutions/e_governance',
  'industries__trashed/citizen_connect_portal', 'industries__trashed/citizen_connect_mobile',
  'disaster_management', 'dhi',
  'how-chat-gpt-is-revolutionizing-the-way-we-find-information'];
const WIDTHS = [1440, 1024, 768];
const FIELDS = ['top', 'left', 'width', 'height', 'display', 'fontSize', 'color', 'background'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (process.argv[2] === '--diff') {
  const a = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  const b = JSON.parse(fs.readFileSync(process.argv[4], 'utf8'));
  let n = 0, checked = 0;
  const byField = {};
  for (const page of Object.keys(a)) {
    for (const k of new Set([...Object.keys(a[page]), ...Object.keys(b[page] || {})])) {
      checked++;
      const x = a[page][k], y = (b[page] || {})[k];
      if (x === y) continue;
      n++;
      const d = FIELDS.filter((_, i) => String(x).split(',')[i] !== String(y).split(',')[i]).join('+');
      byField[d] = (byField[d] || 0) + 1;
      if (n <= 10) console.log(`${page} ${k}\n   before ${x}\n   after  ${y}`);
    }
  }
  console.log(`\ncompared ${checked} measurements`);
  console.log(n === 0 ? 'IDENTICAL' : `${n} difference(s) by field: ${JSON.stringify(byField)}`);
  process.exit(0);
}

const OUT = process.argv[2] || 'render.json';
const PORT = process.argv[3] || '4321';

const PROBE = `(() => {
  const out = {};
  document.querySelectorAll('[class*="elementor-element-"], .footer-wrapper, .elementor-nav-menu, .elementor-item, .swiper-slide')
    .forEach((el, i) => {
      const r = el.getBoundingClientRect(), c = getComputedStyle(el);
      const id = (el.className.match(/elementor-element-([0-9a-zA-Z]+)/) || [])[1] || el.tagName;
      out[id + '#' + i] = [
        Math.round(r.top + scrollY), Math.round(r.left), Math.round(r.width), Math.round(r.height),
        c.display, c.fontSize, c.color, c.backgroundColor,
      ].join(',');
    });
  out.__elementCount = String(document.querySelectorAll('*').length);
  out.__bodyHeight = String(Math.round(document.body.getBoundingClientRect().height));
  out.__activeItems = [...document.querySelectorAll('.elementor-item-active')]
    .map((a) => a.getAttribute('href')).sort().join(' ');
  return JSON.stringify(out);
})()`;

async function cdp(ws, method, params) {
  const id = (cdp.n = (cdp.n || 0) + 1);
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    const to = setTimeout(() => reject(new Error('timeout ' + method)), 60000);
    const on = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id !== id) return;
      clearTimeout(to);
      ws.removeEventListener('message', on);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    };
    ws.addEventListener('message', on);
  });
}

(async () => {
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333',
    '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  const result = {};
  try {
    for (let i = 0; i < 60; i++) {
      try { await (await fetch('http://127.0.0.1:9333/json/list')).json(); break; }
      catch { await sleep(500); }
    }
    for (const page of PAGES) {
      for (const width of WIDTHS) {
        const t = await (await fetch(
          `http://127.0.0.1:9333/json/new?http://localhost:${PORT}/${page}`, { method: 'PUT' })).json();
        const ws = new WebSocket(t.webSocketDebuggerUrl);
        await new Promise((r) => ws.addEventListener('open', r));
        await cdp(ws, 'Emulation.setDeviceMetricsOverride',
          { width, height: 900, deviceScaleFactor: 1, mobile: false });
        await cdp(ws, 'Page.enable');
        await sleep(3500); // fonts + per-page stylesheet swap + theme shim
        const { result: r } = await cdp(ws, 'Runtime.evaluate', { expression: PROBE, returnByValue: true });
        result[`${page}@${width}`] = JSON.parse(r.value);
        ws.close();
        await fetch(`http://127.0.0.1:9333/json/close/${t.id}`);
        process.stdout.write(`  ${page}@${width}\n`);
      }
    }
  } finally { chrome.kill(); }
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  console.log('wrote ' + OUT);
})();
