import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

// Counts a figure such as "50+" or "99.6%" up from zero the first time it scrolls into view.
// The element's own text is the final value, so it reads correctly without JavaScript.
// A value with a second number in it, such as "24x7", is left as it is.
//   <span appCountUp="99.6%">99.6%</span>
@Directive({ selector: '[appCountUp]' })
export class CountUp implements OnDestroy {
  readonly appCountUp = input.required<string>();
  readonly countDuration = input(1600);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor() {
    afterNextRender(() => this.start());
  }

  private start(): void {
    const target = this.appCountUp();
    const match = /^(\D*)([\d.,]+)(\D*)$/.exec(target);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!match || reduced || typeof IntersectionObserver === 'undefined') {
      this.el.textContent = target;
      return;
    }

    const [, prefix, digits, suffix] = match;
    const end = parseFloat(digits.replace(/,/g, ''));
    const decimals = (digits.split('.')[1] ?? '').length;
    const number = new Intl.NumberFormat('en', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const show = (value: number) => (this.el.textContent = prefix + number.format(value) + suffix);

    show(0);
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.observer?.disconnect();
        const began = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - began) / this.countDuration(), 1);
          show(end * (1 - Math.pow(1 - t, 3)));
          if (t < 1) this.frame = requestAnimationFrame(tick);
          else this.el.textContent = target;
        };
        this.frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
