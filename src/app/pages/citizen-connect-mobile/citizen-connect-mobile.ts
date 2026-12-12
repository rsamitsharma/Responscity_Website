import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CountUp } from '../../shared/count-up';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Reveal } from '../../shared/reveal';

/**
 * The Citizen Connect Mobile App page (WordPress page 7177), reached from
 * "Citizen Connect Mobile App" under Services in the Solutions mega-menu.
 * Distinct from the case study of the same name at `/citizen_connect` (post
 * 2733), which covers the same product in the case-study template.
 */
@Component({
  selector: 'app-citizen-connect-mobile',
  templateUrl: './citizen-connect-mobile.html',
  styleUrl: './citizen-connect-mobile.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CountUp, CtaBand, Reveal],
})
export class CitizenConnectMobile extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_mobile';

  /** What the app offers. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly features = [
    {
      title: 'Real-time integration with civic departments',
      icon: [
        'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71',
        'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
      ],
    },
    {
      title: 'Push notifications for updates and surveys',
      icon: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.94 1.94 0 0 0 3.4 0'],
    },
    {
      title: 'Multilingual interface',
      icon: ['M5 8l6 6', 'M4 14l6-6 2-3', 'M2 5h12', 'M7 2h1', 'M22 22l-5-10-5 10', 'M14 18h6'],
    },
    {
      title: 'Geo-tagged complaint logging and service tracking',
      icon: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    },
  ];

  protected readonly stats = [
    { value: '85%', label: 'Hours delivered back to the business' },
    { value: '30%', label: 'Increased tax compliance, through app-based access' },
    { value: '50,000+', label: 'Success rate of bot case completion' },
    { value: '60%', label: 'Reduction in physical visits to municipal offices' },
  ];

  protected readonly results = [
    'Created a structured digital registry of households through DHI tagging.',
    'Enabled real-time geo-tracking of field officers for on-ground accountability.',
    'Boosted civic participation with multilingual access across all demographics.',
    'Eliminated paper-based workflows, leading to fully digitized municipal processes.',
    'Increased paid service usage through seamless in-app request and payment features.',
    'Generated actionable insights from citizen behavior to drive smarter city planning.',
  ];
}
