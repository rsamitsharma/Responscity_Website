import { Component, DestroyRef, inject } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { MegaMenuService } from './mega-menu.service';

interface MenuLink {
  label: string;
  url: string;
}

/** The Company and Solutions mega menus that drop down from the site header. */
@Component({
  selector: 'app-mega-menu',
  templateUrl: './mega-menu.html',
  styleUrl: './mega-menu.scss',
  host: { '(document:keydown.escape)': 'menu.close()' },
})
export class MegaMenu {
  protected readonly menu = inject(MegaMenuService);

  protected readonly companyLinks: MenuLink[] = [
    { label: 'About us', url: '/about/' },
    { label: 'Why us', url: '/why-us/' },
    { label: 'Team', url: '/team/' },
    { label: 'Careers', url: '/careers/' },
    { label: 'Partners & Clients', url: '/reviews-awards/' },
    { label: 'Partners & Certifications', url: '/partnerships/' },
  ];

  protected readonly partners = [
    { name: 'AWS', icon: 'aws' },
    { name: 'Google Cloud', icon: 'google-cloud' },
    { name: 'Microsoft', icon: 'microsoft' },
    { name: 'Salesforce', icon: 'salesforce' },
  ];

  protected readonly services: MenuLink[] = [
    { label: 'Disaster Management', url: '/solutions/disaster_management/' },
    { label: 'e-Governance Solutions', url: '/solutions/e_governance/' },
    { label: 'Citizen Connect Web Portal', url: '/industries__trashed/citizen_connect_portal/' },
    { label: 'Citizen Connect Mobile App', url: '/industries__trashed/citizen_connect_mobile/' },
  ];

  protected readonly challenges = [
    {
      label: 'Digital Transformation',
      icon: 'fab fa-digital-ocean',
      url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
    },
    { label: 'Automation', icon: 'fab fa-autoprefixer', url: '/industries__trashed/disaster_management/' },
    { label: 'Gaining Efficiency', icon: 'fas fa-chart-line', url: '/citizen_connect/' },
  ];

  protected readonly industryLinks: MenuLink[] = [
    {
      label: 'How Digital House Identification (DHI) is Transforming Urban Governance',
      url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
    },
    { label: 'Disaster Management System', url: '/disaster_management/' },
    { label: 'Digital House Identification', url: '/dhi/' },
  ];

  constructor() {
    const sub = inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) this.menu.close();
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}
