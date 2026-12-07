import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { ScrollMotion } from '../../shared/scroll-motion';

/**
 * The Digital House Identification case study (WordPress post 2736 on the
 * single-post template 6593), linked from Industry Focus in the Solutions
 * mega-menu and from the case-study grids.
 */
@Component({
  selector: 'app-dhi',
  templateUrl: './dhi.html',
  styleUrl: './dhi.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, ScrollMotion],
})
export class Dhi extends ElementorPage {
  protected readonly themeId = 'dhi';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Banks & Insurance', url: '/tag/banks-insurance/' }];

  protected readonly stats = [
    { value: '35,000', unit: '+', label: 'homes tagged with unique QR/NFC DHI codes' },
    { value: '100%', label: 'digital complaints with real-time status updates' },
    { value: '3x', label: 'Faster resolution time compared to earlier manual systems' },
    { value: '24x7', label: 'Access for citizens and officers through web & mobile platforms' },
  ];

  protected readonly tiers = [
    {
      title: 'Digital House Identification (DHI):',
      text: 'Each property was tagged with a QR/NFC code, creating a digital gateway to lodge complaints instantly.',
    },
    {
      title: 'Online Complaint Management System (CMS):',
      text:
        'A web portal for citizens and a dashboard for officers, offering real-time updates, auto-assignment of ' +
        'issues, performance ratings, and built-in communication tools.',
    },
    {
      title: 'On-Duty Officer App:',
      text:
        'A mobile application that allows officers to manage complaints on the go—mark locations, upload images, ' +
        'and complete tasks with location-based validation.',
    },
  ];

  protected readonly impacts = [
    {
      icon: 'one-tap-access',
      title: 'One-Tap Access to Services',
      text: 'Citizens lodge complaints easily with just a scan—no need for forms or queues.',
    },
    {
      icon: 'real-time-communication',
      title: 'Real-Time Communication',
      text: 'Officers and citizens can communicate directly for better clarity and faster closure.',
    },
    {
      icon: 'performance-accountability',
      title: 'Performance & Accountability',
      text: 'Officers are rated based on speed and citizen feedback, encouraging a more responsive administration.',
    },
  ];

  /** Results, in two columns. */
  protected readonly results = [
    [
      'Citizens now enjoy instant, transparent access to services',
      'Offline complaints are a thing of the past—everything is traceable and automated',
      'Officer efficiency and accountability have improved drastically',
    ],
    [
      'Overall citizen satisfaction has increased, building stronger trust in local governance',
      'Silvassa became India’s first city to implement NFC & QR tags on every residential property for civic services',
    ],
  ];

  protected readonly technologies = ['JavaScript', 'TypeScript', 'ASP.NET', 'Angular'];
}
