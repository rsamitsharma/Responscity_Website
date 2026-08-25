/**
 * Native re-implementation of the behaviours the Elementor/Vamtam JS bundle
 * provides for this page.
 *
 * The markup and stylesheet are the site's own, taken verbatim, but the served
 * HTML is the *pre-JavaScript* state: entrance animations are still hidden,
 * sticky sections are not yet pinned, sub-menus are collapsed and the carousel
 * has not been laid out. This module performs those same DOM changes without
 * pulling in jQuery + Elementor + Swiper + SmartMenus.
 *
 * Everything is keyed off the same `data-settings` payloads Elementor emits, so
 * behaviour follows whatever is configured in the page itself.
 */

const BREAKPOINT_MOBILE = 767;
const BREAKPOINT_TABLET = 1024;

type Teardown = () => void;

function device(): 'mobile' | 'tablet' | 'desktop' {
  const w = window.innerWidth;
  if (w <= BREAKPOINT_MOBILE) return 'mobile';
  if (w <= BREAKPOINT_TABLET) return 'tablet';
  return 'desktop';
}

function settingsOf(el: Element): Record<string, unknown> {
  const raw = el.getAttribute('data-settings');
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** Elementor stores slider/px values as {unit, size, sizes}. */
function sizeOf(value: unknown, fallback = 0): number {
  if (typeof value === 'number') return value;
  if (value && typeof value === 'object' && 'size' in (value as object)) {
    const size = (value as { size: unknown }).size;
    return typeof size === 'number' ? size : fallback;
  }
  return fallback;
}

function rangeOf(value: unknown, from: number, to: number): { start: number; end: number } {
  const sizes = (value as { sizes?: { start?: number; end?: number } } | undefined)?.sizes;
  return { start: sizes?.start ?? from, end: sizes?.end ?? to };
}

/** Reads a responsive setting, falling back desktop <- tablet <- mobile. */
function responsive<T>(s: Record<string, unknown>, key: string): T | undefined {
  const d = device();
  const suffixed =
    d === 'mobile' ? [`${key}_mobile`, `${key}_tablet`, key]
    : d === 'tablet' ? [`${key}_tablet`, key]
    : [key];
  for (const k of suffixed) {
    if (s[k] !== undefined && s[k] !== '') return s[k] as T;
  }
  return undefined;
}

/* ------------------------------------------------------------------ *
 * Entrance animations — Elementor hides `.elementor-invisible` until  *
 * the element scrolls into view, then swaps in the animate.css class. *
 * ------------------------------------------------------------------ */
function initAnimations(root: ParentNode): Teardown {
  const targets = [...root.querySelectorAll<HTMLElement>('.elementor-invisible')];
  if (!targets.length) return () => {};

  const reveal = (el: HTMLElement) => {
    const s = settingsOf(el);
    const name = (responsive<string>(s, '_animation') ?? s['_animation']) as string | undefined;
    const delay = typeof s['_animation_delay'] === 'number' ? (s['_animation_delay'] as number) : 0;

    window.setTimeout(() => {
      el.classList.remove('elementor-invisible');
      if (name && name !== 'none') el.classList.add('animated', name);
    }, delay);
  };

  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach(reveal);
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          reveal(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

/* ------------------------------------------------------------------ *
 * Sticky sections and widgets. Elementor pins with position:fixed + a  *
 * spacer; position:sticky gives the same result far more cheaply and   *
 * handles `sticky_parent` (pin within the parent) natively, so that is *
 * the default path.                                                    *
 *                                                                      *
 * It only works while nothing between the element and the viewport     *
 * clips: an ancestor with `overflow` other than visible becomes the    *
 * sticky element's scroll container, and since that box does not       *
 * scroll, the element never pins and simply scrolls away. The          *
 * Partners & Certifications page hits exactly this — its travelling    *
 * dot sits inside a section the theme sets `overflow:hidden` on.       *
 * Those targets fall back to Elementor's own fixed + spacer approach,  *
 * which is positioned against the viewport and so is not clipped.      *
 * ------------------------------------------------------------------ */
interface StickyTarget {
  el: HTMLElement;
  on: string[];
  offsets: { desktop: number; tablet: number; mobile: number };
  effectsOffset: number;
  /** True when an ancestor clips, so position:sticky cannot work. */
  clipped: boolean;
  /** `sticky_parent` — stop at the bottom of the containing element. */
  withinParent: boolean;
  spacer?: HTMLElement;
}

/** An ancestor with a non-visible overflow breaks position:sticky. */
function hasClippingAncestor(el: HTMLElement): boolean {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const s = getComputedStyle(p);
    if (s.overflow !== 'visible' || s.overflowX !== 'visible' || s.overflowY !== 'visible') {
      return true;
    }
  }
  return false;
}

function initSticky(root: ParentNode): Teardown {
  const targets: StickyTarget[] = [];

  for (const el of root.querySelectorAll<HTMLElement>('[data-settings]')) {
    const s = settingsOf(el);
    if (s['sticky'] !== 'top') continue;

    const base = sizeOf(s['sticky_offset'], 0);
    targets.push({
      el,
      on: (s['sticky_on'] as string[]) ?? ['desktop', 'tablet', 'mobile'],
      offsets: {
        desktop: base,
        tablet: sizeOf(s['sticky_offset_tablet'], base),
        mobile: sizeOf(s['sticky_offset_mobile'], base),
      },
      effectsOffset: sizeOf(s['sticky_effects_offset'], 0),
      clipped: hasClippingAncestor(el),
      withinParent: s['sticky_parent'] === 'yes',
    });
  }

  if (!targets.length) return () => {};

  /** Keeps the element's slot in the flow while it is pinned. */
  const spacerFor = (t: StickyTarget): HTMLElement => {
    if (!t.spacer) {
      t.spacer = document.createElement('div');
      t.spacer.className = 'elementor-sticky__spacer';
      t.spacer.style.display = 'none';
      t.el.parentElement?.insertBefore(t.spacer, t.el);
    }
    return t.spacer;
  };

  const unpin = (t: StickyTarget) => {
    t.el.style.position = '';
    t.el.style.top = '';
    t.el.style.left = '';
    t.el.style.width = '';
    if (t.spacer) t.spacer.style.display = 'none';
  };

  const apply = () => {
    const d = device();
    for (const t of targets) {
      if (t.on.includes(d)) {
        t.el.classList.add('elementor-sticky', 'elementor-sticky--active');
        if (!t.clipped) {
          t.el.style.position = 'sticky';
          t.el.style.top = `${t.offsets[d]}px`;
        }
        if (!t.el.style.zIndex) t.el.style.zIndex = '10';
      } else {
        t.el.classList.remove('elementor-sticky', 'elementor-sticky--active', 'elementor-sticky--effects');
        unpin(t);
      }
    }
  };

  const onScroll = () => {
    const d = device();
    for (const t of targets) {
      if (!t.on.includes(d)) continue;

      if (!t.clipped) {
        const pinned = t.el.getBoundingClientRect().top <= t.offsets[d] + t.effectsOffset + 1;
        t.el.classList.toggle('elementor-sticky--effects', pinned);
        continue;
      }

      // Clipped: drive position:fixed by hand, measuring the slot the spacer
      // holds open so the element keeps its place and width in the flow.
      const offset = t.offsets[d];
      const spacer = spacerFor(t);
      const pinnedNow = t.el.style.position === 'fixed';
      const slot = pinnedNow ? spacer.getBoundingClientRect() : t.el.getBoundingClientRect();

      if (slot.top > offset) {
        if (pinnedNow) unpin(t);
        t.el.classList.remove('elementor-sticky--effects');
        continue;
      }

      if (!pinnedNow) {
        const height = t.el.offsetHeight;
        spacer.style.display = 'block';
        spacer.style.height = `${height}px`;
        spacer.style.width = `${slot.width}px`;
      }

      // `sticky_parent` stops the travel at the bottom of the containing
      // element: clamping `top` parks it there and lets it scroll away with
      // the section, without needing the parent to become a positioned box.
      let top = offset;
      const parent = t.el.parentElement;
      if (t.withinParent && parent) {
        const limit = parent.getBoundingClientRect().bottom - t.el.offsetHeight;
        top = Math.min(offset, limit);
      }

      t.el.style.position = 'fixed';
      t.el.style.top = `${top}px`;
      t.el.style.left = `${spacer.getBoundingClientRect().left}px`;
      t.el.style.width = `${spacer.getBoundingClientRect().width}px`;
      t.el.classList.add('elementor-sticky--effects');
    }
  };

  apply();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', apply);
  window.addEventListener('resize', onScroll);

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', apply);
    window.removeEventListener('resize', onScroll);
    for (const t of targets) {
      unpin(t);
      t.spacer?.remove();
      t.spacer = undefined;
    }
  };
}

/* ------------------------------------------------------------------ *
 * Scrolling motion effects (translateY / scale parallax).             *
 * ------------------------------------------------------------------ */
interface MotionTarget {
  host: HTMLElement;
  target: HTMLElement;
  devices: string[];
  translateY?: { speed: number; sign: number; start: number; end: number };
  scale?: { speed: number; direction: string; start: number; end: number };
}

function initMotionEffects(root: ParentNode): Teardown {
  const targets: MotionTarget[] = [];

  for (const host of root.querySelectorAll<HTMLElement>('[data-settings]')) {
    const s = settingsOf(host);
    if (s['motion_fx_motion_fx_scrolling'] !== 'yes') continue;

    // Elementor applies the transform to the inner wrapper, not the section.
    const target =
      host.querySelector<HTMLElement>(':scope > .elementor-widget-wrap') ??
      host.querySelector<HTMLElement>(':scope > .elementor-widget-container') ??
      host;

    const entry: MotionTarget = {
      host,
      target,
      devices: (s['motion_fx_devices'] as string[]) ?? ['desktop'],
    };

    if (s['motion_fx_translateY_effect'] === 'yes') {
      const r = rangeOf(s['motion_fx_translateY_affectedRange'], 0, 100);
      entry.translateY = {
        speed: sizeOf(s['motion_fx_translateY_speed'], 1),
        sign: s['motion_fx_translateY_direction'] === 'negative' ? -1 : 1,
        start: r.start,
        end: r.end,
      };
    }

    if (s['motion_fx_scale_effect'] === 'yes') {
      const r = rangeOf(s['motion_fx_scale_range'], 0, 100);
      entry.scale = {
        speed: sizeOf(s['motion_fx_scale_speed'], 1),
        direction: (s['motion_fx_scale_direction'] as string) ?? 'out-in',
        start: r.start,
        end: r.end,
      };
    }

    if (entry.translateY || entry.scale) {
      host.classList.add('elementor-motion-effects-parent');
      target.classList.add('elementor-motion-effects-element');
      target.style.setProperty('--e-transform-transition-duration', '100ms');
      targets.push(entry);
    }
  }

  if (!targets.length) return () => {};

  let frame = 0;
  const update = () => {
    frame = 0;
    const d = device();
    const vh = window.innerHeight;

    for (const t of targets) {
      if (!t.devices.includes(d)) {
        t.target.style.transform = '';
        continue;
      }

      const rect = t.host.getBoundingClientRect();
      // 0 when the element is entering the viewport, 1 when it has passed.
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = Math.min(1, Math.max(0, raw)) * 100;
      const parts: string[] = [];

      if (t.translateY) {
        const { start, end, speed, sign } = t.translateY;
        const local = Math.min(1, Math.max(0, (progress - start) / Math.max(1, end - start)));
        const value = sign * local * speed * 100;
        t.target.style.setProperty('--translateY', `${value.toFixed(2)}px`);
        parts.push('translateY(var(--translateY))');
      }

      if (t.scale) {
        const { start, end, speed, direction } = t.scale;
        const local = Math.min(1, Math.max(0, (progress - start) / Math.max(1, end - start)));
        // "in-out" scales up to the midpoint then back down.
        const curve = direction === 'in-out' ? 1 - Math.abs(local - 0.5) * 2 : local;
        const value = 1 + curve * speed * 0.1;
        t.target.style.setProperty('--scale', value.toFixed(3));
        parts.push('scale(var(--scale))');
      }

      t.target.style.transform = parts.join(' ');
    }
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

/* ------------------------------------------------------------------ *
 * Nav menus: burger toggle + sub-menu expansion (SmartMenus stand-in).*
 * ------------------------------------------------------------------ */
function initMenus(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  // Burger toggles
  for (const toggle of root.querySelectorAll<HTMLElement>('.elementor-menu-toggle')) {
    const widget = toggle.closest('.elementor-widget-nav-menu');
    // Must be the <nav> container: sub-menu <ul>s carry the same class.
    const dropdown = widget?.querySelector<HTMLElement>('nav.elementor-nav-menu--dropdown');
    if (!dropdown) continue;

    // `full_width: stretch` makes the drawer span the viewport rather than the
    // widget; Elementor writes the resulting width/left inline.
    const stretch = settingsOf(widget!)['full_width'] === 'stretch';
    const applyStretch = () => {
      if (!stretch) return;
      const anchor = dropdown.offsetParent as HTMLElement | null;
      const left = anchor ? anchor.getBoundingClientRect().left : 0;
      dropdown.style.width = `${document.documentElement.clientWidth}px`;
      dropdown.style.left = `${-left}px`;
    };

    const setOpen = (open: boolean) => {
      // Order matters: the theme reveals the drawer off `.elementor-active`,
      // so the class has to land before scrollHeight can be measured.
      toggle.classList.toggle('elementor-active', open);
      if (open) applyStretch();
      toggle.setAttribute('aria-expanded', String(open));
      dropdown.setAttribute('aria-hidden', String(!open));
      dropdown.style.setProperty('--menu-height', open ? `${dropdown.scrollHeight}px` : '0');
      dropdown.querySelectorAll<HTMLElement>('a').forEach((a) =>
        a.setAttribute('tabindex', open ? '0' : '-1'),
      );
    };

    const onClick = (e: Event) => {
      e.preventDefault();
      setOpen(!toggle.classList.contains('elementor-active'));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(!toggle.classList.contains('elementor-active'));
      }
    };

    const onResize = () => {
      if (toggle.classList.contains('elementor-active')) {
        applyStretch();
        dropdown.style.setProperty('--menu-height', `${dropdown.scrollHeight}px`);
      }
    };

    setOpen(false);
    toggle.addEventListener('click', onClick);
    toggle.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    cleanups.push(() => {
      toggle.removeEventListener('click', onClick);
      toggle.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    });
  }

  // Sub-menus. SmartMenus decorates the parent link and toggles the list.
  for (const item of root.querySelectorAll<HTMLElement>('li')) {
    const sub = item.querySelector<HTMLElement>(':scope > ul.sub-menu');
    const link = item.querySelector<HTMLElement>(':scope > a');
    if (!sub || !link) continue;

    link.classList.add('has-submenu');
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    sub.setAttribute('aria-hidden', 'true');

    if (!link.querySelector('.sub-arrow')) {
      const arrow = document.createElement('span');
      arrow.className = 'sub-arrow';
      arrow.innerHTML = '<i class="fas fa-caret-down"></i>';
      link.appendChild(arrow);
    }

    const setOpen = (open: boolean) => {
      item.classList.toggle('is-open', open);
      link.setAttribute('aria-expanded', String(open));
      sub.setAttribute('aria-hidden', String(!open));
      sub.style.display = open ? 'block' : '';
    };

    const inDropdown = !!item.closest('.elementor-nav-menu--dropdown');

    const onClick = (e: Event) => {
      // In the collapsed drawer the parent link expands rather than navigates.
      if (inDropdown || device() !== 'desktop') {
        e.preventDefault();
        setOpen(!item.classList.contains('is-open'));
      }
    };
    const onEnter = () => {
      if (!inDropdown && device() === 'desktop') setOpen(true);
    };
    const onLeave = () => {
      if (!inDropdown && device() === 'desktop') setOpen(false);
    };

    link.addEventListener('click', onClick);
    item.addEventListener('mouseenter', onEnter);
    item.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      link.removeEventListener('click', onClick);
      item.removeEventListener('mouseenter', onEnter);
      item.removeEventListener('mouseleave', onLeave);
    });
  }

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Image carousel. Configured autoplay delay 19ms with a 1500ms        *
 * transition, i.e. a continuous crawl — reproduced with rAF.          *
 * ------------------------------------------------------------------ */
function initImageCarousel(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  for (const widget of root.querySelectorAll<HTMLElement>('.elementor-widget-image-carousel')) {
    const wrapper = widget.querySelector<HTMLElement>('.swiper-wrapper');
    if (!wrapper) continue;

    const s = settingsOf(widget);
    const perView = Number(responsive<string>(s, 'slides_to_show') ?? 8) || 8;
    const gap = sizeOf(responsive(s, 'image_spacing_custom'), 100);
    const originals = [...wrapper.children] as HTMLElement[];
    if (!originals.length) continue;

    const container = widget.querySelector<HTMLElement>('.elementor-image-carousel-wrapper');
    container?.classList.add('swiper-initialized', 'swiper-horizontal');

    // Duplicate the set so the crawl can wrap seamlessly.
    const clones = originals.map((slide) => {
      const c = slide.cloneNode(true) as HTMLElement;
      c.classList.add('swiper-slide-duplicate');
      c.setAttribute('aria-hidden', 'true');
      wrapper.appendChild(c);
      return c;
    });

    // Swiper's lazy module: with `lazyload` on, Elementor ships each slide with
    // a `.swiper-lazy-preloader` ring and marks the image `swiper-lazy`, then
    // swaps in `swiper-lazy-loaded` and drops the ring once it loads. The
    // extractor already promotes `data-src` to `src`, so the images are simply
    // loading normally — without this the rings spin over them forever.
    // Must run *after* cloning: a clone taken while the ring is still in the
    // DOM copies the ring, and nothing would ever clear it.
    for (const img of widget.querySelectorAll<HTMLImageElement>('img.swiper-lazy')) {
      const settle = () => {
        img.classList.add('swiper-lazy-loaded');
        img.closest('.swiper-slide')?.querySelector('.swiper-lazy-preloader')?.remove();
      };
      if (img.complete) settle();
      else img.addEventListener('load', settle, { once: true });
    }

    let offset = 0;
    let slideWidth = 0;
    let frame = 0;
    let paused = false;
    let last = 0;

    const layout = () => {
      const width = container?.clientWidth ?? widget.clientWidth;
      const n = Number(responsive<string>(s, 'slides_to_show') ?? perView) || perView;
      const g = sizeOf(responsive(s, 'image_spacing_custom'), gap);
      // Swiper divides the container by slidesPerView and adds the spacing as
      // margin on top, letting the track overflow — it does not subtract it.
      slideWidth = width / n;
      for (const slide of [...originals, ...clones]) {
        slide.style.width = `${slideWidth}px`;
        slide.style.marginRight = `${g}px`;
      }
      wrapper.style.display = 'flex';
      wrapper.style.width = 'max-content';
    };

    // ~one slide every 1500ms, matching the configured transition speed.
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const dt = last ? now - last : 16;
      last = now;
      if (paused) return;

      const gapNow = sizeOf(responsive(s, 'image_spacing_custom'), gap);
      const cycle = (slideWidth + gapNow) * originals.length;
      offset += ((slideWidth + gapNow) / 1500) * dt;
      if (cycle > 0 && offset >= cycle) offset -= cycle;
      wrapper.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    const onResize = () => layout();

    layout();
    widget.addEventListener('mouseenter', onEnter);
    widget.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    // The home page's client-logo strip is configured with a 19ms autoplay
    // delay and a 1500ms transition — Swiper never settles, so it reads as a
    // continuous crawl. Every other carousel is an ordinary stepped slider.
    const autoplayDelay = Number(s['autoplay_speed'] ?? 5000) || 5000;
    if (autoplayDelay <= 100) {
      frame = requestAnimationFrame(step);
      cleanups.push(() => {
        cancelAnimationFrame(frame);
        widget.removeEventListener('mouseenter', onEnter);
        widget.removeEventListener('mouseleave', onLeave);
        window.removeEventListener('resize', onResize);
        clones.forEach((c) => c.remove());
      });
      continue;
    }

    const transition = Number(s['speed'] ?? 500) || 500;
    const nav = (s['navigation'] as string) ?? 'both';
    const stopOnInteraction = s['pause_on_interaction'] !== 'no';
    let index = 0;
    let timer = 0;

    const bullets: HTMLElement[] = [];
    const dots = widget.querySelector<HTMLElement>('.swiper-pagination');
    if (dots && (nav === 'dots' || nav === 'both')) {
      dots.classList.add(
        'swiper-pagination-clickable',
        'swiper-pagination-bullets',
        'swiper-pagination-horizontal',
      );
      originals.forEach((_, i) => {
        const bullet = document.createElement('span');
        bullet.className = 'swiper-pagination-bullet';
        bullet.setAttribute('role', 'button');
        bullet.setAttribute('data-bullet-index', String(i));
        bullet.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dots.appendChild(bullet);
        bullets.push(bullet);
      });
    }

    /** Swiper marks the slide under the viewport and its neighbours. */
    const markStates = () => {
      const all = [...originals, ...clones];
      const active = ((index % all.length) + all.length) % all.length;
      all.forEach((slide, i) => {
        slide.classList.toggle('swiper-slide-active', i === active);
        slide.classList.toggle('swiper-slide-next', i === active + 1);
        slide.classList.toggle('swiper-slide-prev', i === active - 1);
      });
      const dot = ((index % originals.length) + originals.length) % originals.length;
      bullets.forEach((bullet, i) => {
        bullet.classList.toggle('swiper-pagination-bullet-active', i === dot);
        if (i === dot) {
          bullet.setAttribute('aria-current', 'true');
          bullet.setAttribute('tabindex', '0');
        } else {
          bullet.removeAttribute('aria-current');
          bullet.removeAttribute('tabindex');
        }
      });
    };

    const place = (animate: boolean) => {
      const g = sizeOf(responsive(s, 'image_spacing_custom'), gap);
      wrapper.style.transitionProperty = 'transform';
      wrapper.style.transitionDuration = animate ? `${transition}ms` : '0ms';
      wrapper.style.transform = `translate3d(${-(index * (slideWidth + g))}px, 0, 0)`;
      markStates();
    };

    const next = () => {
      index += 1;
      place(true);
      // Past the last original we are showing its clone; once the transition
      // has run, jump back to the real first slide without animating.
      if (index >= originals.length) {
        window.setTimeout(() => {
          index = 0;
          place(false);
        }, transition);
      }
    };

    const prev = () => {
      if (index <= 0) {
        index = originals.length;
        place(false);
        void wrapper.offsetWidth; // flush, so the next move animates
      }
      index -= 1;
      place(true);
    };

    const startAutoplay = () => {
      if (s['autoplay'] === 'no' || timer) return;
      timer = window.setInterval(() => {
        if (!paused) next();
      }, autoplayDelay);
    };
    const stopAutoplay = () => {
      window.clearInterval(timer);
      timer = 0;
    };

    const onInteract = (move: () => void) => (event: Event) => {
      event.preventDefault();
      if (stopOnInteraction) stopAutoplay();
      move();
    };

    const prevBtn = widget.querySelector<HTMLElement>('.elementor-swiper-button-prev');
    const nextBtn = widget.querySelector<HTMLElement>('.elementor-swiper-button-next');
    const onPrev = onInteract(prev);
    const onNext = onInteract(next);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);

    const onBullet = (i: number) =>
      onInteract(() => {
        index = i;
        place(true);
      });
    const bulletHandlers = bullets.map((bullet, i) => {
      const handler = onBullet(i);
      bullet.addEventListener('click', handler);
      return handler;
    });

    const onSteppedResize = () => {
      layout();
      place(false);
    };
    window.removeEventListener('resize', onResize);
    window.addEventListener('resize', onSteppedResize);

    place(false);
    startAutoplay();

    cleanups.push(() => {
      stopAutoplay();
      widget.removeEventListener('mouseenter', onEnter);
      widget.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onSteppedResize);
      prevBtn?.removeEventListener('click', onPrev);
      nextBtn?.removeEventListener('click', onNext);
      bullets.forEach((bullet, i) => {
        bullet.removeEventListener('click', bulletHandlers[i]);
        bullet.remove();
      });
      clones.forEach((c) => c.remove());
    });
  }

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Header mega-menus. Each is an Elementor Pro popup document sitting  *
 * inline in the page; the runtime lifts it into a dialog wrapper and  *
 * opens it when the configured nav item is hovered.                   *
 * ------------------------------------------------------------------ */
