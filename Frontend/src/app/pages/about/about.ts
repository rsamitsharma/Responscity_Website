import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

interface Milestone {
  year: string;
  title: string;
  text: string;
  image: { src: string; width: number; height: number };
}

interface Value {
  title: string;
  text: string;
  /** Stroke paths on a 24×24 grid. */
  icon: string[];
}

/** The About ("Company") page: intro, why us, company timeline, values and team. */
@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, CountUp],
})
export class About extends ElementorPage {
  protected readonly themeId = 'about';

  /** The same figures as the home page hero. */
  protected readonly stats = [
    { value: '50+', label: 'Cities empowered' },
    { value: '100+', label: 'Government collaborations' },
    { value: '10+', label: 'Years of domain expertise' },
    { value: '99.6%', label: 'Uptime across platforms' },
  ];

  protected readonly milestones: Milestone[] = [
    {
      year: '2016',
      title: 'Laying the Foundation',
      text:
        'With a vision to revolutionize governance, we partnered with Vapi Nagarpalika, implementing a Complaint ' +
        'Management System, RFID tracking, and a prototype Waste Management System for smarter civic operations.',
      image: { src: '/wp-content/uploads/2025/07/71994a_c688970460414816845980959862dfcemv2.png', width: 1024, height: 566 },
    },
    {
      year: '2017',
      title: 'Strengthening Disaster Preparedness',
      text:
        'We enhanced public safety with the E-Megh Early Warning System in Valsad, providing real-time alerts ' +
        'and improved disaster response.',
      image: { src: '/wp-content/uploads/2023/03/June-23.png', width: 820, height: 1024 },
    },
    {
      year: '2018',
      title: 'Expanding Digital Governance',
      text:
        'From deploying a CRM Project in Silvassa to delivering customized tech solutions for Dudh Mandli, we ' +
        'strengthened our footprint in governance and enterprise solutions. We also provided a personalized gym ' +
        'management system for Athletica Fitness.',
      image: { src: '/wp-content/uploads/2023/03/2151672432.png', width: 696, height: 1024 },
    },
    {
      year: '2019',
      title: 'Empowering Urban Livelihoods',
      text:
        'By implementing the Silvassa Street Vendor Module, we enabled better management and support for small ' +
        'businesses, ensuring organized urban commerce.',
      image: { src: '/wp-content/uploads/2025/07/2151823063.jpg', width: 1024, height: 683 },
    },
    {
      year: '2025',
      title: 'Pioneering the Future of Governance',
      text:
        'We developed a comprehensive suite of solutions to tackle challenges in governance services and ' +
        'disaster management, setting a new standard for digital transformation.',
      image: { src: '/wp-content/uploads/2023/03/2150913310.jpg', width: 1024, height: 778 },
    },
  ];

  protected readonly values: Value[] = [
    {
      title: 'Passionate',
      text: 'We are intensely enthusiastic about providing a superior experience.',
      icon: [
        'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 ' +
          '8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
      ],
    },
    {
      title: 'Respectful',
      text: 'We are polite and kind to one another, even when it gets tough.',
      icon: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z', 'M8 14s1.5 2 4 2 4-2 4-2', 'M9 9h.01', 'M15 9h.01'],
    },
    {
      title: 'Ownership',
      text: 'We are empowered to do our jobs and work towards a common goal.',
      icon: [
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
        'M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z',
        'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
      ],
    },
    {
      title: 'Unified',
      text: 'We work as a team and trust each other to create a seamless experience.',
      icon: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
        'M22 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
      ],
    },
  ];
}
