/**
 * WordPress renders each page with the current nav link already marked. The
 * header and footer are now one shared copy across pages, so that mark is
 * applied per route instead.
 *
 * Only `elementor-item-active` is reproduced: it is the sole current-page class
 * the theme bundles actually style (365 rules). The rest of WordPress's set —
 * `current-menu-item`, `current_page_parent`, `page-item-<id>` and friends —
 * has zero CSS references, so it is dead markup and is not re-added.
 */
export function markActiveMenuItem(root: HTMLElement, url: string): void {
  const normalize = (u: string) =>
    '/' + u.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
  const current = normalize(url);

  for (const link of root.querySelectorAll<HTMLAnchorElement>('a.elementor-item')) {
    const href = link.getAttribute('href') ?? '';
    const active = href.startsWith('/') && normalize(href) === current;

    link.classList.toggle('elementor-item-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
