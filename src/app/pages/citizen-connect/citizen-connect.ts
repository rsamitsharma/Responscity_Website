import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { ScrollMotion } from '../../shared/scroll-motion';

/**
 * The Citizen Connect Mobile App case study (WordPress post 2733, rendered by
 * the single-post template 6593), reached from the "Gaining Efficiency" card on
 * Solutions.
 */
@Component({
  selector: 'app-citizen-connect',
  templateUrl: './citizen-connect.html',
  styleUrl: './citizen-connect.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, ScrollMotion],
})
export class CitizenConnect extends ElementorPage {
  protected readonly themeId = 'citizen_connect';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Education', url: '/tag/education/' }];

  protected readonly stats = [
    { value: '85%', label: 'Hours delivered back to the business' },
    { value: '30%', label: 'Increased tax compliance, through app-based access' },
    { value: '50,000+', label: 'Success rate of bot case completion' },
    { value: '60%', label: 'Reduction in physical visits to municipal offices' },
  ];

  protected readonly features = [
    'Real-time integration with civic departments',
    'Push notifications for updates and surveys',
    'Multilingual interface',
    'Geo-tagged complaint logging and service tracking',
  ];

  protected readonly impacts = [
    {
      icon: 'citizen-empowerment',
      title: 'Citizen Empowerment',
      text: 'People now have full control over service requests, tax payments, and civic communication.',
    },
    {
      icon: 'operational-transparency',
      title: 'Operational Transparency',
      text: 'Each action is timestamped, location-based, and trackable by both citizens and authorities.',
    },
    {
      icon: 'civic-participation',
      title: 'Higher Civic Participation',
      text: 'The Poll & Survey module has significantly increased community input in planning decisions.',
    },
  ];

  /** Two columns; only the very last result shows its check mark, as on the live site. */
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

  protected readonly technologies = ['JavaScript', 'TypeScript', 'ASP.NET', 'Angular', 'Ionic'];
}
