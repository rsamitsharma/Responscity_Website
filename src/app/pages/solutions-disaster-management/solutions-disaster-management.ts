import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { ScrollMotion } from '../../shared/scroll-motion';
import { GoogleRating } from '../../shared/google-rating/google-rating';

/**
 * The Disaster Management solution page (WordPress page 469), reached from
 * "Disaster Management" under Services in the Solutions mega-menu. Distinct from
 * the older `/industries__trashed/disaster_management/` page (7181), which the
 * Solutions page's "Automation" card points at.
 */
@Component({
  selector: 'app-solutions-disaster-management',
  templateUrl: './solutions-disaster-management.html',
  styleUrl: './solutions-disaster-management.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, ScrollMotion, GoogleRating],
})
export class SolutionsDisasterManagement extends ElementorPage {
  protected readonly themeId = 'solutions/disaster_management';

  /** Two columns of benefits under the intro. */
  protected readonly benefits = [
    [
      {
        title: 'Real-time Alerts',
        text: 'Rapid communication through the Early Warning System keeps all departments and citizens informed instantly.',
      },
      {
        title: 'Resource Optimization',
        text: 'Assign and monitor resources with precision to minimize chaos during emergencies.',
      },
    ],
    [
      {
        title: 'Inter-agency Coordination',
        text: 'Connects fire, police, medical services, and administrative units to a unified dashboard.',
      },
      {
        title: 'Post-Crisis Recovery',
        text: 'Analyze impact data to speed up recovery and plan better for the future.',
      },
    ],
  ];

  protected readonly modules = [
    {
      icon: 'early-warning',
      title: 'Early Warning System',
      text: 'Monitors environmental and infrastructural parameters through IoT-based sensors and weather data to send instant alerts.',
    },
    {
      icon: 'emergency-communication',
      title: 'Emergency Communication',
      text: 'Unified communication system for all critical departments to coordinate and deploy action in real-time.',
    },
    {
      icon: 'incident-reporting',
      title: 'Incident Reporting & Tracking',
      text: 'Smart dashboards to allocate fire trucks, ambulances, or rescue teams based on real-time needs.',
    },
    {
      icon: 'citizen-alert',
      title: 'Citizen Alert System',
      text: 'Sends warnings and evacuation updates via SMS, IVR, and public announcement systems.',
    },
    {
      icon: 'post-disaster-analytics',
      title: 'Post-Disaster Analytics',
      text: 'Dashboard to visualize damage reports, response timelines, and prepare recovery plans.',
    },
  ];
}
