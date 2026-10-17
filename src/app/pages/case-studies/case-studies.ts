import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

interface CaseStudy {
  url: string;
  title: string;
  excerpt: string;
  category: string;
  image: {
    src: string;
    width: number;
    height: number;
    srcset?: string;
    sizes?: string;
    lazy?: boolean;
    priority?: boolean;
  };
}

/** The Case studies listing page: an intro and a grid of case-study cards. */
@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.html',
  styleUrl: './case-studies.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class CaseStudies extends ElementorPage {
  protected readonly themeId = 'case-studies';

  protected readonly studies: CaseStudy[] = [
    {
      url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
      title: 'How Digital House Identification (DHI) is Transforming Urban Governance',
      excerpt:
        'Traditional municipal records have long suffered from outdated, fragmented, or manual ' +
        'processes—making it difficult for governments to efficiently manage services.',
      category: 'Uncategorized',
      image: {
        src: '/wp-content/uploads/2023/04/ibrahim-rifath-9yQuAQkTgHE-unsplash.jpg',
        width: 1024,
        height: 683,
        priority: true,
      },
    },
    {
      url: '/disaster_management/',
      title: 'Disaster Management System',
      excerpt:
        'This system provides real-time alerts, coordinated communication, and seamless crisis ' +
        'management tools for district authorities to act swiftly during natural or man-made disasters.',
      category: 'Uncategorized',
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
      category: 'Uncategorized',
      image: {
        src: '/wp-content/uploads/2023/03/108504.jpg',
        width: 1000,
        height: 667,
        srcset:
          '/wp-content/uploads/2023/03/108504.jpg 1000w, /wp-content/uploads/2023/03/108504-300x200.jpg 300w, ' +
          '/wp-content/uploads/2023/03/108504-768x512.jpg 768w',
        sizes: '(max-width: 1000px) 100vw, 1000px',
      },
    },
    {
      url: '/citizen_connect/',
      title: 'Citizen Connect Mobile App',
      excerpt:
        'To strengthen direct communication between local government and the public, Responscity ' +
        'developed the Citizen Connect Mobile App — a unified, multilingual platform that puts key ' +
        'municipal services in the hands of every resident.',
      category: 'Uncategorized',
      image: { src: '/wp-content/uploads/2023/03/Mockup-7.png', width: 1024, height: 592, lazy: true },
    },
    {
      url: '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/',
      title: 'Why Every City Needs an IoT-Based Flood Management System',
      excerpt:
        'At Responscity, our IoT-based Disaster Management System has already been deployed in ' +
        'flood-prone zones of Bharuch, Daman, and Silvassa. It uses real-time data from bridge-mounted',
      category: 'Uncategorized',
      image: { src: '/wp-content/uploads/2023/03/2151810138.jpg', width: 1000, height: 596, lazy: true },
    },
  ];
}
