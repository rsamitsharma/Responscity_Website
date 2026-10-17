import { AfterViewInit, Directive, ElementRef, OnDestroy, booleanAttribute, inject, input } from '@angular/core';

const DESKTOP = '(min-width: 1025px)';
const TABLET_UP = '(min-width: 768px)';

/**
 * Scroll-driven motion on the host's first child, the same curves the original
 * theme script used. Progress runs from 0 (host entering at the bottom of the
 * viewport) to 1 (host gone past the top).
 *
 *   <div appScrollMotion>…</div>                         moves down up to 100px
 *   <div [appScrollMotion]="0" [motionScale]="8"
 *        [motionScaleRange]="[15, 50]">…</div>           grows up to 1.8x
 */
@Directive({ selector: '[appScrollMotion]' })
export class ScrollMotion implements AfterViewInit, OnDestroy {
  /** Downward travel; 1 means 100px over the whole scroll-through. A bare attribute means 1. */
  readonly appScrollMotion = input(1, { transform: (value: number | '') => (value === '' ? 1 : value) });
  /** Growth; each unit adds 10% at full effect. 0 turns scaling off. */
  readonly motionScale = input(0);
  /** The part of the scroll-through (in %) over which the scaling happens. */
  readonly motionScaleRange = input<[number, number]>([0, 100]);
  /** Also run on tablet widths (768–1024px), not just desktop. */
  readonly motionOnTablet = input(false, { transform: booleanAttribute });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private media?: MediaQueryList;
  private frame = 0;

  private readonly schedule = () => {
    if (!this.frame) this.frame = requestAnimationFrame(this.update);
  };

  private readonly update = () => {
    this.frame = 0;
    const target = this.host.firstElementChild as HTMLElement | null;
    if (!target) return;

    if (!this.media?.matches) {
      target.style.transform = '';
      return;
    }

    const rect = this.host.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const parts: string[] = [];

    if (this.appScrollMotion()) {
      parts.push(`translateY(${(progress * this.appScrollMotion() * 100).toFixed(2)}px)`);
    }

    if (this.motionScale()) {
      const [start, end] = this.motionScaleRange();
      const local = Math.min(1, Math.max(0, (progress * 100 - start) / Math.max(1, end - start)));
      parts.push(`scale(${(1 + local * this.motionScale() * 0.1).toFixed(3)})`);
    }

    target.style.transform = parts.join(' ');
  };

  ngAfterViewInit(): void {
    this.media = window.matchMedia(this.motionOnTablet() ? TABLET_UP : DESKTOP);
    this.update();
    window.addEventListener('scroll', this.schedule, { passive: true });
    window.addEventListener('resize', this.schedule);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('scroll', this.schedule);
    window.removeEventListener('resize', this.schedule);
  }
}
