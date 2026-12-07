import { Component, ElementRef, viewChildren } from '@angular/core';

interface Platform {
  key: string;
  /** Label of the jump link above the panels. */
  pill: string;
  badge: string;
  title: string;
  text: string;
  url: string;
}

/**
 * "Purpose-Built Platforms": three panels that pin one after another as the
 * page scrolls (tablet and desktop), so each slides up over the last. The pills
 * above them scroll to the point where the chosen panel is the one on top.
 */
@Component({
  selector: 'app-home-platforms',
  templateUrl: './platforms.html',
  styleUrl: './platforms.scss',
})
export class PlatformsSection {
  private readonly panels = viewChildren<ElementRef<HTMLElement>>('panel');

  protected readonly platforms: Platform[] = [
    {
      key: 'app',
      pill: 'Citizen Connect Mobile App',
      badge: 'Civic Engagement Platform',
      title: 'Citizen Connect App',
      text: 'Intuitive mobile app that bridges the gap between people and local authorities.',
      url: '/citizen_connect',
    },
    {
      key: 'portal',
      pill: 'Citizen Connect Web',
      badge: 'Public Access Gateway',
      title: 'Citizen Connect Portal',
      text: 'A unified online portal for citizens to access essential civic services',
      url: '/dhi',
    },
    {
      key: 'disaster',
      pill: 'Disaster Management System',
      badge: 'Industries we serve',
      title: 'Disasters Management',
      text: 'built to strengthen urban resilience and save lives during crises.',
      url: '/disaster_management',
    },
  ];

  protected show(event: Event, index: number): void {
    const panel = this.panels()[index]?.nativeElement;
    if (!panel) return;
    event.preventDefault();


    const stickyTop = parseFloat(getComputedStyle(panel).top) || 0;
    panel.style.position = 'static';
    const pageTop = panel.getBoundingClientRect().top + window.scrollY;
    panel.style.position = '';

    window.scrollTo({ top: pageTop - stickyTop, behavior: 'smooth' });
  }
}