interface PopupSettings {
  open_selector?: string;
  classes?: string;
  vamtam_open_on_selector_hover?: string;
  vamtam_close_on_hover_lost?: string;
}

/** Rebuilds the DOM Elementor's dialog library creates around a popup. */
function buildDialog(doc: HTMLElement, id: string, extraClasses: string): HTMLElement {
  const modal = document.createElement('div');
  modal.id = `elementor-popup-modal-${id}`;
  modal.className = [
    'dialog-widget dialog-lightbox-widget dialog-type-buttons dialog-type-lightbox',
    'elementor-popup-modal',
    extraClasses,
  ]
    .join(' ')
    .trim();
  modal.setAttribute('role', 'document');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.tabIndex = 0;
  modal.style.display = 'none';

  const content = document.createElement('div');
  content.className = 'dialog-widget-content dialog-lightbox-widget-content animated';

  const close = document.createElement('a');
  close.className = 'dialog-close-button dialog-lightbox-close-button';
  close.setAttribute('role', 'button');
  close.setAttribute('aria-label', 'Close');
  close.innerHTML = '<i class="eicon-close"></i>';

  const header = document.createElement('div');
  header.className = 'dialog-header dialog-lightbox-header';
  const message = document.createElement('div');
  message.className = 'dialog-message dialog-lightbox-message';
  const buttons = document.createElement('div');
  buttons.className = 'dialog-buttons-wrapper dialog-lightbox-buttons-wrapper';

  message.appendChild(doc);
  content.append(close, header, message, buttons);
  modal.appendChild(content);
  return modal;
}

