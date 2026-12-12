import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

interface Benefit {
  title: string;
  text: string;
  /** Stroke paths on a 24×24 grid. */
  icon: string[];
}

/** The Careers page: intro, why work here, benefits and a closing call to action. */
@Component({
  selector: 'app-careers',
  templateUrl: './careers.html',
  styleUrl: './careers.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Careers extends ElementorPage {
  protected readonly themeId = 'careers';

  /** Open roles are listed on LinkedIn. */
  protected readonly openPositions = 'https://www.linkedin.com/company/7941886/admin/posted-jobs/open/';

  protected readonly benefits: Benefit[] = [
    {
      title: 'Paid Leaves & Vacation',
      text: 'Enjoy a structured annual leave policy including earned leaves, casual leaves, and paid holidays for personal time off.',
      icon: [
        'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
        'M8 2v4M16 2v4M3 10h18',
        'm9 16 2 2 4-4',
      ],
    },
    {
      title: 'Professional Training & Upskilling',
      text: 'Access to learning programs, certifications, and workshops to help you grow in your role.',
      icon: [
        'M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0Z',
        'M22 10v6',
        'M6 12.5V16a6 3 0 0 0 12 0v-3.5',
      ],
    },
    {
      title: 'Festival & National Holidays',
      text: 'Paid holidays on major Indian festivals and national days to celebrate with your loved ones.',
      icon: [
        'M9.94 15.5a2 2 0 0 0-1.44-1.44l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 ' +
          '.96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.13 1.58a.5.5 0 0 1 0 .96l-6.13 1.58a2 2 0 0 0-1.44 1.44l-1.58 ' +
          '6.13a.5.5 0 0 1-.96 0Z',
        'M20 3v4M22 5h-4',
      ],
    },
    {
      title: 'Team Celebrations & Annual Events',
      text: 'From team lunches to festive celebrations—we believe in working hard and celebrating together.',
      icon: [
        'M4 8h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z',
        'M12 8v13',
        'M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7',
        'M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5',
      ],
    },
  ];
}
