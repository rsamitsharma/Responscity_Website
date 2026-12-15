import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../environment/environment';

interface VisitorTotal {
  total: number;
}

// The day this browser was last counted, so a browser counts once a day.
const COUNTED_KEY = 'rc-visit-counted';

/**
 * The website's visitor count, shown in the footer (backend: /api/visitors).
 *
 * The app calls `start()` once. A browser not yet counted today adds a visit;
 * otherwise the total is only read. Local development (localhost) and automated
 * browsers only read it, so testing never inflates the number.
 */
@Injectable({ providedIn: 'root' })
export class VisitorCount {
  private readonly http = inject(HttpClient);
  private started = false;

  /** All visits so far. Null until loaded, and stays null if the API is down: the footer then shows nothing. */
  readonly total = signal<number | null>(null);

  start(): void {
    if (this.started) return;
    this.started = true;

    const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
    const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    const count = !local && !navigator.webdriver && read(COUNTED_KEY) !== today;
    const url = `${environment.url}/visitors`;
    const request = count ? this.http.post<VisitorTotal>(url, {}) : this.http.get<VisitorTotal>(url);

    request.subscribe({
      next: ({ total }) => {
        this.total.set(total);
        if (count) write(COUNTED_KEY, today);
      },
      error: () => {
        // No counter rather than a broken one.
      },
    });
  }
}

// Storage can be blocked (some private modes); the visit is then counted per page load instead.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // See read().
  }
}