function initMegaMenus(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  const docs = root.querySelectorAll<HTMLElement>(
    '[data-elementor-type="popup"][data-elementor-settings]',
  );

  for (const doc of docs) {
    let cfg: PopupSettings;
    try {
      cfg = JSON.parse(doc.getAttribute('data-elementor-settings') ?? '{}') as PopupSettings;
    } catch {
      continue;
    }

    const selector = cfg.open_selector;
    if (!selector || cfg.vamtam_open_on_selector_hover !== 'yes') continue;

    const triggers = [...document.querySelectorAll<HTMLElement>(selector)];
    if (!triggers.length) continue;

    const id = doc.getAttribute('data-elementor-id') ?? '';
    const modal = buildDialog(doc, id, cfg.classes ?? '');
    document.body.appendChild(modal);

    // `.elementor-location-popup` is display:none in the stylesheet so the
    // document stays hidden inline; the dialog now owns its visibility.
    doc.style.display = 'block';

    let hideTimer = 0;
    const open = () => {
      window.clearTimeout(hideTimer);
      modal.style.display = '';
      modal.setAttribute('aria-hidden', 'false');
      triggers.forEach((t) => t.classList.add('vamtam-mega-menu-open'));
    };
    const close = () => {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      triggers.forEach((t) => t.classList.remove('vamtam-mega-menu-open'));
    };
    // Grace period so the pointer can travel from the nav item to the panel.
    const scheduleClose = () => {
      if (cfg.vamtam_close_on_hover_lost !== 'yes') return;
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(close, 180);
    };

    for (const trigger of triggers) {
      trigger.addEventListener('mouseenter', open);
      trigger.addEventListener('mouseleave', scheduleClose);
      cleanups.push(() => {
        trigger.removeEventListener('mouseenter', open);
        trigger.removeEventListener('mouseleave', scheduleClose);
      });
    }

    // Hover-tracking goes on the panel itself, not the modal: the modal's
    // content box is a full-viewport scrim, so listening there would keep the
    // menu open no matter where the pointer went.
    doc.addEventListener('mouseenter', open);
    doc.addEventListener('mouseleave', scheduleClose);
    // Leaving the scrim entirely (e.g. off the window) closes too.
    modal.addEventListener('mouseleave', scheduleClose);
    modal.querySelector('.dialog-close-button')?.addEventListener('click', (e) => {
      e.preventDefault();
      close();
    });

    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onEscape);

    cleanups.push(() => {
      document.removeEventListener('keydown', onEscape);
      modal.remove();
    });
  }

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Toggle / accordion widgets (the FAQ list).                          *
 * ------------------------------------------------------------------ */
