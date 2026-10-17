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


@Component({
  selector: 'div[data-elementor-id="171"]',
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
  imports: [NgTemplateOutlet],
})
export class PageHeader {
  private readonly url = inject(Router).url;
  protected readonly megaMenu = inject(MegaMenuService);

  protected readonly logo = {
    src: '/wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy.png',
    srcset:
      '/wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy.png 470w, /wp-content/uploads/2025/07/cropped-Layer_x0020_1-Copy-300x62.png 300w',
  };

  protected readonly phone = { label: '+91 992 532 2426', href: 'tel:+919925322426' };

  protected readonly desktopLinks: NavLink[] = [
    { label: 'Home', url: '/' },
    { label: 'Solutions', url: '/solutions/', megaMenu: 'solutions' },
    { label: 'Company', url: '/about/', megaMenu: 'company' },
    { label: 'Case studies', url: '/case-studies/' },
    { label: 'Blog', url: '/blog/' },
    { label: 'FAQ', url: '/faq/' },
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
    { label: 'Contact', url: '/contact/' },
  ];

  protected readonly drawerOpen = signal(false);
  /** Labels of the drawer items whose sub-menu is expanded. */
  protected readonly expanded = signal<readonly string[]>([]);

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
