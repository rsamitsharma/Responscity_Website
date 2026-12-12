import { Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Router } from '@angular/router';
import { MegaMenuName, MegaMenuService } from '../mega-menu/mega-menu.service';
import { isCurrentPage } from '../is-current-page';

interface NavLink {
  label: string;
  url: string;
  /** Desktop only: the mega menu this item opens on hover. */
  megaMenu?: MegaMenuName;
  /** Drawer only: links shown when the item is expanded. */
  children?: NavLink[];
}


// Site header: a floating glass bar. On the home page it starts see-through over the dark hero and
// turns white once the page scrolls; it slides away while scrolling down and returns on the way up.
@Component({
  selector: 'div[data-elementor-id="171"]',
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
  imports: [NgTemplateOutlet],
  host: { '(window:scroll)': 'onScroll()' },
})
export class PageHeader {
  private readonly url = inject(Router).url;
  protected readonly megaMenu = inject(MegaMenuService);

  protected readonly overHero = ['/', '/home'].includes(this.url.split(/[?#]/)[0].replace(/(.)\/$/, '$1'));
  protected readonly scrolled = signal(typeof window !== 'undefined' && window.scrollY > 8);
  protected readonly hidden = signal(false);
  private lastY = 0;

  protected readonly logo = {
    src: '/wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy.png',
    srcset:
      '/wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy.png 470w, /wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy-300x62.png 300w',
  };

  protected readonly desktopLinks: NavLink[] = [
    { label: 'Home', url: '/' },
    { label: 'Solutions', url: '/solutions/', megaMenu: 'solutions' },
    { label: 'Company', url: '/about/', megaMenu: 'company' },
    { label: 'Case studies', url: '/case-studies/' },
    { label: 'Blog', url: '/blog/' },
    { label: 'FAQ', url: '/faq/' },
    { label: 'Brochure', url: '/brochure/' },
  ];

  protected readonly drawerLinks: NavLink[] = [
    { label: 'Home Page', url: '/' },
    {
      label: 'Solutions',
      url: '/solutions/',
      children: [
        { label: 'e-Governance Solutions', url: '/solutions/e_governance/' },
        { label: 'Disaster Management', url: '/solutions/disaster_management/' },
        { label: 'Smart City Solution', url: '/solutions/smart_city/' },
        { label: 'View All', url: '/solutions/' },
        { label: 'Citizen Connect Web Portal', url: '/industries__trashed/citizen_connect_portal/' },
        { label: 'Disaster Management', url: '/industries__trashed/disaster_management/' },
      ],
    },
    {
      label: 'Company',
      url: '/about/',
      children: [
        { label: 'About', url: '/about/' },
        { label: 'Team', url: '/team/' },
        { label: 'Careers', url: '/careers/' },
        { label: 'Partners & Certifications', url: '/partnerships/' },
        { label: 'Partners & Clients', url: '/reviews-awards/' },
        { label: 'Why us', url: '/why-us/' },
      ],
    },
    { label: 'Case studies', url: '/case-studies/' },
    { label: 'Blog', url: '/blog/' },
    { label: 'FAQ', url: '/faq/' },
    { label: 'Brochure', url: '/brochure/' },
    { label: 'Contact', url: '/#contact' },
  ];

  protected readonly drawerOpen = signal(false);
  /** Labels of the drawer items whose sub-menu is expanded. */
  protected readonly expanded = signal<readonly string[]>([]);

  protected onScroll(): void {
    const y = Math.max(window.scrollY, 0);
    this.scrolled.set(y > 8);
    if (Math.abs(y - this.lastY) < 6) return;
    const menuOpen = this.megaMenu.active() !== null || this.drawerOpen();
    this.hidden.set(y > this.lastY && y > 240 && !menuOpen);
    this.lastY = y;
  }

  // See-through look: only at the top of the home page with nothing open.
  protected glass(): boolean {
    return this.overHero && !this.scrolled() && !this.megaMenu.active() && !this.drawerOpen();
  }

  protected isCurrent(link: NavLink): boolean {
    return isCurrentPage(link.url, this.url);
  }

  protected toggleDrawer(): void {
    this.drawerOpen.update((open) => !open);
  }

  /** In the drawer a parent item expands its sub-menu instead of navigating. */
  protected toggleSubmenu(event: Event, link: NavLink): void {
    event.preventDefault();
    this.expanded.update((open) =>
      open.includes(link.label) ? open.filter((l) => l !== link.label) : [...open, link.label],
    );
  }
}
