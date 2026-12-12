import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The Spartan case study (route /case-studies/spartan-martial-arts/): Spartan, Responscity's academy
 * management system and staff app, as built for a Kudo and MMA academy with centres in Gujarat and
 * Mumbai. The academy is not named. Figures were counted in the live system and the app
 * (December 2026), and features match the service page, /solutions/martial-arts/. The screens
 * are the academy's own, with student, parent and coach details left out or painted out.
 */
@Component({
  selector: 'app-spartan-case-study',
  templateUrl: './spartan-case-study.html',
  styleUrl: './spartan-case-study.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class SpartanCaseStudy extends ElementorPage {
  protected readonly themeId = 'case-studies/spartan-martial-arts';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Sports & fitness', url: '/solutions/martial-arts/' }];

  protected readonly stats = [
    { value: '8', label: 'Centres: seven in south Gujarat and one in Mumbai' },
    { value: '189', label: 'Students, each with one profile across every centre' },
    { value: '12', label: 'Classes, each with its coaches, days, timings and places' },
    { value: '11', label: 'Belt ranks, from white to second-degree black' },
  ];

  /** The parts of the work. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly work = [
    {
      title: 'Academy management system',
      text:
        'Centres grouped by region and area; enquiries, admissions and student profiles; classes and schedules; ' +
        'packages, fees and receipts; coaches’ commission, events and the kit shop, with each role seeing only ' +
        'its own pages.',
      // A browser window
      icon: ['M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', 'M2 9h20', 'M6 6.5h.01', 'M9 6.5h.01'],
    },
    {
      title: 'Attendance by face scan',
      text:
        'Students check in at a face scanner or are marked by hand, and reports by centre, class, coach and ' +
        'student give each student’s attendance percentage.',
      // A face in a scanner frame
      icon: [
        'M3 7V5a2 2 0 0 1 2-2h2',
        'M17 3h2a2 2 0 0 1 2 2v2',
        'M21 17v2a2 2 0 0 1-2 2h-2',
        'M7 21H5a2 2 0 0 1-2-2v-2',
        'M8 14s1.5 2 4 2 4-2 4-2',
        'M9 9h.01',
        'M15 9h.01',
      ],
    },
    {
      title: 'Belts and quarterly evaluations',
      text:
        'The academy’s own grading ladder of eleven belts, each with its fee, and an evaluation of every student ' +
        'each quarter, from kata and kumite to discipline, that downloads as a report.',
      // A tied belt
      icon: ['M2 9h8', 'M14 9h8', 'M2 13h8', 'M14 13h8', 'M2 9v4', 'M22 9v4', 'M10 8h4v6h-4z', 'M10.5 14 9 21', 'M13.5 14l1.5 7'],
    },
    {
      title: 'The Spartan app for Android and iOS',
      text:
        'Owners, managers and coaches sign in with a one-time code and see the day’s classes, students, coaches and ' +
        'enquiries for one centre or all of them.',
      // A phone
      icon: ['M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M11 18h2'],
    },
  ];

  protected readonly results = [
    'Head office sees students, coaches, classes and revenue for one centre or all eight, on the web or in the app.',
    'Every centre runs the same way, with the same admission form, packages, attendance and reports.',
    'Attendance takes seconds at a face scanner, and each student’s percentage is worked out automatically.',
    'Every student is assessed on the same sheet each quarter and climbs the same belt ladder.',
    'Fees are taken in cash, by UPI or by card, with a receipt for every payment and pending dues in view.',
    'Coaches carry their classes and schedule on their phones.',
  ];
}
