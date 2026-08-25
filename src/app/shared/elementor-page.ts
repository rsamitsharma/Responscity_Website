import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';
import { initThemeShim } from './theme-shim';

/**
 * Base for pages that render the site's own Elementor markup verbatim.
 *
 * Two things every such page needs:
 *  - the WordPress `<body>` class list for that page, because the theme
 *    stylesheet keys off `page-id-*`, `elementor-page-*`, `elementor-kit-5`
 *    and the `vamtam-*` layout flags;
 *  - the behaviour shim, which stands in for the Elementor JS bundle.
 *
 * Body classes are applied in the constructor so they land before first paint;
 * the shim runs once the markup is in the DOM.
 */
@Directive()
export abstract class ElementorPage implements AfterViewInit, OnDestroy {
  /** The exact `<body class="…">` value the live page serves. */
  protected abstract readonly bodyClasses: string;

  /** Matches `data-page-theme` on this page's stylesheet link in index.html. */
  protected abstract readonly themeId: string;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private teardown?: () => void;
  private destroyed = false;

  constructor() {
    // Deferred to a microtask: both fields are subclass properties, so they are
    // not assigned until after this base constructor returns.
    queueMicrotask(() => this.applyPageChrome());
  }

  ngAfterViewInit(): void {
    this.applyPageChrome();
    // The shim measures the page, so it must not run before the page is styled.
    void this.themeApplied().then(() => {
      if (!this.destroyed) this.teardown = initThemeShim(this.host.nativeElement);
    });
  }

  /**
   * Each page's stylesheet bundle contains only the templates that page uses,
   * so exactly one may be enabled at a time.
   */
  private applyPageChrome(): void {
    document.body.className = this.bodyClasses;
    document
      .querySelectorAll<HTMLLinkElement>('link[data-page-theme]')
      .forEach((link) => {
        link.disabled = link.dataset['pageTheme'] !== this.themeId;
      });
  }

  /**
   * Resolves once this page's stylesheet is in force.
   *
   * A `disabled` stylesheet is never fetched, so switching pages does not swap
   * one parsed sheet for another — it starts a download. Until that lands the
   * document is still wearing the *previous* page's styles, and anything that
   * reads computed values (the shim) would measure the wrong page.
   */
  private themeApplied(): Promise<void> {
    const link = document.querySelector<HTMLLinkElement>(
      `link[data-page-theme="${this.themeId}"]`,
    );
    if (!link || link.sheet) return Promise.resolve();

    return new Promise((resolve) => {
      const done = () => resolve();
      link.addEventListener('load', done, { once: true });
      // A failed bundle must not strand the page without its behaviours.
      link.addEventListener('error', done, { once: true });
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.teardown?.();
  }
}
