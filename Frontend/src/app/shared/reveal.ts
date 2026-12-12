import { AfterViewInit, Directive, ElementRef, OnDestroy, booleanAttribute, inject, input } from '@angular/core';

export type RevealAnimation =
  | 'fadeIn'
  | 'fadeInUp'
  | 'fadeInDown'
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'bounceIn'
  | 'zoomIn';

/** Entrance animations run on desktop (and on tablet or everywhere when asked). */
const DESKTOP = '(min-width: 1025px)';
const TABLET_UP = '(min-width: 768px)';

/**
 * Plays an entrance animation the first time the element scrolls into view.
 *
 *   <h1 appReveal="fadeInUp" [revealDelay]="100">…</h1>
 *
 * The keyframes and the hidden starting state live in styles.scss
 * (`.reveal` / `.reveal--in`), so this only decides *when* to play.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal implements AfterViewInit, OnDestroy {
  readonly appReveal = input.required<RevealAnimation>();
  /** Milliseconds to wait after the element becomes visible. */
  readonly revealDelay = input(0);
  /** Two seconds instead of the default 1.25s. */
  readonly revealSlow = input(false, { transform: booleanAttribute });
  /** Also animate on tablet widths (768–1024px), not just desktop. */
  readonly revealOnTablet = input(false, { transform: booleanAttribute });
  /** Animate at every width, phones included. */
  readonly revealEverywhere = input(false, { transform: booleanAttribute });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private timer = 0;

  ngAfterViewInit(): void {
    const query = this.revealEverywhere() ? null : this.revealOnTablet() ? TABLET_UP : DESKTOP;
    if ((query && !window.matchMedia(query).matches) || typeof IntersectionObserver === 'undefined') return;

    this.el.classList.add('reveal');
    this.el.style.setProperty('--reveal-name', `reveal-${this.appReveal()}`);
    if (this.revealSlow()) this.el.style.setProperty('--reveal-duration', '2s');

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.observer?.disconnect();
        this.timer = window.setTimeout(() => this.el.classList.add('reveal--in'), this.revealDelay());
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    window.clearTimeout(this.timer);
  }
}
