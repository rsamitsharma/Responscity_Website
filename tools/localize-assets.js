/**
 * Make a newly-added page fully local. The site must issue zero requests to
 * responscity.co.in at runtime.
 *
 *   node tools/localize-assets.js <bundle.css> <template.html> [...more templates]
 *
 * Fonts: rewrites .eot/.woff2/.woff/.ttf urls in the bundle to `fonts/<file>`
 * (relative to /vendor/). The .svg fallback is deliberately left pointing at the
 * wp path, matching the other bundles — no browser in use needs it.
 *
 * Images: downloads every /wp-content/... reference into public/, mirroring the
 * WordPress path so the same root-relative string works from markup and from
 * the stylesheets in /vendor/. Font files are skipped — rewriting those would
 * repoint them at files that were never downloaded.
 */
const fs = require('node:fs');
const path = require('node:path');

const FONT_EXT = /\.(eot|woff2|woff|ttf)(\?[^)'"]*)?$/i;
const [bundle, ...templates] = process.argv.slice(2);

if (bundle) {
  const css = fs.readFileSync(bundle, 'utf8');
  let n = 0;
  let abs = 0;
  const next = css
    .replace(/url\(([^)]+)\)/g, (whole, raw) => {
      const url = raw.trim().replace(/^['"]|['"]$/g, '');
      if (!FONT_EXT.test(url) || url.startsWith('fonts/')) return whole;
      n++;
      return `url(fonts/${url.split('/').pop()})`;
    })
    // Everything else (background images) becomes root-relative, the convention
    // the other bundles already use, so one string works from markup and CSS.
    .replace(/url\((['"]?)https?:\/\/responscity\.co\.in(\/[^)'"]*)\1\)/g, (_w, q, p) => {
      abs++;
      return `url(${q}${p}${q})`;
    });
  fs.writeFileSync(bundle, next);
  console.log(`${path.basename(bundle)}: repointed ${n} font url(s), ${abs} absolute url(s)`);
}

(async () => {
  const wanted = new Set();

  // Background images live only in the stylesheet, never in the markup, so the
  // bundle has to be scanned too — missing one shows up as a blank section
  // rather than a broken image, which is easy to overlook.
  if (bundle) {
    const css = fs.readFileSync(bundle, 'utf8');
    for (const m of css.matchAll(/url\((['"]?)(\/wp-content\/[^)'"]+)\1\)/g)) {
      wanted.add(m[2].replace(/[?#].*$/, ''));
    }
  }

  for (const tpl of templates) {
    const html = fs.readFileSync(tpl, 'utf8');
    for (const m of html.matchAll(/(?:src|href)="(\/wp-content\/[^"]+)"/g)) wanted.add(m[1]);
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const part of m[1].split(',')) {
        const u = part.trim().split(/\s+/)[0];
        if (u.startsWith('/wp-content/')) wanted.add(u);
      }
    }
  }

  let got = 0, had = 0, failed = 0;
  for (const url of [...wanted].sort()) {
    if (FONT_EXT.test(url)) continue;
    const dest = path.join('public', url.replace(/^\//, ''));
    if (fs.existsSync(dest)) { had++; continue; }
    try {
      const res = await fetch('https://responscity.co.in' + url, {
        headers: { 'user-agent': 'Mozilla/5.0' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      console.log(`  downloaded ${url}`);
      got++;
    } catch (err) {
      console.log(`  FAILED     ${url} — ${err.message}`);
      failed++;
    }
  }
  console.log(`images: ${got} downloaded, ${had} already local, ${failed} failed`);
})();
