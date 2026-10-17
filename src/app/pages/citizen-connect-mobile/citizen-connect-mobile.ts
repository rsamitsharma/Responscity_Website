import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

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
  imports: [PageHeader, PageFooter],
})
export class CitizenConnectMobile extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_mobile';

  protected readonly features = [
    'Real-time integration with civic departments',
    'Push notifications for updates and surveys',
    'Multilingual interface',
    'Geo-tagged complaint logging and service tracking',
  ];

  /** Results, in two columns. */
  protected readonly results = [
    [
      'Created a structured digital registry of households through DHI tagging.',
      'Enabled real-time geo-tracking of field officers for on-ground accountability.',
      'Boosted civic participation with multilingual access across all demographics.',
    ],
    [
      'Eliminated paper-based workflows, leading to fully digitized municipal processes.',
      'Increased paid service usage through seamless in-app request and payment features.',
      'Generated actionable insights from citizen behavior to drive smarter city planning.',
    ],
  ];

  protected readonly stats = [
    { value: '85%', label: 'Hours delivered back to the business' },
    { value: '30%', label: 'Increased tax compliance, through app-based access' },
    { value: '50,000+', label: 'Success rate of bot case completion' },
    { value: '60%', label: 'Reduction in physical visits to municipal offices' },
  ];
}
