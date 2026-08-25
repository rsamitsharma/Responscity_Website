/**
 * Elementor emits a page's background images (and a few other per-page rules)
 * in a `<style id="elementor-frontend-inline-css">` block in the document HEAD,
 * NOT in the LiteSpeed bundle that the page links. Because the extractor keeps
 * only `<body>`, that CSS was being dropped and those sections rendered blank —
 * `background-size: cover` with no `background-image`.
 *
 * This appends that block to the page's bundle, rewriting URLs to the local
 * root-relative convention. Guarded by a marker so re-running is idempotent.
 *
 *   node tools/append-inline-css.js <fetched.html> <bundle.css>
 *
 * Deliberately NOT copied over: the unlabelled head <style> holding Elementor's
 * lazyload guard (`.e-con.e-parent:nth-of-type(n+4) … background-image:none`).
 * It blanks backgrounds unless LiteSpeed's IntersectionObserver is running, and
 * we don't ship that observer.
 */
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const MARKER = '/* --- elementor-frontend-inline-css (lifted from the page head) --- */';
const [input, bundle] = process.argv.slice(2);

if (!input || !bundle) {
  console.error('usage: node tools/append-inline-css.js <fetched.html> <bundle.css>');
  process.exit(1);
}

const dom = new JSDOM(fs.readFileSync(input, 'utf8'));
const block = dom.window.document.querySelector('style#elementor-frontend-inline-css');

if (!block || !block.textContent.trim()) {
  console.log(`  ${path.basename(bundle)}: no per-page inline CSS on this page`);
  process.exit(0);
}

const css = block.textContent
  .replace(/https?:\/\/responscity\.co\.in(\/[^)'"]*)/g, '$1')
  .trim();

let out = fs.readFileSync(bundle, 'utf8');
if (out.includes(MARKER)) {
  out = out.slice(0, out.indexOf(MARKER));
}
fs.writeFileSync(bundle, `${out.trimEnd()}\n${MARKER}\n${css}\n`);

const images = [...css.matchAll(/url\((['"]?)(\/wp-content\/[^)'"]+)\1\)/g)].map((m) => m[2]);
console.log(
  `  ${path.basename(bundle)}: appended ${css.length} bytes` +
    (images.length ? `, referencing ${images.length} image(s)` : ''),
);
for (const img of images) console.log(`      ${img}`);
