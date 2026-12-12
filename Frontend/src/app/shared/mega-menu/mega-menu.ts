import { Component, DestroyRef, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NavigationStart, Router } from '@angular/router';
import { MegaMenuService } from './mega-menu.service';

/** Line icons on a 24×24 grid, stroked in currentColor. */
const ICONS = {
  shieldAlert: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M12 8v4', 'M12 16h.01'],
  siren: [
    'M7 18v-6a5 5 0 1 1 10 0v6',
    'M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z',
    'M21 12h1',
    'M18.5 4.5 18 5',
    'M2 12h1',
    'M12 2v1',
    'M4.93 4.93l.71.71',
    'M12 12v6',
  ],
  landmark: ['M3 22h18', 'M6 18v-7', 'M10 18v-7', 'M14 18v-7', 'M18 18v-7', 'M12 2l8 5H4z'],
  monitor: ['M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M8 21h8', 'M12 17v4'],
  smartphone: ['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M12 18h.01'],
  trophy: [
    'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
    'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
    'M4 22h16',
    'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
    'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
    'M18 2H6v7a6 6 0 0 0 12 0V2z',
  ],
  dumbbell: ['M7.5 12h9', 'M5 7h2.5v10H5z', 'M2.5 9.5H5v5H2.5z', 'M16.5 7H19v10h-2.5z', 'M19 9.5h2.5v5H19z'],
  recycle: [
    'M7 19H4.82a1.83 1.83 0 0 1-1.57-.88 1.79 1.79 0 0 1 0-1.78L7.2 9.5',
    'M11 19h8.2a1.83 1.83 0 0 0 1.56-.89 1.78 1.78 0 0 0 0-1.78l-1.23-2.12',
    'M14 16l-3 3 3 3',
    'M8.29 13.6 7.2 9.5l-4.1 1.1',
    'M9.34 5.81l1.1-1.89A1.83 1.83 0 0 1 11.99 3a1.78 1.78 0 0 1 1.54.89l3.94 6.84',
    'M13.38 9.63l4.1 1.1 1.09-4.1',
  ],
  // A martial arts belt: the band, the knot and its two tails.
  belt: ['M2 9h8', 'M14 9h8', 'M2 13h8', 'M14 13h8', 'M2 9v4', 'M22 9v4', 'M10 8h4v6h-4z', 'M10.5 14 9 21', 'M13.5 14l1.5 7'],
  grid: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'],
  refresh: [
    'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8',
    'M21 3v5h-5',
    'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16',
    'M8 16H3v5',
  ],
  cpu: [
    'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    'M9 9h6v6H9z',
    'M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3',
  ],
  trendingUp: ['M22 7l-8.5 8.5-5-5L2 17', 'M16 7h6v6'],
  building: [
    'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z',
    'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2',
    'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2',
    'M10 6h4M10 10h4M10 14h4M10 18h4',
  ],
  target: [
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
    'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
    'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  ],
  users: [
    'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
    'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    'M23 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  briefcase: [
    'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
    'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
  ],
  star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'],
  award: ['M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12z', 'M15.48 12.89L17 22l-5-3-5 3 1.52-9.11'],
} satisfies Record<string, string[]>;

interface MenuLink {
  label: string;
  url: string;
}

interface MenuItem extends MenuLink {
  /** One-line description under the label. */
  text: string;
  icon: readonly string[];
  /** The "see everything" entry at the end of a list. */
  all?: boolean;
}

/** The Company and Solutions mega menus that drop down from the site header. */
@Component({
  selector: 'app-mega-menu',
  templateUrl: './mega-menu.html',
  styleUrl: './mega-menu.scss',
  imports: [NgTemplateOutlet],
  host: { '(document:keydown.escape)': 'menu.close()' },
})
export class MegaMenu {
  protected readonly menu = inject(MegaMenuService);

  /* ---- Solutions ------------------------------------------------------------------ */

  protected readonly services: MenuItem[] = [
    {
      label: 'Disaster Management',
      text: 'Early warning, alerts and coordinated emergency response.',
      url: '/solutions/disaster_management/',
      icon: ICONS.shieldAlert,
    },
    {
      label: 'Disaster Command Center',
      text: 'Live command, alerts and escalation for industrial emergencies.',
      url: '/solutions/dcc/',
      icon: ICONS.siren,
    },
    {
      label: 'e-Governance Solutions',
      text: 'Digital platforms for transparent, efficient public services.',
      url: '/solutions/e_governance/',
      icon: ICONS.landmark,
    },
    {
      label: 'Citizen Connect Web Portal',
      text: 'Complaints, updates and civic services on the web.',
      url: '/industries__trashed/citizen_connect_portal/',
      icon: ICONS.monitor,
    },
    {
      label: 'Citizen Connect Mobile App',
      text: 'Local services and alerts in every resident’s pocket.',
      url: '/industries__trashed/citizen_connect_mobile/',
      icon: ICONS.smartphone,
    },
    {
      label: 'Kudo Tournament Management',
      text: 'Registration, draws, live scoring and results in one system.',
      url: '/solutions/kudo/',
      icon: ICONS.trophy,
    },
    {
      label: 'Gym & Fitness Club Management',
      text: 'Member apps, websites and management systems for gyms and sports clubs.',
      url: '/solutions/fitness/',
      icon: ICONS.dumbbell,
    },
    {
      label: 'Industrial Waste Management',
      text: 'Pickups, the plant gate, fuel, power and billing in one ERP.',
      url: '/solutions/iwaste/',
      icon: ICONS.recycle,
    },
    {
      label: 'Martial Arts Academy Management',
      text: 'Centres, classes, belts, attendance and fees for academies.',
      url: '/solutions/martial-arts/',
      icon: ICONS.belt,
    },
    {
      label: 'All solutions',
      text: 'Browse our full portfolio of platforms and products.',
      url: '/solutions/',
      icon: ICONS.grid,
      all: true,
    },
  ];

  protected readonly challenges = [
    {
      label: 'Digital Transformation',
      url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
      icon: ICONS.refresh,
    },
    { label: 'Automation', url: '/industries__trashed/disaster_management/', icon: ICONS.cpu },
    { label: 'Gaining Efficiency', url: '/citizen_connect/', icon: ICONS.trendingUp },
  ];

  protected readonly featured = {
    tag: 'Featured story',
    label: 'How Digital House Identification (DHI) is Transforming Urban Governance',
    url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
    image: '/images/home/cs-silvassa.jpg',
  };

  protected readonly industryLinks: MenuLink[] = [
    { label: 'Disaster Management System', url: '/disaster_management/' },
    { label: 'Digital House Identification', url: '/dhi/' },
    { label: 'Disaster Command Center', url: '/case-studies/disaster-command-center/' },
    { label: 'Kudo Championships', url: '/case-studies/kudo-championships/' },
    { label: 'Athletica Fitness', url: '/case-studies/athletica-fitness/' },
    { label: 'Spartan Martial Arts Academy', url: '/case-studies/spartan-martial-arts/' },
    { label: 'iWaste Waste to Energy', url: '/case-studies/iwaste-waste-to-energy/' },
  ];

  /* ---- Company -------------------------------------------------------------------- */

  protected readonly stats = [
    { value: '50+', label: 'Cities empowered' },
    { value: '10+', label: 'Years of expertise' },
  ];

  protected readonly companyLinks: MenuItem[] = [
    { label: 'About us', text: 'Who we are and what drives us.', url: '/about/', icon: ICONS.building },
    { label: 'Why us', text: 'What sets our work apart.', url: '/why-us/', icon: ICONS.target },
    { label: 'Team', text: 'The people behind the platforms.', url: '/team/', icon: ICONS.users },
    { label: 'Careers', text: 'Build civic technology with us.', url: '/careers/', icon: ICONS.briefcase },
    {
      label: 'Partners & Clients',
      text: 'Reviews, awards and the clients we serve.',
      url: '/reviews-awards/',
      icon: ICONS.star,
    },
    {
      label: 'Partners & Certifications',
      text: 'Our technology partners and credentials.',
      url: '/partnerships/',
      icon: ICONS.award,
    },
  ];

  protected readonly partners = [
    { name: 'AWS', icon: 'aws' },
    { name: 'Google Cloud', icon: 'google-cloud' },
    { name: 'Microsoft', icon: 'microsoft' },
    { name: 'Salesforce', icon: 'salesforce' },
  ];

  constructor() {
    const sub = inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) this.menu.close();
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}
