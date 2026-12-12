import { Component, computed, input } from '@angular/core';
import { Reveal } from '../reveal';

export interface CaseStudyTag {
  label: string;
  url: string;
}

interface CaseStudy {
  title: string;
  url: string;
  /** Short topic label, as on the Case studies page. */
  topic: string;
  /** `position`: which part of the image the card keeps when it crops it (CSS object-position); centred if left out. */
  image: { src: string; width: number; height: number; position?: string };
  excerpt: string;
}

/** Every case study, newest first — "More case studies" shows the three newest, leaving out the current one. */
const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Spartan: One System for a Martial Arts Academy Across Eight Centres',
    url: '/case-studies/spartan-martial-arts/',
    topic: 'Martial arts',
    image: { src: '/images/martial-arts/case-hero.jpg', width: 1600, height: 1200 },
    excerpt:
      'Spartan runs a Kudo and MMA academy with eight centres in Gujarat and Mumbai: admissions, classes, ' +
      'face-scan attendance, belts and fees, on the web and in an app for Android and iOS.',
  },
  {
    title: 'iWaste: Tracking Industrial Waste from Pickup to Power',
    url: '/case-studies/iwaste-waste-to-energy/',
    topic: 'Waste to energy',
    image: { src: '/images/iwaste/modules-crop.jpg', width: 960, height: 720, position: '0 0' },
    excerpt:
      'An ERP for a waste-to-energy company: customers, pickups and GPS-tracked trucks, the weighbridge and lab, ' +
      'fuel, steam and power, and billing, in one system.',
  },
  {
    title: 'Running National Kudo Championships with STRADIA',
    url: '/case-studies/kudo-championships/',
    topic: 'Sports & events',
    image: { src: '/images/kudo/kudo-fight.jpg', width: 1536, height: 1024 },
    excerpt:
      'Responscity built STRADIA for Kudo International Federation India to run championships end to end: ' +
      'registration, draws, ring schedules, live scoring and results for more than 1,800 players.',
  },
  {
    title: 'Disaster Command Center for Industrial Safety',
    url: '/case-studies/disaster-command-center/',
    topic: 'Industrial safety',
    image: { src: '/images/dcc/dashboard.jpg', width: 1440, height: 900 },
    excerpt:
      'A command system for industrial emergencies around Ankleshwar: 91 factories, 28 emergency bases and 23 ' +
      'GPS-tracked vehicles on one live map, with the response raised level by level.',
  },
  {
    title: 'Athletica Fitness: a Multi-Sport Club, Online and in Every Pocket',
    url: '/case-studies/athletica-fitness/',
    topic: 'Sports & fitness',
    image: { src: '/images/athletica/gym-floor.jpg', width: 1600, height: 1066 },
    excerpt:
      'A gym management system, a website and a member app for Android and iOS for Athletica Fitness, a ' +
      'multi-sport club in Surat.',
  },
  {
    title: 'How Digital House Identification (DHI) is Transforming Urban Governance',
    url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
    topic: 'Smart governance',
    image: { src: '/wp-content/uploads/2023/04/ibrahim-rifath-9yQuAQkTgHE-unsplash.jpg', width: 1024, height: 683 },
    excerpt:
      'Traditional municipal records have long suffered from outdated, fragmented, or manual processes—making it ' +
      'difficult for governments to efficiently manage services.',
  },
  {
    title: 'Disaster Management System',
    url: '/disaster_management/',
    topic: 'Disaster management',
    image: { src: '/wp-content/uploads/2023/03/kelly-sikkema-_whs7FPfkwQ-unsplash.jpg', width: 1024, height: 768 },
    excerpt:
      'This system provides real-time alerts, coordinated communication, and seamless crisis management tools ' +
      'for district authorities to act swiftly during natural or man-made disasters.',
  },
  {
    title: 'Digital House Identification',
    url: '/dhi/',
    topic: 'Smart city',
    image: { src: '/wp-content/uploads/2023/03/108504.jpg', width: 1000, height: 667 },
    excerpt:
      'To modernize citizen services and reduce resolution delays, Responscity implemented a fully digital ' +
      'grievance redressal system in Silvassa—built on our Digital House Identification (DHI) platform.',
  },
  {
    title: 'Citizen Connect Mobile App',
    url: '/citizen_connect/',
    topic: 'Citizen services',
    image: { src: '/wp-content/uploads/2023/03/Mockup-7.png', width: 1024, height: 592 },
    excerpt:
      'To strengthen direct communication between local government and the public, Responscity developed the ' +
      'Citizen Connect Mobile App — a unified, multilingual platform that puts key municipal services in the hands ' +
      'of every resident.',
  },
];

/**
 * The frame shared by every case-study post: the header (label, title,
 * industry tags and photo), the post's own body projected in between, and the
 * "More case studies" row. The page styles its body.
 *
 *   <app-case-study-layout heading="…" [tags]="tags" photo="/…jpg" url="/dhi/">
 *     …body…
 *   </app-case-study-layout>
 */
@Component({
  selector: 'app-case-study-layout',
  templateUrl: './case-study-layout.html',
  styleUrl: './case-study-layout.scss',
  imports: [Reveal],
})
export class CaseStudyLayout {
  readonly heading = input.required<string>();
  readonly tags = input.required<CaseStudyTag[]>();
  /** Header photo, cropped to fill its frame. */
  readonly photo = input.required<string>();
  /** This post's own URL, left out of "See More". */
  readonly url = input.required<string>();

  protected readonly moreCaseStudies = computed(() =>
    CASE_STUDIES.filter((study) => study.url !== this.url()).slice(0, 3),
  );
}
