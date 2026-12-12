import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The Kudo case study (route /case-studies/kudo-championships/): STRADIA, the tournament system
 * built for Kudo International Federation India. Figures from the live STRADIA dashboard
 * (December 2026), as on the service page, /solutions/kudo/.
 */
@Component({
  selector: 'app-kudo-case-study',
  templateUrl: './kudo-case-study.html',
  styleUrl: './kudo-case-study.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class KudoCaseStudy extends ElementorPage {
  protected readonly themeId = 'case-studies/kudo-championships';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Sports & events', url: '/solutions/kudo/' }];

  protected readonly stats = [
    { value: '3', label: 'Championships run end to end in November 2026' },
    { value: '1,800+', label: 'Players registered and checked in online' },
    { value: '10,000+', label: 'Matches scheduled, scored and recorded' },
    { value: '248', label: 'Age, gender and weight divisions managed' },
  ];

  /** What Responscity built. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly work = [
    {
      title: 'Online registration and approval',
      text:
        'Players and coaches apply online with their documents. Officials approve each application, and every ' +
        'approved player gets a state-coded player ID.',
      icon: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
        'M19 8v6',
        'M22 11h-6',
      ],
    },
    {
      title: 'Divisions, draws and fixtures',
      text:
        'Players are placed by age, gender, weight and height and checked in on the day. The system draws every ' +
        'category and prints the draw sheets.',
      icon: [
        'M16 16h6v6h-6z',
        'M2 16h6v6H2z',
        'M9 2h6v6H9z',
        'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3',
        'M12 12V8',
      ],
    },
    {
      title: 'Ring scheduling',
      text:
        'Categories are assigned to rings with reporting and bout times, worked out around buffers, the lunch ' +
        'break and the day’s hours, and officials are assigned to each ring.',
      icon: [
        'M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5',
        'M16 2v4',
        'M8 2v4',
        'M3 10h5',
        'M17.5 17.5L16 16.3V14',
        'M16 22a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
      ],
    },
    {
      title: 'Live scoring and streaming',
      text:
        'Scores are entered as each bout happens and shown on a public score screen for the venue displays, and ' +
        'each ring can stream live on YouTube.',
      icon: ['M4 7h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M17 2l-5 5-5-5'],
    },
    {
      title: 'Results, certificates and reports',
      text:
        'Winners and state standings are published as soon as a category ends, certificates download one by one ' +
        'or as a ZIP, and reports export to Excel and PDF.',
      icon: [
        'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
        'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
        'M4 22h16',
        'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
        'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
        'M18 2H6v7a6 6 0 0 0 12 0V2z',
      ],
    },
  ];

  protected readonly results = [
    'Three championships run end to end in November 2026: the 17th Kudo Nationals, the 18th International ' +
      'Akshay Kumar Kudo Tournament and the 7th Kudo Federation Cup.',
    'Over 1,800 players registered and checked in online.',
    'More than 10,000 matches scheduled, scored and recorded.',
    'Every ring followed live, on the venue score screens and on YouTube.',
    'Winners, standings and certificates ready as soon as each category ended.',
  ];
}
