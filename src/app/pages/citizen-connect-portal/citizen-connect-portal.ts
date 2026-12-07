import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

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
  imports: [PageHeader, PageFooter],
})
export class CitizenConnectPortal extends ElementorPage {
  protected readonly themeId = 'industries__trashed/citizen_connect_portal';

  /** The portal's modules. `gap` items were followed by an empty line on the live page. */
  protected readonly modules = [
    {
      title: '🗣️ Register Complaint',
      text:
        'Submit and track complaints directly from your desktop. Attach images, view live status updates, and ' +
        'receive resolution notifications—all in real time.',
    },
    {
      title: '🧾 Property Tax Payment',
      text:
        'Check your property tax details, pay online, and download receipts—eliminating the need for physical ' +
        'visits or paperwork.',
      gap: true,
    },
    {
      title: '🗳️ Poll & Survey',
      text:
        'Participate in governance by voting on infrastructure proposals, service improvements, and local ' +
        'development priorities.',
    },
    {
      title: '🧹 Service Request',
      text:
        'Request essential municipal services like garbage pickup, streetlight repair, or drainage cleaning with ' +
        'just a few clicks.',
    },
    {
      title: '⭐ Feedback',
      text:
        'Submit reviews on service quality after completion of requests or complaint resolutions, contributing to ' +
        'officer performance ratings.',
    },
    {
      title: '📊 Sewage & Utility Surveys',
      text:
        'Fill city-wide surveys for sewage, water, or sanitation planning to help authorities gather structured ' +
        'infrastructure data.',
    },
    {
      title: '🚰 Sewage Survey',
      text:
        'Facilitates structured, ward-level sewage mapping for government teams by capturing key data points for ' +
        'better planning and maintenance.',
    },
  ];

  /** Results, in two columns. */
  protected readonly results = [
    [
      'Enabled full access to civic services for users without smartphones.',
      'Increased property tax collection through simplified online payments.',
      'Reduced queue times at municipal offices by digitizing walk-in services.',
    ],
    [
      'Boosted citizen participation in urban planning through active surveys.',
      'Built a transparent digital trail for all registered complaints and services.',
      'Unified web and mobile experience improved service delivery consistency.',
    ],
  ];
}
