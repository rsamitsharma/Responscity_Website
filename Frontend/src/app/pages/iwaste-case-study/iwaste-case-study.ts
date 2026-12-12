import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CaseStudyLayout, CaseStudyTag } from '../../shared/case-study-layout/case-study-layout';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

/**
 * The iWaste case study (route /case-studies/iwaste-waste-to-energy/): the ERP Responscity built
 * for a waste-to-energy company. Facts come from the live system at iwaste.responscity.com and its
 * built-in user guide (December 2026), as on the service page, /solutions/iwaste/. That system runs
 * on sample data, so the figures describe what was built, not how much it has handled. The client
 * is not named.
 */
@Component({
  selector: 'app-iwaste-case-study',
  templateUrl: './iwaste-case-study.html',
  styleUrl: './iwaste-case-study.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CaseStudyLayout, ClutchRating, CountUp, Reveal],
})
export class IwasteCaseStudy extends ElementorPage {
  protected readonly themeId = 'case-studies/iwaste-waste-to-energy';

  protected readonly tags: CaseStudyTag[] = [{ label: 'Waste to energy', url: '/solutions/iwaste/' }];

  protected readonly stats = [
    { value: '10', label: 'Modules, from CRM and fleet to the plant and finance' },
    { value: '7', label: 'Plant stages, from the yard gate to steam and energy' },
    { value: '4 h', label: 'SLA for a critical pickup, up to 48 h for a low one' },
    { value: '3', label: 'Business streams billed: waste collection, steam and energy' },
  ];

  /** What Responscity built. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly work = [
    {
      title: 'Winning and onboarding customers',
      text:
        'Leads, GPS-stamped site visits and site surveys scored from 0 to 100, then contracts with a rate card for ' +
        'each waste category. A factory goes live only once its activation checklist is complete.',
      // A clipboard with a tick
      icon: [
        'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z',
        'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2',
        'M9 14l2 2 4-4',
      ],
    },
    {
      title: 'Collection and the fleet',
      text:
        'RFID- and QR-tagged bins, pickups on an SLA clock, route plans ordered by urgency and distance, and trucks ' +
        'and drivers checked as ready before they leave. Drivers work each stop from their phones, and the GPS ' +
        'control tower follows every trip.',
      // A truck
      icon: [
        'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
        'M15 18H9',
        'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14',
        'M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
        'M7 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
      ],
    },
    {
      title: 'The plant, from gate to power',
      text:
        'A QR gate pass at the yard, weighbridge slips, inspection and lab verdicts, sorted stock, fuel production ' +
        'lots, boiler feed to set recipes, and steam and turbine output with efficiency, heat rate and plant load ' +
        'factor worked out on the server.',
      // A factory
      icon: [
        'M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z',
        'M17 18h1',
        'M12 18h1',
        'M7 18h1',
      ],
    },
    {
      title: 'Billing, finance and control',
      text:
        'GST invoices raised from completed collections, payments and receipts, credit and debit notes, a customer ' +
        'ledger, receivables ageing and monthly close. Seven roles, each limited on the server to its own work, ' +
        'and a log of every action.',
      // A receipt
      icon: [
        'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z',
        'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8',
        'M12 17.5v-11',
      ],
    },
  ];

  protected readonly results = [
    'One system for the whole business, from the first site visit to the last invoice.',
    'Every pickup on an SLA clock, and no truck dispatched without a ready vehicle, driver and checklist.',
    'Every trip followed live, with an alert the moment it runs late, leaves its route or loses signal.',
    'Every load weighed and graded at the gate before it is unloaded, with readings that are never overwritten.',
    'Every kilogram traced from the gate through fuel to steam and power, in stock ledgers that can’t go negative.',
    'Invoices raised only from completed collections, and no collection ever billed twice.',
  ];

  protected readonly technologies = [
    'Angular',
    'Google Maps',
    'Leaflet & OpenStreetMap',
    'GPS & geofencing',
    'RFID & QR-tagged bins',
    'SCADA-ready plant data',
    'GST invoicing',
    'Role-based access',
  ];
}
