import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

interface CaseStudy {
  url: string;
  title: string;
  excerpt: string;
  /** Short topic label shown as a chip on the card. */
  topic: string;
  image: {
    src: string;
    width: number;
    height: number;
    srcset?: string;
    lazy?: boolean;
    priority?: boolean;
    /** Which part of the image the card keeps when it crops it (CSS object-position); centred if left out. */
    position?: string;
  };
}

/** The Case studies listing page: intro with key figures and a grid of photo cards. */
@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, CountUp],
})
export class CaseStudies extends ElementorPage {
  protected readonly themeId = 'case-studies';

  // The same figures as the home hero.
  protected readonly stats = [
    { value: '50+', label: 'Cities empowered' },
    { value: '100+', label: 'Government collaborations' },
    { value: '10+', label: 'Years of domain expertise' },
    { value: '99.6%', label: 'Uptime across platforms' },
  ];

  protected readonly studies: CaseStudy[] = [
    {
      url: '/case-studies/kudo-championships/',
      title: 'Running National Kudo Championships with STRADIA',
      excerpt:
        'Responscity built STRADIA for Kudo International Federation India to run championships end to end: ' +
        'registration, draws, ring schedules, live scoring and results for more than 1,800 players.',
      topic: 'Sports & events',
      image: { src: '/images/kudo/kudo-fight.jpg', width: 1536, height: 1024, priority: true },
    },
    {
      url: '/case-studies/iwaste-waste-to-energy/',
      title: 'iWaste: Tracking Industrial Waste from Pickup to Power',
      excerpt:
        'An ERP for a waste-to-energy company: customers, pickups and GPS-tracked trucks, the weighbridge and lab, ' +
        'fuel, steam and power, and billing, in one system.',
      topic: 'Waste to energy',
      image: { src: '/images/iwaste/modules-crop.jpg', width: 960, height: 720, position: '0 0' },
    },
    {
      url: '/case-studies/disaster-command-center/',
      title: 'Disaster Command Center for Industrial Safety',
      excerpt:
        'A command system for industrial emergencies around Ankleshwar: 91 factories, 28 emergency bases and 23 ' +
        'GPS-tracked vehicles on one live map, with the response raised level by level.',
      topic: 'Industrial safety',
      image: { src: '/images/dcc/dashboard.jpg', width: 1440, height: 900 },
    },
    {
      url: '/case-studies/athletica-fitness/',
      title: 'Athletica Fitness: a Multi-Sport Club, Online and in Every Pocket',
      excerpt:
        'A gym management system, a website and a member app for Android and iOS for Athletica Fitness, a ' +
        'multi-sport club in Surat.',
      topic: 'Sports & fitness',
      image: { src: '/images/athletica/gym-floor.jpg', width: 1600, height: 1066 },
    },
    {
      url: '/case-studies/spartan-martial-arts/',
      title: 'Spartan: One System for a Martial Arts Academy Across Eight Centres',
      excerpt:
        'Spartan runs a Kudo and MMA academy with eight centres in Gujarat and Mumbai: admissions, classes, ' +
        'face-scan attendance, belts and fees, on the web and in an app for Android and iOS.',
      topic: 'Martial arts',
      image: { src: '/images/martial-arts/case-hero.jpg', width: 1600, height: 1200 },
    },
    {
      url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
      title: 'How Digital House Identification (DHI) is Transforming Urban Governance',
      excerpt:
        'Traditional municipal records have long suffered from outdated, fragmented, or manual ' +
        'processes—making it difficult for governments to efficiently manage services.',
      topic: 'Smart governance',
      image: {
        src: '/wp-content/uploads/2023/04/ibrahim-rifath-9yQuAQkTgHE-unsplash.jpg',
        width: 1024,
        height: 683,
        lazy: true,
      },
    },
    {
      url: '/disaster_management/',
      title: 'Disaster Management System',
      excerpt:
        'This system provides real-time alerts, coordinated communication, and seamless crisis ' +
        'management tools for district authorities to act swiftly during natural or man-made disasters.',
      topic: 'Disaster management',
      image: {
        src: '/wp-content/uploads/2023/03/kelly-sikkema-_whs7FPfkwQ-unsplash.jpg',
        width: 1024,
        height: 768,
      },
    },
    {
      url: '/dhi/',
      title: 'Digital House Identification',
      excerpt:
        'To modernize citizen services and reduce resolution delays, Responscity implemented a fully ' +
        'digital grievance redressal system in Silvassa—built on our Digital House Identification (DHI) platform.',
      topic: 'Smart city',
      image: {
        src: '/wp-content/uploads/2023/03/108504.jpg',
        width: 1000,
        height: 667,
        srcset:
          '/wp-content/uploads/2023/03/108504.jpg 1000w, /wp-content/uploads/2023/03/108504-300x200.jpg 300w, ' +
          '/wp-content/uploads/2023/03/108504-768x512.jpg 768w',
      },
    },
    {
      url: '/citizen_connect/',
      title: 'Citizen Connect Mobile App',
      excerpt:
        'To strengthen direct communication between local government and the public, Responscity ' +
        'developed the Citizen Connect Mobile App — a unified, multilingual platform that puts key ' +
        'municipal services in the hands of every resident.',
      topic: 'Citizen services',
      image: { src: '/wp-content/uploads/2023/03/Mockup-7.png', width: 1024, height: 592, lazy: true },
    },
    {
      url: '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/',
      title: 'Why Every City Needs an IoT-Based Flood Management System',
      excerpt:
        'At Responscity, our IoT-based Disaster Management System has already been deployed in ' +
        'flood-prone zones of Bharuch, Daman, and Silvassa. It uses real-time data from bridge-mounted…',
      topic: 'IoT',
      image: { src: '/wp-content/uploads/2023/03/2151810138.jpg', width: 1000, height: 596, lazy: true },
    },
  ];
}
