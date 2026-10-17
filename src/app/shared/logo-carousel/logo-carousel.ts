import { Component, DestroyRef, afterNextRender, computed, inject, input, signal } from '@angular/core';

export interface CarouselLogo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * A strip of logos that steps one slide to the left every `delay` ms and loops
 * forever, pausing while hovered. The set is rendered twice so the wrap-around
 * is seamless.
 *
 * The page sets how many slides show and the gap between them with CSS custom
 * properties on the host (`--per-view`, `--gap`), so they can change per breakpoint.
 */
@Component({
  selector: 'app-logo-carousel',
  templateUrl: './logo-carousel.html',
  styleUrl: './logo-carousel.scss',
  host: { '[style.--speed.ms]': 'speed()' },
})
export class LogoCarousel {
  readonly logos = input.required<CarouselLogo[]>();
  /** Pause between steps. */
  readonly delay = input(1900);
  /** Length of each slide transition. */
  readonly speed = input(500);

  protected readonly slides = computed(() => [...this.logos(), ...this.logos()]);
  protected readonly index = signal(0);
  protected readonly animating = signal(false);
  protected hovered = false;

  constructor() {
    let timer = 0;
    let rewind = 0;

    afterNextRender(() => {
      timer = window.setInterval(() => {
        if (this.hovered) return;
        this.animating.set(true);
        this.index.update((i) => i + 1);

        // Past the last original we are showing its copy; once the slide has
        // finished, jump back to the real first one without animating.
        if (this.index() >= this.logos().length) {
          rewind = window.setTimeout(() => {
            this.animating.set(false);
            this.index.set(0);
          }, this.speed());
        }
      }, this.delay());
    });

    inject(DestroyRef).onDestroy(() => {
      window.clearInterval(timer);
      window.clearTimeout(rewind);
    });
  }
}
