import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

interface Logo {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Display height in px, set per logo so they look about the same size. */
  size: number;
}

/** The "Why us" page: intro, our story, how we work, impact, leadership and partners. */
@Component({
  selector: 'app-why-us',
  templateUrl: './why-us.html',
  styleUrl: './why-us.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [ClutchRating, PageHeader, PageFooter, Reveal, CountUp],
})
export class WhyUs extends ElementorPage {
  protected readonly themeId = 'why-us';

  protected readonly pillars = [
    {
      title: 'People',
      text:
        'We’re a team of civic-tech experts, engineers, and problem-solvers who understand both technology and ' +
        'governance—committed to making cities better, together.',
      icon: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
        'M22 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
      ],
    },
    {
      title: 'Purpose',
      text:
        'Our mission is simple: empower governments to serve citizens faster, smarter, and more transparently ' +
        'through scalable, impactful technology.',
      icon: [
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
        'm16.24 7.76-1.8 5.41a2 2 0 0 1-1.27 1.27l-5.41 1.8 1.8-5.41a2 2 0 0 1 1.27-1.27Z',
      ],
    },
    {
      title: 'Process',
      text:
        'From discovery to deployment, our process is collaborative, agile, and outcome-driven—ensuring every ' +
        'solution is tailored, tested, and built to deliver measurable results.',
      icon: [
        'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z',
        'M7 11v4a2 2 0 0 0 2 2h4',
        'M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z',
      ],
    },
  ];

  /** `count: false` keeps a year from counting up from zero. */
  protected readonly stats = [
    { value: '2016', label: 'Year we were founded', count: false },
    { value: '75+', label: 'Clients who trust us', count: true },
    { value: '200+', label: 'Projects completed', count: true },
    { value: '1.5+ Lakh', label: 'Citizens reached with alerts & services', count: true },
  ];

  protected readonly leaders = [
    { name: 'Rushabh Shah', role: 'Founder & CEO', href: '/team/rushabh_shah/', photo: 'rushabh.png', width: 709 },
    { name: 'Aagam Sanghavi', role: 'Chief Technology Officer', href: '/team/aagam_sanghavi/', photo: 'aagam.png', width: 709 },
    { name: 'Yash Sanghavi', role: 'Chief Operating Officer', href: '/team/yash_sanghavi/', photo: 'yash.png', width: 708 },
  ];

  protected readonly logos: Logo[] = [
    {
      name: 'Intel Technology Provider',
      src: '/wp-content/uploads/2023/03/ND-ty6SkWNaiYy3I6E9J3lgFJJIeuHzzcdx74aHvaQ-9PFabsPmUhe_uKKqItjbtrcbw.png',
      width: 158,
      height: 166,
      size: 64,
    },
    {
      name: 'Microsoft Gold Partner',
      src: '/wp-content/uploads/2023/03/kisspng-microsoft-certified-partner-microsoft-partner-netw-partner-5b13fff40de7b5.358475291528037364057.png',
      width: 300,
      height: 77,
      size: 40,
    },
    { name: 'NASSCOM', src: '/wp-content/uploads/2025/07/NASSCOM_logo.svg.png', width: 1024, height: 161, size: 26 },
    { name: 'Government of India', src: '/wp-content/uploads/2025/07/SS.png', width: 167, height: 300, size: 84 },
    { name: 'Dubai Airport Freezone', src: '/wp-content/uploads/2025/07/DAFZA1-1.png', width: 300, height: 156, size: 60 },
    { name: 'Bank of Baroda', src: '/wp-content/uploads/2025/07/BOB.png', width: 300, height: 168, size: 88 },
    { name: 'Esri', src: '/wp-content/uploads/2025/07/ESRI_logo_logotype.png', width: 300, height: 123, size: 44 },
    { name: 'IIM Ahmedabad', src: '/wp-content/uploads/2025/07/IIM_Ahm-1.png', width: 300, height: 300, size: 80 },
  ];
}
