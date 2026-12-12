import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

/**
 * The Citizen Connect Web Portal page (WordPress page 7179), reached from
 * "Citizen Connect Web Portal" under Services in the Solutions mega-menu.
 * Distinct from the Citizen Connect Mobile App case study at `/citizen_connect`.
 */
@Component({
  selector: 'app-citizen-connect-portal',
  templateUrl: './citizen-connect-portal.html',
  styleUrl: './citizen-connect-portal.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class CitizenConnectPortal extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_portal';

  /** The portal's modules. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Register Complaint',
      text:
        'Submit and track complaints directly from your desktop. Attach images, view live status updates, and ' +
        'receive resolution notifications—all in real time.',
      icon: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', 'M12 7v4', 'M12 14h.01'],
    },
    {
      title: 'Property Tax Payment',
      text:
        'Check your property tax details, pay online, and download receipts—eliminating the need for physical ' +
        'visits or paperwork.',
      icon: [
        'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z',
        'M8 8h8',
        'M8 12h8',
        'M8 16h5',
      ],
    },
    {
      title: 'Poll & Survey',
      text:
        'Participate in governance by voting on infrastructure proposals, service improvements, and local ' +
        'development priorities.',
      icon: ['M9 11l3 3L22 4', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
    },
    {
      title: 'Service Request',
      text:
        'Request essential municipal services like garbage pickup, streetlight repair, or drainage cleaning with ' +
        'just a few clicks.',
      icon: [
        'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
      ],
    },
    {
      title: 'Feedback',
      text:
        'Submit reviews on service quality after completion of requests or complaint resolutions, contributing to ' +
        'officer performance ratings.',
      icon: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
    },
    {
      title: 'Sewage & Utility Surveys',
      text:
        'Fill city-wide surveys for sewage, water, or sanitation planning to help authorities gather structured ' +
        'infrastructure data.',
      icon: [
        'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2',
        'M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z',
        'M9 12h6',
        'M9 16h4',
      ],
    },
    {
      title: 'Sewage Survey',
      text:
        'Facilitates structured, ward-level sewage mapping for government teams by capturing key data points for ' +
        'better planning and maintenance.',
      icon: ['M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z'],
    },
  ];

  protected readonly results = [
    'Enabled full access to civic services for users without smartphones.',
    'Increased property tax collection through simplified online payments.',
    'Reduced queue times at municipal offices by digitizing walk-in services.',
    'Boosted citizen participation in urban planning through active surveys.',
    'Built a transparent digital trail for all registered complaints and services.',
    'Unified web and mobile experience improved service delivery consistency.',
  ];
}