function initToggles(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  for (const title of root.querySelectorAll<HTMLElement>('.elementor-toggle .elementor-tab-title')) {
    // The content is the title's sibling. Matching on the aria-controls id is
    // unreliable here: the exported markup repeats some ids.
    const content = title.nextElementSibling as HTMLElement | null;
    if (!content?.classList.contains('elementor-tab-content')) continue;

    // The export wraps each answer in a *second* .elementor-tab-content nested
    // inside the first. The stylesheet hides every .elementor-tab-content, so
    // revealing only the outer panel would open an empty box.
    const nested = [...content.querySelectorAll<HTMLElement>('.elementor-tab-content')];

    const setOpen = (open: boolean) => {
      title.classList.toggle('elementor-active', open);
      content.classList.toggle('elementor-active', open);
      title.setAttribute('aria-expanded', String(open));
      content.setAttribute('aria-hidden', String(!open));
      // The stylesheet hides tab content outright, so drive display directly.
      content.style.display = open ? 'block' : '';
      for (const inner of nested) inner.style.display = open ? 'block' : '';
    };

    const toggle = (e: Event) => {
      e.preventDefault();
      setOpen(!title.classList.contains('elementor-active'));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') toggle(e);
    };

    setOpen(title.classList.contains('elementor-active'));
    title.addEventListener('click', toggle);
    title.addEventListener('keydown', onKey);
    cleanups.push(() => {
      title.removeEventListener('click', toggle);
      title.removeEventListener('keydown', onKey);
    });
  }

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Post thumbnail aspect ratios.                                       *
 *                                                                     *
 * When a posts widget has an image ratio configured, the stylesheet    *
 * publishes it as `content` on the widget's ::after and reserves the   *
 * box with `padding-bottom: calc(<ratio> * 100%)` — but that only      *
 * works once the image is taken out of flow, which the runtime does by *
 * adding `elementor-has-item-ratio`. Without it the padding stacks     *
 * *below* the image as dead space.                                     *
 * ------------------------------------------------------------------ */
function initPostRatios(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  root.querySelectorAll<HTMLElement>('.elementor-widget-posts').forEach((widget) => {
    // Elementor reads the configured ratio straight off the ::after content.
    const ratio = parseFloat(getComputedStyle(widget, ':after').content.replace(/"/g, ''));
    if (!ratio) return;

    const container = widget.querySelector('.elementor-posts-container');
    if (!container) return;
    container.classList.add('elementor-has-item-ratio');

    // An image proportionally shorter than its box has to fill on height
    // instead of width, or it would leave gaps at the top and bottom.
    container.querySelectorAll('.elementor-post__thumbnail').forEach((thumb) => {
      const img = thumb.querySelector('img');
      if (!img) return;

      const fit = () => {
        if (!img.naturalWidth) return;
        thumb.classList.toggle('elementor-fit-height', img.naturalHeight / img.naturalWidth < ratio);
      };

      if (img.complete) {
        fit();
      } else {
        img.addEventListener('load', fit);
        cleanups.push(() => img.removeEventListener('load', fit));
      }
    });
  });

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Video widget. Elementor serves an empty `<div class="elementor-video">` *
 * placeholder and lets YouTube's iframe API swap in the player, so       *
 * without JS the widget renders as an empty box (the CSS already        *
 * reserves the 16:9 area, so nothing moves when the player appears).    *
 * ------------------------------------------------------------------ */
function youTubeId(url: string): string | null {
  return (
    /[?&]v=([\w-]+)/.exec(url)?.[1] ??
    /youtu\.be\/([\w-]+)/.exec(url)?.[1] ??
    /\/embed\/([\w-]+)/.exec(url)?.[1] ??
    null
  );
}

function initVideos(root: ParentNode): Teardown {
  const cleanups: Teardown[] = [];

  for (const widget of root.querySelectorAll<HTMLElement>('.elementor-widget-video')) {
    const placeholder = widget.querySelector<HTMLElement>('div.elementor-video');
    if (!placeholder) continue;

    const s = settingsOf(widget);
    if (s['video_type'] !== 'youtube') continue;

    const id = youTubeId(String(s['youtube_url'] ?? ''));
    if (!id) continue;

    // Param set and order copied from the player the live site ends up with.
    // `mute` is deliberately not passed: the setting is on in Elementor but
    // YouTube's API does not receive it, so live plays unmuted and so do we.
    const flag = (key: string) => (s[key] === 'yes' ? '1' : '0');
    const params = new URLSearchParams({
      controls: flag('controls'),
      rel: flag('rel'),
      playsinline: flag('play_on_mobile'),
      cc_load_policy: flag('cc_load_policy'),
      autoplay: flag('autoplay'),
      enablejsapi: '1',
      origin: location.origin,
    });
    if (s['start']) params.set('start', String(s['start']));
    if (s['end']) params.set('end', String(s['end']));
    if (s['loop'] === 'yes') {
      params.set('loop', '1');
      params.set('playlist', id);
    }

    const host = s['yt_privacy'] === 'yes' ? 'www.youtube-nocookie.com' : 'www.youtube.com';
    const frame = document.createElement('iframe');
    frame.className = 'elementor-video';
    frame.setAttribute('frameborder', '0');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute(
      'allow',
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
    );
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.title = 'YouTube video player';
    frame.src = `https://${host}/embed/${id}?${params}`;

    placeholder.replaceWith(frame);
    cleanups.push(() => frame.replaceWith(placeholder));
  }

  return () => cleanups.forEach((c) => c());
}

/* ------------------------------------------------------------------ *
 * Back-to-top button.                                                 *
 * ------------------------------------------------------------------ */
function initScrollToTop(): Teardown {
  const btn = document.getElementById('scroll-to-top');
  if (!btn) return () => {};

  const onScroll = () => {
    const show = window.scrollY > 300;
    btn.style.transform = show ? 'translate3d(0, 0, 0)' : 'translate3d(0, 100%, 0)';
  };
  const onClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', onClick);

  return () => {
    window.removeEventListener('scroll', onScroll);
    btn.removeEventListener('click', onClick);
  };
}

/** Wires up every behaviour and returns a single teardown function. */
export function initThemeShim(root: ParentNode): Teardown {
  const cleanups = [
    initAnimations(root),
    initSticky(root),
    initMotionEffects(root),
    initMenus(root),
    initMegaMenus(root),
    initToggles(root),
    initImageCarousel(root),
    initVideos(root),
    initPostRatios(root),
    initScrollToTop(),
  ];
  return () => cleanups.forEach((c) => c());
}
