import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { isCurrentPage } from '../is-current-page';
import { VisitorCount } from '../visitor-count';

interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

interface Social {
  label: string;
  url: string;
  // A 24x24 icon path.
  icon: string;
}

interface Certification {
  label: string;
  code: string;
  logo: string;
  certificateUrl: string;
}

// Site footer, hosted on the `<div data-elementor-id="1273">` each page template has.
@Component({
  selector: 'div[data-elementor-id="1273"]',
  imports: [DecimalPipe],
  templateUrl: './page-footer.html',
  styleUrl: './page-footer.scss',
})
export class PageFooter {
  private readonly url = inject(Router).url;

  protected readonly year = new Date().getFullYear();

  // Total website visits; hidden until loaded or if the API is unreachable.
  protected readonly visitors = inject(VisitorCount).total;

  protected readonly email: FooterLink = { label: 'hello@responscity.com', url: 'mailto:hello@responscity.com' };

  protected readonly phones: FooterLink[] = [
    { label: 'T: +91 261 2513991', url: 'tel:+912612513991' },
    { label: 'M: +91 992 532 2426', url: 'tel:+919925322426' },
  ];

  protected readonly careers: FooterLink[] = [
    { label: 'Careers at Responscity', url: '/careers/' },
    { label: 'Open positions', url: 'https://www.linkedin.com/company/responscitysystems/jobs/', external: true },
  ];

  protected readonly columns: FooterColumn[] = [
    {
      heading: 'Solutions',
      links: [
        { label: 'Smart City Management', url: '/solutions/smart_city/' },
        { label: 'Disaster Management', url: '/solutions/disaster_management/' },
        { label: 'e-Governance Solutions', url: '/solutions/e_governance/' },
        { label: 'IoT Disaster Devices', url: '/solutions/iotased_disaster_management/' },
        { label: 'Disaster Command Center', url: '/solutions/dcc/' },
        { label: 'Citizen Connect Portal', url: '/industries__trashed/citizen_connect_portal/' },
        { label: 'Kudo Tournament Management', url: '/solutions/kudo/' },
        { label: 'Gym & Fitness Clubs', url: '/solutions/fitness/' },
        { label: 'Industrial Waste Management', url: '/solutions/iwaste/' },
        { label: 'Martial Arts Academies', url: '/solutions/martial-arts/' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About us', url: '/about/' },
        { label: 'Why us', url: '/why-us/' },
        { label: 'Team', url: '/team/' },
        { label: 'Careers', url: '/careers/' },
        { label: 'Partners & Certifications', url: '/partnerships/' },
        { label: 'Partners & Clients', url: '/reviews-awards/' },
      ],
    },
    {
      heading: 'Resources',
      links: [
        { label: 'Blog', url: '/blog/' },
        { label: 'Case studies', url: '/case-studies/' },
        { label: 'FAQ', url: '/faq/' },
        { label: 'Brochure', url: '/brochure/' },
        { label: 'Contact us', url: '/#contact' },
        { label: 'Privacy Policy', url: '/privacy-policy/' },
      ],
    },
  ];

  protected readonly socials: Social[] = [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/responscitysystems/',
      icon:
        'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05' +
        'c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13z' +
        'M7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45' +
        'c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
    },
    {
      label: 'X (Twitter)',
      url: 'https://x.com/responscity/status/1804083468617355394',
      icon: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z',
    },
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/Responscity/',
      icon:
        'M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41' +
        'c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24' +
        'C19.61 23.08 24 18.09 24 12.07z',
    },
    {
      label: 'YouTube',
      url: 'https://www.youtube.com/channel/UC21Kaykuv5ShRbjw61m1JGQ',
      icon:
        'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19' +
        'C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14' +
        'C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
    },
  ];

  protected readonly certifications: Certification[] = [
    {
      label: 'ISO 9001:2015 Certified',
      code: '3050260113123Q',
      logo: '/images/certifications/iso-9001-2015.png',
      certificateUrl: '/RSPL_ISO_9001_2015.jpeg',
    },
    {
      label: 'ISO/IEC 27001:2022 Certified',
      code: '3050260113124IS',
      logo: '/images/certifications/iso-27001-2022.png',
      certificateUrl: '/RSPL_ISO_IEC_27001_2022.jpeg',
    },
  ];

  protected isCurrent(link: FooterLink): boolean {
    return isCurrentPage(link.url, this.url);
  }

  protected toTop(): void {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
