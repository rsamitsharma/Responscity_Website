import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { GoogleRating } from '../../shared/google-rating/google-rating';
import { CtaBand } from '../../shared/cta-band/cta-band';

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
  imports: [PageHeader, PageFooter, Reveal, GoogleRating, CtaBand],
})
export class SolutionsDisasterManagement extends ElementorPage {
  protected readonly themeId = 'solutions/disaster_management';

  /** `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly benefits = [
    {
      title: 'Real-time alerts',
      text: 'Rapid communication through the Early Warning System keeps all departments and citizens informed instantly.',
      icon: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.94 1.94 0 0 0 3.4 0'],
    },
    {
      title: 'Inter-agency coordination',
      text: 'Connects fire, police, medical services, and administrative units to a unified dashboard.',
      icon: [
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
        'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
        'M22 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
      ],
    },
    {
      title: 'Resource optimization',
      text: 'Assign and monitor resources with precision to minimize chaos during emergencies.',
      icon: [
        'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
        'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
        'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
      ],
    },
    {
      title: 'Post-crisis recovery',
      text: 'Analyze impact data to speed up recovery and plan better for the future.',
      icon: ['M3 3v18h18', 'M7 15l4-4 3 3 6-6', 'M15 8h5v5'],
    },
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

  /** Plain `href="#…"` links resolve against the base href, so scroll in code. */
  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
