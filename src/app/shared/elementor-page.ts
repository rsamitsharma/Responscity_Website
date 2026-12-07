import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';
import { initThemeShim } from './theme-shim';

/**
 * Base for pages that render the site's own Elementor markup verbatim.
 *
 * Every such page needs its own theme stylesheet enabled, and the behaviour
 * shim, which stands in for the Elementor JS bundle. The theme's `<body>`
 * classes are the same on every page, so they live in index.html.
 *
 * The stylesheet is switched in the constructor so it lands before first
 * paint; the shim runs once the markup is in the DOM.
 */
@Directive()
export abstract class ElementorPage implements AfterViewInit, OnDestroy {
  /** Matches `data-page-theme` on this page's stylesheet link in index.html. */
  protected abstract readonly themeId: string;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private teardown?: () => void;
  private destroyed = false;

  constructor() {
    this.host.nativeElement.style.opacity = '0';
    this.host.nativeElement.style.transition = 'opacity 0.3s ease-in-out';
    
    // Deferred to a microtask: `themeId` is a subclass property, so it is not
    // assigned until after this base constructor returns.
    queueMicrotask(() => this.applyPageChrome());
  }

  ngAfterViewInit(): void {
    this.applyPageChrome();
    // The shim measures the page, so it must not run before the page is styled.
    void this.themeApplied().then(() => {
      if (!this.destroyed) {
        this.host.nativeElement.style.opacity = '1';
        this.teardown = initThemeShim(this.host.nativeElement);
      }
    });
  }

  /**
   * Each page's stylesheet bundle contains only the templates that page uses,
   * so exactly one may be enabled at a time.
   */
  private applyPageChrome(): void {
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
