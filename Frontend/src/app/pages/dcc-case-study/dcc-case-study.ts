import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The Disaster Command Center case study (route /case-studies/disaster-command-center/).
 * Facts and figures come from the live system at dcc.responscity.com, which is set up for
 * the industrial area around Ankleshwar (December 2026); the service itself is described
 * on /solutions/dcc/.
 */
@Component({
  selector: 'app-dcc-case-study',
  templateUrl: './dcc-case-study.html',
  styleUrl: './dcc-case-study.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class DccCaseStudy extends ElementorPage {
  protected readonly themeId = 'case-studies/disaster-command-center';

  protected readonly tags: CaseStudyTag[] = [
    { label: 'Industrial safety', url: '/solutions/dcc/' },
    { label: 'Disaster management', url: '/solutions/disaster_management/' },
  ];

  // Figures from the live DCC dashboard (December 2026), as on the DCC service page.
  protected readonly stats = [
    { value: '91', label: 'Factories registered with their hazard profiles' },
    { value: '28', label: 'Emergency bases on the map' },
    { value: '23', label: 'GPS-tracked emergency vehicles' },
    { value: '146', label: 'Emergency contacts across five levels' },
  ];

  /** What Responscity built. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly work = [
    {
      title: 'A registry of every factory',
      text:
        'Each factory is recorded with its sector, hazard level, impact radius, the hazardous materials it stores ' +
        'and its emergency contacts, imported in bulk from Excel along with the bases, vehicles and contacts.',
      icon: [
        'M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z',
        'M17 18h1',
        'M12 18h1',
        'M7 18h1',
      ],
    },
    {
      title: 'One live command map',
      text:
        'Every factory, coloured by its risk level, with the emergency bases and GPS-tracked vehicles around it ' +
        'and the alert radius of each live incident, on one screen.',
      icon: ['M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z', 'M9 4v14', 'M15 6v14'],
    },
    {
      title: 'Alerts from the control room or the factory floor',
      text:
        'The control room raises an alert in four steps, with photos from the scene. On site, anyone can do the ' +
        'same by scanning the factory’s emergency QR code, with no login needed.',
      icon: ['M3 11l18-5v12L3 13v-2z', 'M11.6 16.8a3 3 0 1 1-5.8-1.6'],
    },
    {
      title: 'Proximity alerts and dispatch',
      text:
        'Every emergency base and vehicle inside the affected radius is alerted the moment an incident is ' +
        'reported, and dispatchers send ambulances and fire tenders straight from the incident console.',
      icon: [
        'M4.9 19.1C1 15.2 1 8.8 4.9 4.9',
        'M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5',
        'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
        'M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5',
        'M19.1 4.9C23 8.8 23 15.1 19.1 19',
      ],
    },
    {
      title: 'Escalation from L0 to L4',
      text:
        'Five response levels, from Information Only to State Disaster, each with its own contacts set up in ' +
        'advance. Raising the level notifies the next circle of responders in one step.',
      icon: ['M17 11l-5-5-5 5', 'M17 18l-5-5-5 5'],
    },
  ];

  protected readonly results = [
    'Every factory, emergency base and vehicle in the area on one live map, coloured by risk.',
    'Emergency units inside an incident’s radius alerted the moment it is reported.',
    'The response raised level by level, from the factory gate to the state, in one step each time.',
    'Anyone on site able to raise an alert by scanning a QR code, in English, Hindi, Gujarati or Spanish.',
    'A time-stamped record of every report, alert, escalation and dispatch.',
  ];

  protected readonly technologies = [
    'Angular',
    'Leaflet maps',
    'GPS tracking',
    'QR codes',
    'Geo-fencing',
    'In-app alerts',
    'Excel import',
    'Role-based access',
  ];
}
