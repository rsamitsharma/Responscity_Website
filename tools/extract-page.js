/**
 * Turn a live responscity.co.in page into an Angular template.
 *
 *   node tools/extract-page.js <fetched.html> <out.html>
 *
 * Fetch with `curl` (NOT a browser "save as"): the served HTML is the
 * pre-JavaScript document, whereas a saved DOM capture already contains
 * Elementor's runtime additions — sticky header clones, smartmenus ids,
 * lazyload state — which must not be baked into the template.
 *
 * What it does:
 *  - drops <script>, <noscript> and <link rel=stylesheet> (styles come from the
 *    page's own LiteSpeed bundle in public/vendor/)
 *  - promotes LiteSpeed's data-src / data-srcset / data-sizes back onto the img
 *  - rewrites absolute responscity.co.in URLs to root-relative, leaving external
 *    links, tel:/mailto: and the w3.org SVG namespaces alone
 *  - strips lazyload bookkeeping classes and attributes
 *  - empties the shared header (doc 171) and footer (doc 1273) hosts, which the
 *    PageHeader / PageFooter components fill in
 *
 * IMPORTANT: this keeps only <body>, and Elementor puts a page's background
 * images in a <style id="elementor-frontend-inline-css"> block in the HEAD.
 * Always follow up with:
 *
 *   node tools/append-inline-css.js <fetched.html> public/vendor/theme-<page>.css
 *
 * Skipping it leaves those sections rendering `background-size: cover` with no
 * image — a blank band, not a broken-image icon, so it is easy to miss.
 */
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const prettier = require('prettier');

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node tools/extract-page.js <fetched.html> <out.html>');
  process.exit(1);
}

const dom = new JSDOM(fs.readFileSync(input, 'utf8'));
const { document } = dom.window;
const body = document.body;

for (const el of body.querySelectorAll('script, noscript, link[rel="stylesheet"]')) {
  el.remove();
}

for (const img of body.querySelectorAll('img[data-src], img[data-srcset]')) {
  for (const [from, to] of [['data-src', 'src'], ['data-srcset', 'srcset'], ['data-sizes', 'sizes']]) {
    const v = img.getAttribute(from);
    if (v) img.setAttribute(to, v);
    img.removeAttribute(from);
  }
}

for (const el of body.querySelectorAll('[data-lazyloaded], [data-ll-status]')) {
  el.removeAttribute('data-lazyloaded');
  el.removeAttribute('data-ll-status');
  el.classList.remove('entered', 'litespeed-loaded', 'litespeed-loading');
  if (!el.getAttribute('class')) el.removeAttribute('class');
}

const SITE = /^https?:\/\/responscity\.co\.in/;
for (const el of body.querySelectorAll('[href], [src], [srcset]')) {
  for (const attr of ['href', 'src', 'srcset']) {
    const v = el.getAttribute(attr);
    if (v && SITE.test(v)) el.setAttribute(attr, v.replace(SITE, '') || '/');
  }
}

// The header and footer are shared components; keep the host, drop its content.
for (const id of ['171', '1273']) {
  const host = body.querySelector(`div[data-elementor-id="${id}"]`);
  if (host) host.innerHTML = '';
  else console.warn(`  note: no shared host for Elementor doc ${id}`);
}

const html = body.innerHTML.trim();
prettier
  // 'css' (prettier's default), never 'ignore': the components set
  // preserveWhitespaces, so reflowing text inside inline elements would change
  // how lines wrap on screen.
  .format(html, { parser: 'html', printWidth: 120, htmlWhitespaceSensitivity: 'css' })
  .then((formatted) => {
    fs.writeFileSync(output, formatted);
    console.log(`wrote ${output} (${formatted.length} bytes)`);
  });
