import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';

/** Width ÷ height of one A4 page. */
const RATIO = 595 / 842;
/** Share of a scroll step spent turning a page; the rest holds the spread still for reading. */
const TURN = 0.72;
/** Steps of scroll before the first turn and after the last, with the book closed. */
const LEAD = 0.45;
const TAIL = 0.45;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

interface Leaf {
  front: string;
  /** Empty on phones, where each page turns on its own and shows blank paper behind. */
  back: string | null;
  frontLabel: string;
  backLabel: string;
}

/**
 * A book that opens and turns its pages as the page scrolls. The section is tall and
 * the book stays pinned in the window while it scrolls past; each step of scroll turns
 * one leaf. Wide screens show two-page spreads; phones turn one page at a time.
 */
@Component({
  selector: 'app-flipbook',
  templateUrl: './flipbook.html',
  styleUrl: './flipbook.scss',
  host: {
    '[class.is-single]': 'single()',
    '[class.has-headroom]': 'headroom()',
    '[style.--span]': 'span()',
    '(document:keydown)': 'onKey($event)',
  },
})
export class Flipbook {
  /** Image URL of every page, in order. */
  readonly pages = input.required<string[]>();
  /** The PDF offered by the download button. */
  readonly pdf = input.required<string>();
  /** File name the PDF downloads as. */
  readonly fileName = input('brochure.pdf');
  readonly pdfSize = input('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly area = viewChild.required<ElementRef<HTMLElement>>('area');
  private readonly leafEls = viewChildren<ElementRef<HTMLElement>>('leaf');
  private reduceMotion = false;

  /** Phones held upright: one page at a time. */
  protected readonly single = signal(false);
  /** Room above the book for the swipe hint. */
  protected readonly headroom = signal(false);

  protected readonly leaves = computed<Leaf[]>(() => {
    const pages = this.pages();
    const label = (i: number) => `Page ${i + 1} of ${pages.length}`;
    if (this.single()) {
      // Every page but the last turns; the last lies underneath.
      return pages.slice(0, -1).map((front, i) => ({ front, back: null, frontLabel: label(i), backLabel: '' }));
    }
    const leaves: Leaf[] = [];
    for (let i = 0; i < pages.length; i += 2) {
      leaves.push({ front: pages[i], back: pages[i + 1] ?? null, frontLabel: label(i), backLabel: label(i + 1) });
    }
    return leaves;
  });

  /** The page under every leaf on phones: the back cover. */
  protected readonly lastPage = computed(() => this.pages()[this.pages().length - 1]);

  protected readonly span = computed(() => this.leaves().length + LEAD + TAIL);

  /** Leaves turned so far, rounded: drives the page counter and the buttons. */
  protected readonly turned = signal(0);
  /** Leaves up to this index have their images loaded. */
  protected readonly reach = signal(3);

  protected readonly status = computed(() => {
    const n = this.turned();
    const total = this.pages().length;
    if (this.single()) return `Page ${n + 1} of ${total}`;
    if (n === 0) return 'Front cover';
    if (n >= this.leaves().length) return 'Back cover';
    return `Pages ${2 * n}–${2 * n + 1} of ${total}`;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // A phone on its side is short and wide: a spread uses that better than one page.
      const phones = matchMedia('(max-width: 767px) and (orientation: portrait)');
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      this.single.set(phones.matches);

      let frame = 0;
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(() => ((frame = 0), this.render()));
      };
      const resize = () => {
        this.measure();
        schedule();
      };
      const onMedia = () => {
        this.single.set(phones.matches);
        // The leaves are re-drawn for the new layout; measure once they are in.
        requestAnimationFrame(resize);
      };

      this.reduceMotion = reduce.matches;
      addEventListener('scroll', schedule, { passive: true });
      addEventListener('resize', resize);
      phones.addEventListener('change', onMedia);
      resize();

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('scroll', schedule);
        removeEventListener('resize', resize);
        phones.removeEventListener('change', onMedia);
      });
    });
  }

  /** Page size from the room the stage leaves for the book. */
  private measure(): void {
    const area = this.area().nativeElement;
    const across = this.single() ? 1 : 2;
    // A turning page swells toward the reader, so the book leaves it some room
    // above and below rather than filling the whole height.
    const room = this.single() ? 1 : 0.92;
    const height = Math.max(0, Math.min(area.clientHeight * room, area.clientWidth / across / RATIO));
    this.host.style.setProperty('--page-h', `${height.toFixed(1)}px`);
    this.host.style.setProperty('--page-w', `${(height * RATIO).toFixed(1)}px`);
    this.headroom.set((area.clientHeight - height) / 2 >= 52);
  }

  /** Scroll position as book position: 0 = closed, n = n leaves turned. */
  private position(): { pos: number; raw: number } {
    const track = this.track().nativeElement;
    const scrollable = track.offsetHeight - innerHeight;
    const raw = scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;
    return { pos: raw * this.span() - LEAD, raw };
  }

  private render(): void {
    const { pos, raw } = this.position();
    const leaves = this.leafEls();
    const count = leaves.length;
    let firstTurn = 0;
    let lastTurn = 0;

    leaves.forEach(({ nativeElement: leaf }, k) => {
      const t = ease(clamp((pos - k) / TURN));
      if (k === 0) firstTurn = t;
      if (k === count - 1) lastTurn = t;
      leaf.style.setProperty('--t', t.toFixed(4));
      // Unturned leaves stack with the first on top, turned ones with the latest on top,
      // and a leaf in mid-turn goes over both.
      leaf.style.zIndex = String(t <= 0 ? count - k : t >= 1 ? k + 1 : count + 1);
    });

    const host = this.host.style;
    host.setProperty('--progress', raw.toFixed(4));
    // Closed, only one half of the spread shows: slide the book so that half is centred.
    host.setProperty('--open-front', firstTurn.toFixed(4));
    host.setProperty('--open-back', lastTurn.toFixed(4));
    host.setProperty('--hint', clamp(1 - (pos + LEAD) / (LEAD * 1.2)).toFixed(3));

    // Leaves past the halfway point of their turn.
    const turned = clamp(Math.floor(pos - TURN / 2) + 1, 0, count);
    if (turned !== this.turned()) this.turned.set(turned);
    const reach = Math.min(count - 1, Math.floor(Math.max(pos, 0)) + 3);
    if (reach > this.reach()) this.reach.set(reach);
  }

  /** Scrolls to where `n` leaves have turned and the spread is at rest. */
  protected goTo(n: number): void {
    const target = clamp(n, 0, this.leaves().length);
    const pos = target - (1 - TURN) / 2;
    const track = this.track().nativeElement;
    const scrollable = track.offsetHeight - innerHeight;
    const top = track.getBoundingClientRect().top + scrollY + ((pos + LEAD) / this.span()) * scrollable;
    scrollTo({ top, behavior: this.reduceMotion ? 'auto' : 'smooth' });
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable]')) return;
    // Only while the book is pinned in the window.
    const rect = this.track().nativeElement.getBoundingClientRect();
    if (rect.top > 1 || rect.bottom < innerHeight - 1) return;
    event.preventDefault();
    this.goTo(this.turned() + (event.key === 'ArrowRight' ? 1 : -1));
  }
}
