import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

// iWaste service page: an ERP for industrial waste and waste-to-energy plants.
// Content taken from the live product at iwaste.responscity.com and its built-in user guide
// (December 2026). That system runs on sample data, so the page quotes no figures from it.
@Component({
  selector: 'app-iwaste',
  templateUrl: './iwaste.html',
  styleUrl: './iwaste.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Iwaste extends ElementorPage {
  protected readonly themeId = 'solutions/iwaste';

  /** The journey of the waste, and of the work, in six phases. `steps` are the records each phase creates. */
  protected readonly phases = [
    {
      title: 'Win the client',
      text: 'A lead becomes a customer through site visits, a scored site survey and a contract with a rate card.',
      steps: ['Lead', 'Site visit', 'Survey', 'Contract', 'Generator'],
    },
    {
      title: 'Plan the pickups',
      text:
        'Bins go on site, each pickup is raised as a request on an SLA clock, and requests are pooled into ' +
        'ordered route plans.',
      steps: ['Bins', 'Requests', 'Route plans'],
    },
    {
      title: 'Collect on the road',
      text: 'Ready trucks and drivers run each released plan stop by stop, watched live from the control tower.',
      steps: ['Vehicles', 'Drivers', 'Trips', 'Control tower'],
    },
    {
      title: 'Check at the gate',
      text: 'Every arrival is verified, weighed and inspected before a single kilogram is unloaded.',
      steps: ['Yard', 'Weighbridge', 'Inspection & lab'],
    },
    {
      title: 'Make fuel and power',
      text:
        'Accepted waste is sorted into stock, made into refuse-derived fuel (RDF) and fed to the boilers, ' +
        'whose steam drives the turbines.',
      steps: ['Segregation', 'RDF', 'Boiler feed', 'Steam & energy'],
    },
    {
      title: 'Bill the work',
      text: 'Completed collections are priced by the contract, invoiced with GST and followed through to payment.',
      steps: ['Invoices', 'Payments', 'Ledger'],
    },
  ];

  /** iWaste's modules. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Leads, Surveys & Contracts',
      text:
        'Leads move through a pipeline to a business developer, who logs GPS-stamped site visits and a site ' +
        'survey scored from 0 to 100 for readiness. Contracts carry a rate card per waste category and are ' +
        'amended or renewed, never edited once approved.',
      icon: [
        'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z',
        'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2',
        'M9 14l2 2 4-4',
      ],
    },
    {
      title: 'Generators & Bins',
      text:
        'A client site goes live only once its activation checklist is complete: contract, survey, documents, ' +
        'contacts, waste categories and pickup schedule. RFID- and QR-tagged bins are then deployed there, each ' +
        'with its full history.',
      icon: [
        'M3 6h18',
        'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
        'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
        'M10 11v6',
        'M14 11v6',
      ],
    },
    {
      title: 'Requests & Route Planning',
      text:
        'Each pickup is a request on an SLA clock set by its priority, from four hours for critical to 48 for ' +
        'low. Open requests are pooled into dated route plans, ordered by urgency and distance, with an ETA for ' +
        'every stop.',
      icon: [
        'M6 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
        'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15',
        'M18 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
      ],
    },
    {
      title: 'Fleet, Drivers & Trips',
      text:
        'A truck is ready only with valid insurance, fitness, PUC and RC, and a driver only with a valid licence ' +
        'and medical and a day’s attendance. After a pre-trip checklist, drivers work each stop from their ' +
        'phones, with GPS and photos.',
      icon: [
        'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
        'M15 18H9',
        'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14',
        'M17 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
        'M7 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
      ],
    },
    {
      title: 'GPS Control Tower',
      text:
        'A live map of every truck on the road, with ETAs, geofences and route playback. Alerts for speeding, ' +
        'route deviation, idling, lost signal, panic and SLA risk are acknowledged and resolved in the Alert ' +
        'Center.',
      icon: [
        'M2 12h3',
        'M19 12h3',
        'M12 2v3',
        'M12 19v3',
        'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z',
        'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
      ],
    },
    {
      title: 'Yard & Weighbridge',
      text:
        'Arrivals are verified and inspected at the gate and queued for the bridge, emergencies first. Each load ' +
        'is weighed full and empty on a QR-coded slip, and the server works out the net weight and flags any ' +
        'variance.',
      icon: [
        'M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z',
        'M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z',
        'M7 21h10',
        'M12 3v18',
        'M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2',
      ],
    },
    {
      title: 'Inspection & Lab',
      text:
        'Inspectors check every weighed load, take samples and run lab tests against configurable quality rules. ' +
        'A supervisor’s verdict, accepted, partly accepted or rejected, decides whether the truck unloads.',
      icon: [
        'M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.07-10.13A2 2 0 0 1 14 9.53V2',
        'M8.5 2h7',
        'M7 16h10',
      ],
    },
    {
      title: 'Segregation & RDF Production',
      text:
        'Accepted loads are sorted by category and stored as batches in yards and locations. Production lots ' +
        'turn them into refuse-derived fuel, with the yield worked out on the server and each batch of fuel ' +
        'graded.',
      icon: ['M12 2 2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
    },
    {
      title: 'Boiler Feed, Steam & Energy',
      text:
        'RDF is fed to each boiler to a set recipe. Steam readings come in through a SCADA-ready adapter, then ' +
        'turbine output, with efficiency, heat rate and plant load factor computed and verified by a supervisor.',
      icon: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
    },
    {
      title: 'Billing & Finance',
      text:
        'Completed collections are priced by the contract’s rate card into GST tax invoices. Payments, receipts, ' +
        'credit and debit notes, a customer ledger, receivables ageing and monthly close keep the books straight.',
      icon: [
        'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z',
        'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8',
        'M12 17.5v-11',
      ],
    },
  ];

  /** The plant gate, in the order a truck meets it. `code` is the prefix of the record iWaste numbers at each step. */
  protected readonly gate = [
    {
      code: 'YE',
      title: 'Yard entry',
      text:
        'Entering the plant’s geofence announces the truck. The gate verifies it, security inspects it, and a ' +
        'QR gate pass puts it in the weighbridge queue.',
    },
    {
      code: 'WSL',
      title: 'Weighment',
      text:
        'The truck is weighed full on a numbered, QR-coded slip, and empty after unloading. A correction is a ' +
        'supervisor-approved re-weigh on a new slip, never an overwrite.',
    },
    {
      code: 'WIN',
      title: 'Inspection & lab',
      text:
        'Between the two weighings, inspectors check the load and test samples. A rejected load is blocked and ' +
        'sent to the exit.',
    },
    {
      code: 'WRN',
      title: 'Receipt into stock',
      text:
        'Accepted waste is received, sorted by category and stored as batches, every kilogram entered in a stock ' +
        'ledger that can never go negative.',
    },
  ];

  protected readonly results = [
    'Every kilogram followed from the factory to the boiler, in stock ledgers that reconcile end to end.',
    'What each factory declared set against what was actually collected, so any shortfall stands out.',
    'No trip dispatched without a ready truck, a ready driver and a completed pre-trip checklist.',
    'Every load weighed and graded before it is unloaded, with readings that are never overwritten.',
    'Invoices raised only from completed collections, and no collection ever billed twice.',
    'Every action attributed to a named user, in an append-only audit and activity log.',
  ];

  protected readonly technologies = [
    'Angular',
    'Google Maps',
    'Leaflet & OpenStreetMap',
    'GPS & geofencing',
    'RFID & QR-tagged bins',
    'QR gate passes',
    'SCADA-ready plant data',
    'GST invoicing',
    'Role-based access',
    'Audit trail',
  ];

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
