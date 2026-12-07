import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { Reveal, RevealAnimation } from '../../shared/reveal';

interface Logo {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Modifier class that sizes and places this logo (see why-us.scss). */
  modifier: string;
  animation: RevealAnimation;
  delay?: number;
}

/** The "Why us" page: intro, values, how we work, numbers, leadership and partners. */
@Component({
  selector: 'app-why-us',
  templateUrl: './why-us.html',
  styleUrl: './why-us.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [ClutchRating, PageHeader, PageFooter, Reveal],
})
export class WhyUs extends ElementorPage {
  protected readonly themeId = 'why-us';

  protected readonly pillars = [
    {
      title: 'People',
      text:
        'We’re a team of civic-tech experts, engineers, and problem-solvers who understand both technology and ' +
        'governance—committed to making cities better, together.',
    },
    {
      title: 'Purpose',
      text:
        'Our mission is simple: empower governments to serve citizens faster, smarter, and more transparently ' +
        'through scalable, impactful technology.',
    },
    {
      title: 'Process',
      text:
        'From discovery to deployment, our process is collaborative, agile, and outcome-driven—ensuring every ' +
        'solution is tailored, tested, and built to deliver measurable results.',
    },
  ];

  protected readonly stats = [
    { value: '2016', label: 'We are Founded' },
    { value: '75+', label: 'Clients Trust Us' },
    { value: '200+', unit: 'Projects', label: 'We Have Completed' },
    { value: '1.5+ Lakh', label: 'Citizens Reached with Alerts & Services' },
  ];

  protected readonly leaders = [
    { name: 'Rushabh Shah', role: 'Founder & CEO', href: '/team/rushabh_shah/', photo: 'rushabh.png', width: 709 },
    { name: 'Aagam Sanghavi', role: 'Chief Technology Officer', href: '/team/aagam_sanghavi/', photo: 'aagam.png', width: 709 },
    { name: 'Yash Sanghavi', role: 'Chief Operating Officer', href: '/team/yash_sanghavi/', photo: 'yash.png', width: 708 },
  ];

  /** Partner logos in three loose columns, each sliding in from its own side. */
  protected readonly logoColumns: { modifier: string; logos: Logo[] }[] = [
    {
      modifier: 'bottom',
      logos: [
        {
          name: 'Dubai Airport Freezone',
          src: '/wp-content/uploads/2025/07/DAFZA1-1.png',
          width: 300,
          height: 156,
          modifier: 'dafza',
          animation: 'fadeInLeft',
          delay: 100,
        },
        {
          name: 'Esri',
          src: '/wp-content/uploads/2025/07/ESRI_logo_logotype.png',
          width: 300,
          height: 123,
          modifier: 'esri',
          animation: 'fadeInLeft',
          delay: 300,
        },
      ],
    },
    {
      modifier: 'top',
      logos: [
        {
          name: 'Intel Technology Provider',
          src: '/wp-content/uploads/2023/03/ND-ty6SkWNaiYy3I6E9J3lgFJJIeuHzzcdx74aHvaQ-9PFabsPmUhe_uKKqItjbtrcbw.png',
          width: 158,
          height: 166,
          modifier: 'intel',
          animation: 'fadeInDown',
        },
        {
          name: 'NASSCOM',
          src: '/wp-content/uploads/2025/07/NASSCOM_logo.svg.png',
          width: 1024,
          height: 161,
          modifier: 'nasscom',
          animation: 'fadeIn',
          delay: 200,
        },
        {
          name: 'Bank of Baroda',
          src: '/wp-content/uploads/2025/07/BOB.png',
          width: 300,
          height: 168,
          modifier: 'bob',
          animation: 'fadeInUp',
        },
      ],
    },
    {
      modifier: 'spread',
      logos: [
        {
          name: 'Microsoft Gold Partner',
          src: '/wp-content/uploads/2023/03/kisspng-microsoft-certified-partner-microsoft-partner-netw-partner-5b13fff40de7b5.358475291528037364057.png',
          width: 300,
          height: 77,
          modifier: 'microsoft',
          animation: 'fadeInDown',
        },
        {
          name: 'Government of India',
          src: '/wp-content/uploads/2025/07/SS.png',
          width: 167,
          height: 300,
          modifier: 'emblem',
          animation: 'fadeInRight',
        },
        {
          name: 'IIM Ahmedabad',
          src: '/wp-content/uploads/2025/07/IIM_Ahm-1.png',
          width: 300,
          height: 300,
          modifier: 'iim',
          animation: 'fadeInRight',
        },
      ],
    },
  ];
}
