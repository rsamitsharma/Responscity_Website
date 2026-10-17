import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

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

  protected readonly benefits = [
    {
      title: 'Paid Leaves & Vacation',
      text: 'Enjoy a structured annual leave policy including earned leaves, casual leaves, and paid holidays for personal time off.',
    },
    {
      title: 'Professional Training & Upskilling',
      text: 'Access to learning programs, certifications, and workshops to help you grow in your role.',
    },
    {
      title: 'Festival & National Holidays',
      text: 'Paid holidays on major Indian festivals and national days to celebrate with your loved ones.',
    },
    {
      title: 'Team Celebrations & Annual Events',
      text: 'From team lunches to festive celebrations—we believe in working hard and celebrating together.',
    },
  ];
}
