import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChildren } from '@angular/core';
import { Reveal } from '../../../shared/reveal';

interface Platform {
  key: string;
  tab: string;
  badge: string;
  title: string;
  text: string;
  features: string[];
  url: string;
  image: { src: string; width: number; height: number; fit: 'contain' | 'cover' | 'screen' };
}

// "Our platforms": a tab switcher that moves to the next platform on its own (progress line on
// the active tab) until the visitor picks one. It pauses while hovered or off screen.
@Component({
  selector: 'app-home-platforms',
  templateUrl: './platforms.html',
  styleUrl: './platforms.scss',
  imports: [Reveal],
  host: {
    '[class.is-auto]': 'auto()',
    '[class.is-visible]': 'visible()',
  },
})
export class PlatformsSection {
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected readonly active = signal(0);
  protected readonly auto = signal(true);
  protected readonly visible = signal(false);

  protected readonly platforms: Platform[] = [
    {
      key: 'app',
      tab: 'Citizen Connect App',
      badge: 'Civic engagement platform',
      title: 'Citizen Connect App',
      text: 'An intuitive mobile app that bridges the gap between people and their local authorities.',
      features: [
        'Real-time integration with civic departments',
        'Geo-tagged complaint logging and service tracking',
        'Push notifications for updates and surveys',
        'Multilingual interface',
      ],
      url: '/industries__trashed/citizen_connect_mobile/',
      image: { src: '/wp-content/uploads/2023/03/Device-14PM.png', width: 431, height: 883, fit: 'contain' },
    },
    {
      key: 'portal',
      tab: 'Citizen Connect Portal',
      badge: 'Public access gateway',
      title: 'Citizen Connect Portal',
      text: 'A unified online portal where citizens can reach essential civic services in one place.',
      features: [
        'Register complaints and follow them to resolution',
        'Pay property tax online',
        'Raise service requests and share feedback',
        'Take part in polls, sewage and utility surveys',
      ],
      url: '/industries__trashed/citizen_connect_portal/',
      image: { src: '/wp-content/uploads/2023/03/laptop.png', width: 2548, height: 1421, fit: 'contain' },
    },
    {
      key: 'disaster',
      tab: 'Disaster Management',
      badge: 'Urban resilience',
      title: 'Disaster Management System',
      text: 'Built to strengthen urban resilience and save lives during crises, from early warning to recovery.',
      features: [
        'IoT early warning on rivers and bridges',
        'Real-time alerts for citizens and authorities',
        'Inter-agency coordination and incident tracking',
        'Post-disaster analytics and recovery',
      ],
      url: '/solutions/disaster_management/',
      image: { src: '/images/home/flood-sensor.jpg', width: 900, height: 1146, fit: 'cover' },
    },
    {
      key: 'dcc',
      tab: 'Disaster Command Center',
      badge: 'Industrial safety',
      title: 'Disaster Command Center',
      text: 'A live command dashboard that tracks industrial incidents and coordinates the response, from the first alarm to the all-clear.',
      features: [
        'Live map of factories, emergency bases and vehicles',
        'Emergency QR codes on every site',
        'L0–L4 escalation with instant alerts',
        'GPS-tracked vehicle dispatch',
      ],
      url: '/solutions/dcc/',
      image: { src: '/images/dcc/dashboard.jpg', width: 1440, height: 900, fit: 'screen' },
    },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.auto.set(false);
        return;
      }
      const observer = new IntersectionObserver(([entry]) => this.visible.set(entry.isIntersecting), {
        threshold: 0.35,
      });
      observer.observe(host);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected select(index: number): void {
    this.active.set(index);
    this.auto.set(false);
  }

  // Called when the active tab's progress line fills up.
  protected advance(): void {
    if (this.auto()) this.active.update((i) => (i + 1) % this.platforms.length);
  }

  protected onKey(event: KeyboardEvent): void {
    const count = this.platforms.length;
    const current = this.active();
    const next =
      event.key === 'ArrowRight' ? (current + 1) % count
      : event.key === 'ArrowLeft' ? (current - 1 + count) % count
      : event.key === 'Home' ? 0
      : event.key === 'End' ? count - 1
      : -1;
    if (next < 0) return;
    event.preventDefault();
    this.select(next);
    this.tabs()[next]?.nativeElement.focus();
  }
}
