import { Component, computed, input } from '@angular/core';
import { Reveal } from '../reveal';

export interface CaseStudyTag {
  label: string;
  url: string;
}

interface CaseStudy {
  title: string;
  url: string;
  image: { src: string; width: number; height: number };
  excerpt: string;
}

/** Every case study, newest first — "See More" shows the three newest, leaving out the current one. */
const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'How Digital House Identification (DHI) is Transforming Urban Governance',
    url: '/how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers/',
    image: { src: '/wp-content/uploads/2023/04/ibrahim-rifath-9yQuAQkTgHE-unsplash.jpg', width: 1024, height: 683 },
    excerpt:
      'Traditional municipal records have long suffered from outdated, fragmented, or manual processes—making it ' +
      'difficult for governments to efficiently manage services.',
  },
  {
    title: 'Disaster Management System',
    url: '/disaster_management/',
    image: { src: '/wp-content/uploads/2023/03/kelly-sikkema-_whs7FPfkwQ-unsplash.jpg', width: 1024, height: 768 },
    excerpt:
      'This system provides real-time alerts, coordinated communication, and seamless crisis management tools ' +
      'for district authorities to act swiftly during natural or man-made disasters.',
  },
  {
    title: 'Digital House Identification',
    url: '/dhi/',
    image: { src: '/wp-content/uploads/2023/03/108504.jpg', width: 1000, height: 667 },
    excerpt:
      'To modernize citizen services and reduce resolution delays, Responscity implemented a fully digital ' +
      'grievance redressal system in Silvassa—built on our Digital House Identification (DHI) platform.',
  },
  {
    title: 'Citizen Connect Mobile App',
    url: '/citizen_connect/',
    image: { src: '/wp-content/uploads/2023/03/Mockup-7.png', width: 1024, height: 592 },
    excerpt:
      'To strengthen direct communication between local government and the public, Responscity developed the ' +
      'Citizen Connect Mobile App — a unified, multilingual platform that puts key municipal services in the hands ' +
      'of every resident.',
  },
];

/**
 * The frame shared by every case-study post: the header (category, title,
 * industry tags and photo), the post's own body projected in between, and the
 * "See More Case Studies" row. The page styles its body.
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
  /** Header photo, shown with `background-size: cover`. */
  readonly photo = input.required<string>();
  /** This post's own URL, left out of "See More". */
  readonly url = input.required<string>();

  protected readonly photoBackground = computed(() => `url('${this.photo()}')`);
  protected readonly moreCaseStudies = computed(() =>
    CASE_STUDIES.filter((study) => study.url !== this.url()).slice(0, 3),
  );
}
