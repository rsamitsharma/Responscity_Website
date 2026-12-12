import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

interface Member {
  name: string;
  photo: string;
  /** Intrinsic size; every photo is 709×841 unless stated. */
  width?: number;
  height?: number;
}

interface Leader extends Member {
  role: string;
  href: string;
}

interface Group {
  title: string;
  members: Member[];
}

const UPLOADS = '/wp-content/uploads/';

/** The Team page: intro, leadership and the wider team. */
@Component({
  selector: 'app-team',
  templateUrl: './team.html',
  styleUrl: './team.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Team extends ElementorPage {
  protected readonly themeId = 'team';
  protected readonly uploads = UPLOADS;

  protected readonly leaders: Leader[] = [
    { name: 'Rushabh Shah', role: 'Founder & CEO', href: '/team/rushabh_shah/', photo: '2025/07/rushabh.png' },
    { name: 'Aagam Sanghavi', role: 'Chief Technology Officer', href: '/team/aagam_sanghavi/', photo: '2025/07/aagam.png' },
    { name: 'Yash Sanghavi', role: 'Chief Operating Officer', href: '/team/yash_sanghavi/', photo: '2025/07/yash.png', width: 708 },
  ];

  protected readonly groups: Group[] = [
    {
      title: 'Operational team',
      members: [
        { name: 'Dipal Patel', photo: '2025/07/diapal.png' },
        { name: 'Jayesh Mav', photo: '2026/01/jayesh.png' },
        { name: 'Saitej Singh', photo: '2026/01/Saitej-1.png' },
      ],
    },
    {
      title: 'Software developer team',
      members: [
        { name: 'Amit Sharma', photo: '2025/07/Amit-Sharma.png', width: 526, height: 633 },
        { name: 'Himal Patel', photo: '2026/01/himal.png' },
        { name: 'Chetan Patil', photo: '2026/02/Chetan.png' },
        { name: 'Vishal Morawala', photo: '2026/01/Vishal.png' },
        { name: 'Navinsingh Rana', photo: '2026/01/Navin.png' },
        { name: 'Kevin Vankawala', photo: '2026/01/Kevin_Vankawala-1.jpeg' },
        { name: 'Kevin Patel', photo: '2026/01/kevin_Patel.png' },
        { name: 'Harsh Patel', photo: '2026/01/image-4-1.png' },
        { name: 'Parth Patel', photo: '2026/01/parth.png' },
        { name: 'Meet Sudra', photo: '2026/01/meet.png' },
        { name: 'Shivani Thakkar', photo: '2026/01/Shivani-3.png' },
        { name: 'Prachee Patel', photo: '2026/01/Prachi-1.png' },
      ],
    },
  ];
}
