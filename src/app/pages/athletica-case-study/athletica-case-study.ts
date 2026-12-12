import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The Athletica Fitness case study (route /case-studies/athletica-fitness/): the gym management
 * system (2018, see the About page), the website athletica.fitness and the member app. Website
 * figures were counted on the live site and app features come from its store listings
 * (December 2026), as on the service page, /solutions/fitness/. The club photos are Athletica's
 * own, from athletica.fitness; the app screen shows a demo account.
 */
@Component({
  selector: 'app-athletica-case-study',
  templateUrl: './athletica-case-study.html',
  styleUrl: './athletica-case-study.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class AthleticaCaseStudy extends ElementorPage {
  protected readonly themeId = 'case-studies/athletica-fitness';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Sports & fitness', url: '/solutions/fitness/' }];

  protected readonly stats = [
    { value: '15', label: 'Classes, from swimming and badminton to CrossFit and Kudo' },
    { value: '3', label: 'Membership plans, from a one-day pass to a full year' },
    { value: '12', label: 'Website pages, from classes and schedules to reviews and the blog' },
    { value: '2', label: 'App platforms for members and staff: Android and iOS' },
  ];

  /** The three parts of the work. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly work = [
    {
      title: 'Gym management system',
      text:
        'A personalised system, first delivered in 2018, that keeps the club’s members, packages and attendance ' +
        'in one place.',
      // A database
      icon: [
        'M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3z',
        'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3',
        'M3 6v12c0 1.66 4 3 9 3s9-1.34 9-3V6',
      ],
    },
    {
      title: 'The website, athletica.fitness',
      text:
        'Every class, timing and batch, the membership plans side by side, trainer profiles, member reviews and a ' +
        'join form that hands each enquiry to the trainers, written for local search.',
      // A browser window
      icon: ['M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', 'M2 9h20', 'M6 6.5h.01', 'M9 6.5h.01'],
    },
    {
      title: 'The member app for Android and iOS',
      text:
        'WhatsApp sign-in, the member’s package and remaining sessions, attendance and gym streaks, class booking, ' +
        'events and leaderboards, and InBody results. Staff run events, payments and scores from the same app.',
      // A phone
      icon: ['M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M11 18h2'],
    },
  ];

  protected readonly results = [
    'Visitors see every class, timing and plan before they visit, and enquire straight from the site.',
    'Members check their package, attendance and progress in the app, without asking at the desk.',
    'Members book classes and sign up for events from their phones.',
    'Staff run events, registrations, payments and scores from the same app.',
    'One look across the website and the app, in the club’s own colours.',
  ];
}
