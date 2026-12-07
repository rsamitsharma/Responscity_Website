/**
 * Compare a local page against the live responscity.co.in page, section by
 * section, in headless Chrome.
 *
 *   npx ng serve --port 4321
 *   MSYS_NO_PATHCONV=1 node tools/diffpage.js /faq/ 1440 [port]
 *
 * (The MSYS_NO_PATHCONV prefix matters in Git Bash, which otherwise rewrites a
 * leading-slash argument into a Windows path.)
 *
 * Reports the top and height of every Elementor section/container that carries a
 * `data-id`, matched by the *k-th occurrence of each id* — not by index: the
 * live site's sticky header injects a spacer clone, so the two lists drift apart
 * and every later section would read as a mismatch.
 *
 * Two things to expect, neither a real difference:
 *  - the live site delays its JS until user input (LiteSpeed), so this dispatches
 *    mouse moves and waits for `window.elementorFrontend` before measuring;
 *  - the mega-menu popup sections are in the served HTML but removed from the DOM
 *    once Elementor boots, so they report as missing on live.
 */
const { spawn } = require('node:child_process');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const [pathArg, widthArg, portArg] = process.argv.slice(2);
if (!pathArg) {
  console.error('usage: node tools/diffpage.js <path> [width] [port]');
  process.exit(1);
}
const PATHNAME = '/' + pathArg.replace(/^\/+|\/+$/g, '') + '/';
const WIDTH = Number(widthArg) || 1440;
const PORT = portArg || '4321';

const PROBE = `(() => {
  const out = [];
  document.querySelectorAll('section[data-id], .e-con[data-id]').forEach((el) => {
    const r = el.getBoundingClientRect();
    out.push([el.dataset.id, Math.round(r.top + scrollY), Math.round(r.height)]);
  });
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

async function measure(url, { bootJs }) {
  const t = await (
    await fetch(`http://127.0.0.1:9333/json/new?${url}`, { method: 'PUT' })
  ).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  await cdp(ws, 'Emulation.setDeviceMetricsOverride', {
    width: WIDTH,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await sleep(3500);
  if (bootJs) {
    // LiteSpeed's "delay JS" holds every script until the first interaction.
    for (let i = 0; i < 40; i++) {
      await cdp(ws, 'Input.dispatchMouseEvent', { type: 'mouseMoved', x: 10 + i, y: 10 + i });
      const { result } = await cdp(ws, 'Runtime.evaluate', {
        expression: 'typeof window.elementorFrontend',
        returnByValue: true,
      });
      if (result.value === 'object') break;
      await sleep(500);
    }
    await sleep(2500);
  }
  const { result } = await cdp(ws, 'Runtime.evaluate', { expression: PROBE, returnByValue: true });
  ws.close();
  await fetch(`http://127.0.0.1:9333/json/close/${t.id}`);
  return JSON.parse(result.value);
}

/** Key each row by "id#k" so repeated ids (sticky clones) line up positionally. */
function keyed(rows) {
  const seen = new Map();
  const map = new Map();
  for (const [id, top, height] of rows) {
    const k = (seen.get(id) || 0) + 1;
    seen.set(id, k);
    map.set(`${id}#${k}`, [top, height]);
  }
  return map;
}

(async () => {
  const chrome = spawn(
    CHROME,
    ['--headless=new', '--remote-debugging-port=9333', '--no-first-run', '--disable-gpu',
      '--hide-scrollbars', 'about:blank'],
    { stdio: 'ignore' },
  );
  try {
    for (let i = 0; i < 60; i++) {
      try {
        await (await fetch('http://127.0.0.1:9333/json/list')).json();
        break;
      } catch {
        await sleep(500);
      }
    }
    const live = keyed(await measure('https://responscity.co.in' + PATHNAME, { bootJs: true }));
    const local = keyed(await measure(`http://localhost:${PORT}${PATHNAME}`, { bootJs: false }));

    let same = 0;
    const diffs = [];
    for (const [k, [top, height]] of live) {
      const mine = local.get(k);
      if (!mine) {
        diffs.push(`${k}: MISSING locally (live top ${top}, height ${height})`);
        continue;
      }
      if (mine[0] === top && mine[1] === height) {
        same++;
        continue;
      }
      diffs.push(`${k}: top ${top} → ${mine[0]} (${mine[0] - top}), height ${height} → ${mine[1]} (${mine[1] - height})`);
    }
    for (const k of local.keys()) {
      if (!live.has(k)) diffs.push(`${k}: present locally, absent on live`);
    }
    console.log(`${PATHNAME} @ ${WIDTH}px — ${same} identical, ${diffs.length} differing`);
    for (const d of diffs) console.log('  ' + d);
  } finally {
    chrome.kill();
  }
})();
