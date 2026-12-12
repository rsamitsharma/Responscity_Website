import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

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
  imports: [PageHeader, PageFooter, CountUp, Reveal],
})
export class DisasterManagement extends ElementorPage {
  protected readonly themeId = 'industries__trashed/disaster_management';

  /** The system's parts. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly components = [
    {
      title: 'Water Level Monitoring Sensors',
      text:
        'Installed under bridges and along rivers, these devices track rising water levels and rainfall in real time, ' +
        'triggering alerts when thresholds are breached.',
      icon: [
        'M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
        'M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
        'M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
      ],
    },
    {
      title: 'Smart Boom Barriers',
      text:
        'Deployed on low-lying roads and causeways, these automatically restrict access when flooding is ' +
        'detected—minimizing the risk of vehicles or people entering danger zones.',
      icon: [
        'M3 6h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z',
        'M17 14v7',
        'M7 14v7',
        'M17 3v3',
        'M7 3v3',
        'M10 14L2.3 6.3',
        'M14 6l7.7 7.7',
        'M8 6l8 8',
      ],
    },
    {
      title: 'Siren & Hooter Systems',
      text:
        'Automated sirens are installed in residential areas to instantly warn citizens of potential floods, reducing ' +
        'reliance on human intervention and ensuring timely alerts.',
      icon: [
        'M7 18v-6a5 5 0 1 1 10 0v6',
        'M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z',
        'M21 12h1',
        'M18.5 4.5L18 5',
        'M2 12h1',
        'M12 2v1',
        'M4.93 4.93l.71.71',
        'M12 12v6',
      ],
    },
    {
      title: 'Control Room Dashboard',
      text:
        'A central dashboard shows live sensor data, risk zones, and department coordination status—making it easier ' +
        'to manage emergencies with clarity and speed.',
      icon: ['M3 3h7v9H3z', 'M14 3h7v5h-7z', 'M14 12h7v9h-7z', 'M3 16h7v5H3z'],
    },
    {
      title: 'SMS & App-Based Alerts',
      text:
        'Citizens and field staff receive instant notifications through SMS and mobile apps, helping them respond ' +
        'faster and stay informed during monsoon events.',
      icon: ['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M12 18h.01'],
    },
    {
      title: 'Power Backup & Fail-Safe Systems',
      text:
        'All IoT hardware is supported with backup power and redundant connectivity to ensure alerts never ' +
        'fail—especially when the city needs them most.',
      icon: [
        'M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2',
        'M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1',
        'M11 7l-3 5h4l-3 5',
        'M22 11v2',
      ],
    },
  ];

  // The headline figures, all from the results below.
  protected readonly stats = [
    { value: '30%', label: 'Faster emergency response across flood-prone wards' },
    { value: '1.5 lakh+', label: 'Citizens alerted in real time during peak flood season' },
    { value: '50+', label: 'Sensors on bridges, riverbanks and critical points' },
    { value: '20+', label: 'Automated siren activations in high-risk situations' },
  ];

  protected readonly results = [
    '30% faster emergency response across flood-prone wards.',
    'Zero loss of life reported in sensor-covered zones during the 2023 monsoon.',
    '50+ sensors deployed across bridges, riverbanks, and critical points.',
    'Real-time alerts sent to 1.5 lakh+ citizens during peak flood season.',
    '20+ automated siren activations triggered during high-risk situations.',
    'Reduced field deployment time with real-time visibility and coordination.',
  ];

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
