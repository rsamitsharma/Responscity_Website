/** True when a site-relative `href` points at the page `url` (slashes, query and hash ignored). */
export function isCurrentPage(href: string, url: string): boolean {
  const normalize = (u: string) =>
    '/' + u.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
  return href.startsWith('/') && normalize(href) === normalize(url);
}
