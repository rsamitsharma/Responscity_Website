import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The Disaster Management System case study (WordPress post 2808 on the
 * single-post template 6593), linked from Industry Focus in the Solutions
 * mega-menu and from the case-study grids. Distinct from the two Disaster
 * Management *pages* at `/solutions/disaster_management` (469) and
 * `/industries__trashed/disaster_management` (7181).
 */
@Component({
  selector: 'app-disaster-management-post',
  templateUrl: './disaster-management-post.html',
  styleUrl: './disaster-management-post.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class DisasterManagementPost extends ElementorPage {
  protected readonly themeId = 'disaster_management';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Banks & Insurance', url: '/tag/banks-insurance/' }];

  protected readonly stats = [
    { value: '3', label: 'Regions monitored from one place: Bharuch, Silvassa and Daman' },
    { value: '1.5 lakh+', label: 'Citizens protected by early warnings and organized evacuation' },
    { value: '95%', label: 'Faster emergency response' },
    { value: '24x7', label: 'For functional release of OBT, RTS and OGS' },
  ];

  protected readonly challenge = [
    'Before this system, the cities faced severe communication gaps during emergencies.',
    'Manual response methods led to delayed actions, uncoordinated rescue efforts, and public panic.',
    'Additionally, the lack of real-time data and localized warnings made it harder for officials to assess threats ' +
      'accurately, increasing vulnerability during floods, fires, and industrial hazards.',
  ];

  protected readonly solution = [
    'We provided a multi-channel disaster management solution integrated with GIS-based alert systems, automated ' +
      'sirens, mobile notifications, CCTV surveillance, and a centralized dashboard.',
    'Real-time communication tools now empower officials to make instant decisions, while citizen engagement ' +
      'features ensure public awareness and cooperation during emergencies.',
    'This system not only saves lives but also establishes a culture of preparedness and resilience in these cities.',
  ];

  // Shown as a two-by-two grid beside "What Responscity did"; `position` keeps
  // each square crop on the hardware (and the camera watermark out of frame).
  protected readonly photos = [
    {
      src: '/wp-content/uploads/2025/07/image-2.png',
      alt: 'A Responscity alarm panel with a flashing beacon and hooter',
      position: '50% 50%',
    },
    { src: '/wp-content/uploads/2025/07/image-1-3.png', alt: 'A caged Responscity siren on a rooftop', position: '50% 55%' },
    { src: '/wp-content/uploads/2025/07/image.png', alt: 'A water-level sensor on an arm above a river', position: '50% 50%' },
    {
      src: '/wp-content/uploads/2025/07/image-3.png',
      alt: 'A bridge pier with a water-level sensor mounted on top',
      position: '50% 0%',
    },
  ];

  protected readonly impacts = [
    {
      icon: 'real-time-alerts',
      title: 'Multiple real-time alerts',
      text: 'Alerts go out by SMS and pre-recorded phone calls, and rescue teams are updated in real time.',
    },
    {
      icon: 'targeted-alerts',
      title: 'Targeted alerts',
      text:
        'Alerts can be targeted by area and urgency. A fire alert, for example, reaches the buildings near the fire ' +
        'instantly.',
    },
    {
      icon: 'cloud-power',
      title: 'Cloud-powered',
      text: 'If a disaster hits the government headquarters, alerts can still be triggered from a designated location.',
    },
  ];

  protected readonly summary =
    'The implementation of Responscity’s Disaster Management System has transformed how Bharuch, Silvassa, and Daman ' +
    'respond to emergencies. Authorities now operate with greater confidence, coordination, and speed. The system has ' +
    'successfully reduced response time, increased citizen trust, and established a proactive safety net across the ' +
    'region.';

  protected readonly results = [
    'Emergency calls are routed instantly to the right departments.',
    'Alert accuracy has improved by 40%, thanks to geo-tagged warnings and automated detection.',
    'Public awareness campaigns through mobile alerts have drastically reduced panic during crisis events.',
    'Integrated dashboards and real-time monitoring have allowed for faster, data-driven decisions.',
  ];

  protected readonly technologies = [
    'IoT sensors',
    'Public warning sirens',
    'AI/ML early-warning predictions',
    'Mobile alerts (SMS and app notifications)',
    'GIS location mapping',
  ];
}
