/**
 * True when a site-relative `href` points at the page `url` (slashes, query and hash ignored).
 * A link to a section of a page ("/#contact") is never the current page, so it is not marked
 * alongside the page's own link.
 */
export function isCurrentPage(href: string, url: string): boolean {
  const normalize = (u: string) =>
    '/' + u.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
  return href.startsWith('/') && !href.includes('#') && normalize(href) === normalize(url);
}
