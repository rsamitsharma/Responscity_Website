import { NgTemplateOutlet } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { ScrollMotion } from '../../shared/scroll-motion';

interface Milestone {
  year: string;
  /** The first three years are set in bold. */
  bold: boolean;
  title: string;
  text: string;
  image: { src: string; width: number; height: number };
  /** Picture on the left (odd rows) or on the right (even rows). */
  imageFirst: boolean;
  /** This one photo fills its box without cropping, i.e. it is squeezed to fit. */
  stretch?: boolean;
}

/** The About ("Company") page: intro, company timeline, values and team. */
@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [NgTemplateOutlet, PageHeader, PageFooter, Reveal, ScrollMotion],
})
export class About extends ElementorPage {
  protected readonly themeId = 'about';

  protected readonly milestones: Milestone[] = [
    {
      year: '2016',
      bold: true,
      title: 'Laying the Foundation',
      text:
        'With a vision to revolutionize governance, we partnered with Vapi Nagarpalika, implementing a Complaint ' +
        'Management System, RFID tracking, and a prototype Waste Management System for smarter civic operations.',
      image: { src: '/wp-content/uploads/2025/07/71994a_c688970460414816845980959862dfcemv2.png', width: 1024, height: 566 },
      imageFirst: true,
    },
    {
      year: '2017',
      bold: true,
      title: 'Strengthening Disaster Preparedness',
      text:
        'We enhanced public safety with the E-Megh Early Warning System in Valsad, providing real-time alerts ' +
        'and improved disaster response.',
      image: { src: '/wp-content/uploads/2023/03/June-23.png', width: 820, height: 1024 },
      imageFirst: false,
    },
    {
      year: '2018',
      bold: true,
      title: 'Expanding Digital Governance',
      text:
        'From deploying a CRM Project in Silvassa to delivering customized tech solutions for Dudh Mandli, we ' +
        'strengthened our footprint in governance and enterprise solutions. We also provided a personalized gym ' +
        'management system for Athletica Fitness.',
      image: { src: '/wp-content/uploads/2023/03/2151672432.png', width: 696, height: 1024 },
      imageFirst: true,
    },
    {
      year: '2019',
      bold: false,
      title: 'Empowering Urban Livelihoods',
      text:
        'By implementing the Silvassa Street Vendor Module, we enabled better management and support for small ' +
        'businesses, ensuring organized urban commerce.',
      image: { src: '/wp-content/uploads/2025/07/2151823063.jpg', width: 1024, height: 683 },
      imageFirst: false,
      stretch: true,
    },
    {
      year: '2025',
      bold: false,
      title: 'Pioneering the Future of Governance',
      text:
        'We developed a comprehensive suite of solutions to tackle challenges in governance services and ' +
        'disaster management, setting a new standard for digital transformation.',
      image: { src: '/wp-content/uploads/2023/03/2150913310.jpg', width: 1024, height: 778 },
      imageFirst: true,
    },
  ];

  protected readonly values = [
    { title: 'Passionate', text: 'We are intensely enthusiastic about providing a superior experience.' },
    { title: 'Respectful', text: 'We are polite and kind to one another, even when it gets tough.' },
    { title: 'Ownership', text: 'We are empowered to do our jobs and work towards a common goal.' },
    { title: 'Unified', text: 'We work as a team and trust each other to create a seamless experience.' },
  ];
}
