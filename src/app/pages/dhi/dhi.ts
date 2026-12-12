import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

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
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class Dhi extends ElementorPage {
  protected readonly themeId = 'dhi';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Banks & Insurance', url: '/tag/banks-insurance/' }];

  protected readonly stats = [
    { value: '35,000+', label: 'Homes tagged with a unique QR/NFC DHI code' },
    { value: '100%', label: 'Of complaints digital, with real-time status updates' },
    { value: '3x', label: 'Faster resolution than the earlier manual system' },
    { value: '24x7', label: 'Access for citizens and officers on web and mobile' },
  ];

  /** The three tiers of the solution, each with a stroke icon (24 × 24 paths). */
  protected readonly tiers = [
    {
      title: 'Digital House Identification (DHI)',
      text: 'Each property was tagged with a QR/NFC code, creating a digital gateway to lodge complaints instantly.',
      // A QR code
      icon: [
        'M4 4h6v6H4z',
        'M14 4h6v6h-6z',
        'M4 14h6v6H4z',
        'M14 14h2v2h-2z',
        'M18 14h2',
        'M14 20h2',
        'M18 18h2v2',
      ],
    },
    {
      title: 'Online Complaint Management System (CMS)',
      text:
        'A web portal for citizens and a dashboard for officers, with real-time updates, auto-assignment of issues, ' +
        'performance ratings and built-in communication tools.',
      // A monitor with a chart
      icon: ['M3 4h18v12H3z', 'M8 20h8', 'M12 16v4', 'M7 12l3-3 3 2 4-4'],
    },
    {
      title: 'On-duty officer app',
      text:
        'A mobile app that lets officers manage complaints on the go: mark locations, upload images and close tasks ' +
        'with location-based validation.',
      // A phone with a map pin
      icon: [
        'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z',
        'M12 14s-3-2.6-3-4.5a3 3 0 0 1 6 0c0 1.9-3 4.5-3 4.5z',
        'M11 18h2',
      ],
    },
  ];

  protected readonly impacts = [
    {
      icon: 'one-tap-access',
      title: 'One-tap access to services',
      text: 'Citizens lodge a complaint with a single scan, with no forms and no queues.',
    },
    {
      icon: 'real-time-communication',
      title: 'Real-time communication',
      text: 'Officers and citizens can communicate directly for better clarity and faster closure.',
    },
    {
      icon: 'performance-accountability',
      title: 'Performance and accountability',
      text: 'Officers are rated based on speed and citizen feedback, encouraging a more responsive administration.',
    },
  ];

  protected readonly results = [
    'Citizens now have instant, transparent access to services.',
    'Offline complaints are a thing of the past: everything is traceable and automated.',
    'Officer efficiency and accountability have improved drastically.',
    'Citizen satisfaction is up, building stronger trust in local governance.',
  ];

  protected readonly technologies = ['JavaScript', 'TypeScript', 'ASP.NET', 'Angular'];
}
