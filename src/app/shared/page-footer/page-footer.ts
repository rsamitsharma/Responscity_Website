import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { isCurrentPage } from '../is-current-page';

interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  modifier: string;
  links: FooterLink[];
}

/**
 * The site footer, shared by every page except home (which has its own).
 *
 * Hosted on the `<div data-elementor-id="1273">` each page template already has.
 */
@Component({
  selector: 'div[data-elementor-id="1273"]',
  templateUrl: './page-footer.html',
  styleUrl: './page-footer.scss',
})
export class PageFooter {
  private readonly url = inject(Router).url;

  protected readonly year = new Date().getFullYear();

  protected readonly contacts: FooterLink[] = [
    { label: 'hello@responscity.com', url: 'mailto:hello@responscity.com' },
    { label: 'T: +91 261 2513991', url: 'tel:+912612513991' },
    { label: 'M: +91 992 532 2426', url: 'tel:+919925322426' },
  ];

  protected readonly columns: FooterColumn[] = [
    {
      heading: 'Solutions',
      modifier: 'solutions',
      links: [
        { label: 'Smart City Solution', url: '/solutions/smart_city/' },
        { label: 'IoT-Based Disaster Management Devices', url: '/solutions/iotased_disaster_management/' },
      ],
    },
    {
      heading: 'Company',
      modifier: 'company',
      links: [
        { label: 'About us', url: '/about/' },
        { label: 'Team', url: '/team/' },
        { label: 'Partners & Certifications', url: '/partnerships/' },
        { label: 'Partners & Clients', url: '/reviews-awards/' },
      ],
    },
    {
      heading: 'Resources',
      modifier: 'resources',
      links: [
        { label: 'Blog', url: '/blog/' },
        { label: 'Case studies', url: '/case-studies/' },
        { label: 'FAQ', url: '/faq/' },
      ],
    },
  ];

  protected readonly joinLinks: FooterLink[] = [
    { label: 'Careers', url: '/careers/' },
    {
      label: 'Open Positions',
      url: 'https://www.linkedin.com/company/7941886/admin/posted-jobs/open/',
      external: true,
    },
  ];

  protected readonly socials = [
    {
      label: 'Linkedin',
      icon: 'fab fa-linkedin',
      url: 'https://www.linkedin.com/company/responscitysystems/?viewAsMember=true',
    },
    { label: 'Twitter', icon: 'fab fa-twitter', url: 'https://x.com/responscity/status/1804083468617355394' },
    { label: 'Facebook', icon: 'fab fa-facebook', url: 'https://www.facebook.com/Responscity/' },
    { label: 'Youtube', icon: 'fab fa-youtube', url: 'https://www.youtube.com/channel/UC21Kaykuv5ShRbjw61m1JGQ' },
  ];

  protected isCurrent(link: FooterLink): boolean {
    return isCurrentPage(link.url, this.url);
  }
}
