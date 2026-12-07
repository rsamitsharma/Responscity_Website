import { Component, DestroyRef, afterNextRender, computed, inject, input, signal } from '@angular/core';

export interface SliderImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * One image at a time, sliding every `delay` ms and looping forever, with
 * arrows and dots. Autoplay pauses while hovered and stops for good once the
 * visitor uses the arrows or dots.
 *
 * A copy of the last image sits before the first and a copy of the first after
 * the last, so stepping past either end still slides in the right direction.
 */
@Component({
  selector: 'app-image-slider',
  templateUrl: './image-slider.html',
  styleUrl: './image-slider.scss',
  host: {
    '[style.--speed.ms]': 'speed()',
    '(mouseenter)': 'hovered = true',
    '(mouseleave)': 'hovered = false',
  },
})
export class ImageSlider {
  readonly images = input.required<SliderImage[]>();
  /** Pause between slides. */
  readonly delay = input(5000);
  /** Length of each slide transition. */
  readonly speed = input(500);

  protected readonly track = computed(() => {
    const images = this.images();
    return [images[images.length - 1], ...images, images[0]];
  });
  /** Position in `track`; 1 is the first real image. */
  protected readonly position = signal(1);
  protected readonly animating = signal(false);
  /** The dot to highlight. */
  protected readonly current = computed(() => {
    const count = this.images().length;
    return (this.position() - 1 + count) % count;
  });

  protected hovered = false;
  private stopped = false;
  private settle = 0;

  constructor() {
    let timer = 0;

    afterNextRender(() => {
      timer = window.setInterval(() => {
        if (!this.hovered && !this.stopped) this.go(this.position() + 1);
      }, this.delay());
    });

    inject(DestroyRef).onDestroy(() => {
      window.clearInterval(timer);
      window.clearTimeout(this.settle);
    });
  }

  /** Arrow or dot: move there and stop autoplay. */
  protected select(position: number): void {
    this.stopped = true;
    this.go(position);
  }

  private go(position: number): void {
    window.clearTimeout(this.settle);
    this.animating.set(true);
    this.position.set(position);

    // On a copy at either end: once the slide finishes, jump to the real image.
    const count = this.images().length;
    if (position === 0 || position === count + 1) {
      this.settle = window.setTimeout(() => {
        this.animating.set(false);
        this.position.set(position === 0 ? count : 1);
      }, this.speed());
    }
  }
}
