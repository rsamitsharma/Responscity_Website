import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

// DCC service page: the Disaster Command Center, a command system for industrial emergencies.
// Content taken from the live product at dcc.responscity.com.
@Component({
  selector: 'app-dcc',
  templateUrl: './dcc.html',
  styleUrl: './dcc.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CountUp, Reveal],
})
export class Dcc extends ElementorPage {
  protected readonly themeId = 'solutions/dcc';

  /** DCC's modules. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Live Command Dashboard',
      text:
        'One map shows every registered factory, coloured by its risk level, with the emergency bases and ' +
        'GPS-tracked vehicles around it. Filters, a satellite view and the alert radius of each live incident ' +
        'keep the whole picture on one screen.',
      icon: ['M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z', 'M9 4v14', 'M15 6v14'],
    },
    {
      title: 'Incident Reporting',
      text:
        'The control room raises an alert in four steps: the facility, the type of emergency, its severity from ' +
        'Code Green to Code Red, and the area it affects. Up to eight photos from the scene can go with it.',
      icon: ['M3 11l18-5v12L3 13v-2z', 'M11.6 16.8a3 3 0 1 1-5.8-1.6'],
    },
    {
      title: 'Emergency QR Codes',
      text:
        'Every factory gets a QR code to print and post on site. Anyone who scans it sees the site’s hazardous ' +
        'materials, contact and impact radius, and can raise an alert for that exact location. Assembly points ' +
        'get QR codes of their own.',
      icon: [
        'M3 3h6v6H3z',
        'M15 3h6v6h-6z',
        'M3 15h6v6H3z',
        'M21 15h-3a2 2 0 0 0-2 2v4',
        'M21 21v.01',
        'M12 7v3a2 2 0 0 1-2 2H7',
        'M12 3h.01',
        'M12 16v.01',
        'M16 12h1',
        'M21 12v.01',
        'M12 21v-1',
      ],
    },
    {
      title: 'Proximity Alerts',
      text:
        'The moment an incident is reported, every emergency base and vehicle inside the affected radius is ' +
        'alerted automatically, and the map shows how far each one is from the scene.',
      icon: [
        'M4.9 19.1C1 15.2 1 8.8 4.9 4.9',
        'M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5',
        'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
        'M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5',
        'M19.1 4.9C23 8.8 23 15.1 19.1 19',
      ],
    },
    {
      title: 'Level-by-Level Escalation',
      text:
        'Five response levels, from Information Only (L0) to State Disaster (L4), each with its own list of ' +
        'contacts. Raising the level notifies the next group in one step.',
      icon: ['M17 11l-5-5-5 5', 'M17 18l-5-5-5 5'],
    },
    {
      title: 'Vehicle Dispatch',
      text:
        'Ambulances and fire tenders are tracked by GPS and assigned to their bases. Dispatchers send a vehicle ' +
        'straight from the incident console and follow its route to the scene on the map.',
      icon: [
        'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
        'M15 18H9',
        'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14',
        'M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
        'M7 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
      ],
    },
    {
      title: 'Factory & Hazard Registry',
      text:
        'Each factory is registered with its sector, hazard level, impact radius, the hazardous materials it ' +
        'stores and their quantities, and its emergency contacts. Factories, bases, vehicles and contacts can be ' +
        'imported in bulk from Excel.',
      icon: [
        'M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z',
        'M17 18h1',
        'M12 18h1',
        'M7 18h1',
      ],
    },
    {
      title: 'Timeline & Records',
      text:
        'Every report, photo, alert, escalation and dispatch is time-stamped on the incident’s timeline. Past ' +
        'emergencies keep the full story: how long they lasted, which vehicles went and who was told.',
      icon: ['M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5', 'M12 7v5l4 2'],
    },
  ];

  /** The five escalation levels, as DCC defines them. `tone` is the level's colour in the product. */
  protected readonly levels = [
    {
      code: 'L0',
      title: 'Information Only',
      text: 'The factory’s own contacts are notified, for awareness.',
      tone: '#64748b',
    },
    {
      code: 'L1',
      title: 'Local Response',
      text: 'The plant safety team and local emergency units are informed.',
      tone: '#16a34a',
    },
    {
      code: 'L2',
      title: 'District Response',
      text: 'District fire, medical and hazmat services are engaged.',
      tone: '#d97706',
    },
    {
      code: 'L3',
      title: 'Regional Emergency',
      text: 'Police, hospitals and the pollution control board are notified.',
      tone: '#ea580c',
    },
    {
      code: 'L4',
      title: 'State Disaster',
      text: 'The District Collector, NDRF and state-level officials are engaged.',
      tone: '#b91c1c',
    },
  ];

  /** The four steps of the Trigger New Alert form. */
  protected readonly steps = [
    'Pick the facility. Its impact radius is filled in from the factory’s records.',
    'Choose the emergency: fire, gas leak, explosion or structural failure.',
    'Set the severity, from Low (Code Green) to Critical (Code Red).',
    'Add up to eight photos from the scene.',
  ];

  // Figures from the live DCC dashboard (December 2026).
  protected readonly stats = [
    { value: '91', label: 'Factories registered with their hazard profiles' },
    { value: '28', label: 'Emergency bases on the map' },
    { value: '23', label: 'GPS-tracked emergency vehicles' },
    { value: '146', label: 'Emergency contacts across five levels' },
  ];

  protected readonly results = [
    'Every factory, emergency base and vehicle on one live map, coloured by risk.',
    'Emergency units inside the affected radius alerted the moment an incident is reported.',
    'The response raised from L0 to L4 in one step, with each level’s contacts notified.',
    'Anyone on site able to raise an alert by scanning a QR code, in English, Hindi, Gujarati or Spanish.',
    'A time-stamped record of every report, alert, escalation and dispatch.',
    'Five roles, from Super Admin to Citizen, each seeing only the pages it needs.',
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

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
