import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

// KUDO service page: STRADIA, the tournament system built for Kudo International Federation India.
@Component({
  selector: 'app-kudo',
  templateUrl: './kudo.html',
  styleUrl: './kudo.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CountUp, Reveal],
})
export class Kudo extends ElementorPage {
  protected readonly themeId = 'solutions/kudo';

  /** STRADIA's modules. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Player & Coach Registration',
      text:
        'Players and coaches apply online and upload their documents. Officials review and approve each ' +
        'application, and every approved player receives a state-coded player ID.',
      icon: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
        'M19 8v6',
        'M22 11h-6',
      ],
    },
    {
      title: 'Categories & Weight Divisions',
      text:
        'Players are placed in categories by age, gender, weight and height, with check-in and attendance marked ' +
        'on the day of the event.',
      icon: [
        'M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z',
        'M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z',
        'M7 21h10',
        'M12 3v18',
        'M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2',
      ],
    },
    {
      title: 'Automatic Draws & Fixtures',
      text:
        'The system draws every category and produces printable draw sheets, tracking completed and remaining ' +
        'matches for each category as the tournament runs.',
      icon: [
        'M16 16h6v6h-6z',
        'M2 16h6v6H2z',
        'M9 2h6v6H9z',
        'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3',
        'M12 12V8',
      ],
    },
    {
      title: 'Ring Scheduling',
      text:
        'Categories are assigned to rings with reporting times and bout timings, worked out around bout buffers, ' +
        'the lunch break and the day’s start and end times. Officials are assigned to each ring.',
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
      title: 'Live Scoring & Streaming',
      text:
        'Scores are entered as each bout happens and shown on the public KUDO Score screen, built to run full ' +
        'screen on venue displays. Each ring can also stream live on YouTube.',
      icon: ['M4 7h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M17 2l-5 5-5-5'],
    },
    {
      title: 'Results & Certificates',
      text:
        'Gold, silver and bronze winners and state standings are published as soon as a category ends, and ' +
        'certificates can be downloaded one by one or all together as a ZIP.',
      icon: [
        'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
        'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
        'M4 22h16',
        'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
        'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
        'M18 2H6v7a6 6 0 0 0 12 0V2z',
      ],
    },
    {
      title: 'Reports & Activity Log',
      text:
        'Winners and state standings reports export to Excel and PDF, a fixture clash report finds players booked ' +
        'in two tournaments at once, and an activity log records every action in the system.',
      icon: ['M3 3v18h18', 'M18 17V9', 'M13 17V5', 'M8 17v-3'],
    },
  ];

  // Figures from the live STRADIA dashboard (December 2026), as in the results below.
  protected readonly stats = [
    { value: '3', label: 'Championships run end to end in November 2026' },
    { value: '1,800+', label: 'Players registered and checked in online' },
    { value: '10,000+', label: 'Matches scheduled, scored and recorded' },
    { value: '248', label: 'Age, gender and weight divisions managed' },
  ];

  protected readonly results = [
    'Ran three championships end to end in November 2026: the 17th Kudo Nationals, the 18th International Akshay ' +
      'Kumar Kudo Tournament and the 7th Kudo Federation Cup.',
    'Registered and checked in over 1,800 players online.',
    'Scheduled, scored and recorded more than 10,000 matches.',
    'Managed 248 age, gender and weight divisions, with up to 10 rings running side by side.',
    'Made results, medal tallies and certificates available as soon as a category finishes.',
    'Let everyone follow every ring through live score screens and YouTube streams.',
  ];

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
