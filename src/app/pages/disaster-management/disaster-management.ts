import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';

/**
 * The Disaster Management solution page (WordPress page 7181), reached from the
 * "Automation" card on Solutions and from the Solutions menu. Its URL keeps the
 * live site's `industries__trashed` parent slug because every link on the site
 * points there.
 */
@Component({
  selector: 'app-disaster-management',
  templateUrl: './disaster-management.html',
  styleUrl: './disaster-management.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter],
})
export class DisasterManagement extends ElementorPage {
  protected readonly themeId = 'industries__trashed/disaster_management';

  /** The system's parts. `gap` items were followed by an empty line on the live page. */
  protected readonly components = [
    {
      title: '🌊 Water Level Monitoring Sensors',
      text:
        'Installed under bridges and along rivers, these devices track rising water levels and rainfall in real time, ' +
        'triggering alerts when thresholds are breached.',
      gap: true,
    },
    {
      title: '🚧 Smart Boom Barriers',
      text:
        'Deployed on low-lying roads and causeways, these automatically restrict access when flooding is ' +
        'detected—minimizing the risk of vehicles or people entering danger zones.',
    },
    {
      title: '🔔 Siren & Hooter Systems',
      text:
        'Automated sirens are installed in residential areas to instantly warn citizens of potential floods, reducing ' +
        'reliance on human intervention and ensuring timely alerts.',
      gap: true,
    },
    {
      title: '📡 Control Room Dashboard',
      text:
        'A central dashboard shows live sensor data, risk zones, and department coordination status—making it easier ' +
        'to manage emergencies with clarity and speed.',
    },
    {
      title: '📲 SMS & App-Based Alerts',
      text:
        'Citizens and field staff receive instant notifications through SMS and mobile apps, helping them respond ' +
        'faster and stay informed during monsoon events.',
      gap: true,
    },
    {
      title: '💡 Power Backup & Fail-Safe Systems',
      text:
        'All IoT hardware is supported with backup power and redundant connectivity to ensure alerts never ' +
        'fail—especially when the city needs them most.',
    },
  ];

  /** Results, in two columns. */
  protected readonly results = [
    [
      '30% faster emergency response across flood-prone wards',
      'Zero loss of life reported in sensor-covered zones during 2023 monsoon',
      '50+ sensors deployed across bridges, riverbanks, and critical points',
    ],
    [
      'Real-time alerts sent to 1.5 lakh+ citizens during peak flood season',
      '20+ automated siren activations triggered during high-risk situations',
      'Reduced field deployment time with real-time visibility & coordination',
    ],
  ];
}
