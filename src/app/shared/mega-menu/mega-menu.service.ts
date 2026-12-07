import { Injectable, signal } from '@angular/core';

export type MegaMenuName = 'company' | 'solutions';

/**
 * Which header mega menu is open. The header items call `open()` on hover and
 * `scheduleClose()` when the pointer leaves; the panel does the same, so the
 * pointer can travel from a header item down into the panel without it closing.
 */
@Injectable({ providedIn: 'root' })
export class MegaMenuService {
  readonly active = signal<MegaMenuName | null>(null);

  private closeTimer = 0;

  open(name: MegaMenuName): void {
    window.clearTimeout(this.closeTimer);
    this.active.set(name);
  }

  /** Grace period so the pointer can move between the header item and the panel. */
  scheduleClose(): void {
    window.clearTimeout(this.closeTimer);
    this.closeTimer = window.setTimeout(() => this.active.set(null), 180);
  }

  close(): void {
    window.clearTimeout(this.closeTimer);
    this.active.set(null);
  }
}
