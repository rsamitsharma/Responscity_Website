import { Component, HostListener, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { Router, RouterOutlet, Scroll } from '@angular/router';
import { MegaMenu } from './shared/mega-menu/mega-menu';
import { VisitorCount } from './shared/visitor-count';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MegaMenu],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  private readonly scroller = inject(ViewportScroller);

  constructor() {
    // Count this visit (once a day per browser) and load the footer's visitor total.
    inject(VisitorCount).start();

    // Anchor links such as "Contact us" (/#contact) jump across a whole page.
    // - The router ignores CSS scroll-margin, so give it the same 100px the
    //   .anchor elements use: the section stops clear of the fixed header.
    // - The theme CSS makes window scrolling smooth, and a long smooth scroll
    //   runs while the new page's fonts are still loading, so it misses its
    //   target. Jump instantly instead, and aim once more when the fonts are in.
    this.scroller.setOffset([0, 100]);
    this.router.events.subscribe((event) => {
      if (!(event instanceof Scroll) || !event.anchor || event.position) return;
      const anchor = event.anchor;
      const jump = () => this.scroller.scrollToAnchor(anchor, { behavior: 'instant' });
      jump();
      void document.fonts?.ready.then(() => requestAnimationFrame(jump));
    });
  }

  /**
   * The page markup is the site's own, so its links are plain `<a href>` rather
   * than routerLink. Catch same-origin clicks and hand them to the router so
   * navigation stays in-app; anything external, in-page, tel:/mailto: or a file
   * link is left to the browser.
   */
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const anchor = (event.target as Element | null)?.closest?.('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href) return;
    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;
    if (/^(#|tel:|mailto:|javascript:)/i.test(href)) return;

    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin) return;
    // Direct links to files (images, PDFs) are not routes.
    if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;

    // WordPress links carry a trailing slash ("/solutions/"), which the router
    // reads as an extra empty segment and fails to match.
    const path = url.pathname.replace(/(.)\/+$/, '$1');

    event.preventDefault();
    void this.router.navigateByUrl(path + url.search + url.hash);
  }
}
