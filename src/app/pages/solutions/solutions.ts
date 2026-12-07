import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

interface ServiceCard {
  title: string;
  text: string;
  url: string;
  /** An SVG file, or a Font Awesome class when `iconClass` is set. */
  icon?: string;
  iconClass?: string;
}

interface Module {
  title: string;
  /** A `\n` is a forced line break, as on the live page. */
  text: string;
  icon: string;
  /** Icon box size in px. */
  size: number;
  /** Extra space above the icon, which lines the smaller icons up. */
  offset?: number;
  /** Space between icon and title (15px unless given). */
  gap?: number;
  /** No space under the title. */
  flush?: boolean;
}

/** The Solutions page (WordPress page 465), linked from the main menu. */
@Component({
  selector: 'app-solutions',
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class Solutions extends ElementorPage {
  protected readonly themeId = 'solutions';

  /** Two rows of service cards. */
  protected readonly services: ServiceCard[][] = [
    [
      {
        title: 'Smart City Management',
        text:
          'Integrated platforms that optimize urban infrastructure, enhance public services, and promote sustainable ' +
          'development.',
        url: '/solutions/smart_city/',
        icon: '/images/home/smart-city.svg',
      },
      {
        title: 'Disaster Management Systems',
        text:
          'Comprehensive solutions for disaster preparedness, response, and recovery, ensuring community safety and ' +
          'resilience.',
        url: '/solutions/disaster_management/',
        icon: '/images/home/disaster-management.svg',
      },
      {
        title: 'e-Governance Solutions',
        text:
          'Digital platforms that streamline government services, enhance transparency, and improve citizen ' +
          'satisfaction.',
        url: '/solutions/e_governance/',
        icon: '/images/home/e-governance.svg',
      },
    ],
    [
      {
        title: 'IoT-Based Disaster Management Devices',
        text:
          'In disaster response, every second counts. At Responscity, we deploy an ecosystem of IoT-enabled devices ' +
          'that deliver real-time, ground-level data to help authorities act faster and smarter.',
        url: '/solutions/iotased_disaster_management/',
        iconClass: 'fab fa-uncharted',
      },
    ],
  ];

  protected readonly moduleGroups: { title: string; modules: Module[] }[] = [
    {
      title: 'Smart City Management',
      modules: [
        {
          title: 'Digital House Identification (DHI)',
          text: 'Assigns unique QR/NFC codes to every property for\naccurate service delivery and digital record keeping.',
          icon: '/images/solutions/dhi.svg',
          size: 120,
        },
        {
          title: 'Waste Management',
          text: 'Monitors sanitation routes, bin pickup, and cleaning\nschedules to ensure a cleaner, more efficient city.',
          icon: '/images/solutions/waste-management.svg',
          size: 85,
          offset: 33,
        },
        {
          title: 'Tax & Revenue',
          text: 'Automates property tax calculations, billing cycles,\nand revenue reporting for better fiscal transparency.',
          icon: '/images/solutions/tax-revenue.svg',
          size: 70,
          offset: 46,
        },
        {
          title: 'Citizen Connect',
          text: 'Empowers residents with mobile and web-based access to complaints, updates, and local services.',
          icon: '/images/solutions/citizen-connect.svg',
          size: 120,
          gap: 9,
          flush: true,
        },
        {
          title: 'Complaint Management',
          text: 'Streamlines the process of raising, tracking, and resolving complaints through a centralized dashboard.',
          icon: '/images/solutions/complaint-management.svg',
          size: 73,
          offset: 46,
        },
        {
          title: 'Smart Addressing System',
          text: 'Generates geo-tagged digital addresses to simplify navigation, service delivery, and verification.',
          icon: '/images/solutions/smart-addressing.svg',
          size: 100,
          offset: 17,
        },
      ],
    },
    {
      title: 'Disaster Management System',
      modules: [
        {
          title: 'Early Warning System (EWS)',
          text: 'Uses IoT sensors to monitor water levels and trigger alerts and sirens in real time.',
          icon: '/images/solutions/early-warning.svg',
          size: 110,
        },
        {
          title: 'Emergency Alert System',
          text: 'Disseminates critical SMS alerts and audio notifications to residents and authorities during emergencies.',
          icon: '/images/solutions/emergency-alert.svg',
          size: 110,
        },
        {
          title: 'Barrier Control Module',
          text: 'Automates boom barriers to restrict access to high-risk flood zones.',
          icon: '/images/solutions/barrier-control.svg',
          size: 120,
          gap: 0,
        },
        {
          title: 'Incident Command Center',
          text: 'Real-time dashboard for monitoring, coordination, and decision-making during disasters.',
          icon: '/images/solutions/incident-command.svg',
          size: 110,
        },
        {
          title: 'Sensor Management',
          text: 'Manages field-deployed IoT devices for predictive analytics and maintenance alerts.',
          icon: '/images/solutions/sensor-management.svg',
          size: 103,
        },
      ],
    },
    {
      title: 'E-Governance Suite',
      modules: [
        {
          title: 'E-Auction Module',
          text: 'Allows government bodies to list, bid, and close\nauctions online with complete transparency.',
          icon: '/images/e-governance/e-auction.svg',
          size: 100,
        },
        {
          title: 'Pension Management',
          text: 'Digitizes pension distribution, verification, and\ncompliance for retired government staff.',
          icon: '/images/solutions/pension-management.svg',
          size: 104,
        },
        {
          title: 'Accounts & Finance',
          text: 'Tracks income, expenditures, and service-based\nbilling with real-time reporting.',
          icon: '/images/e-governance/accounts-finance.svg',
          size: 106,
        },
        {
          title: 'Public Grievance Redressal',
          text: 'Enables citizens to lodge and monitor grievances, improving response efficiency and satisfaction.',
          icon: '/images/e-governance/grievance-management.svg',
          size: 110,
        },
        {
          title: 'Broadcast Communication System (DHI Connect)',
          text: 'Distributes verified messages and service updates to citizens via SMS, app, or email.',
          icon: '/images/solutions/broadcast-communication.svg',
          size: 105,
        },
        {
          title: 'Utility Billing',
          text: 'Automates the generation and dispatch of bills for water, sanitation, or power utilities.',
          icon: '/images/solutions/utility-billing.svg',
          size: 108,
        },
      ],
    },
  ];
}
