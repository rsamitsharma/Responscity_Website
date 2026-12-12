import { Component, ViewEncapsulation, signal } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';
import { ClutchRating } from '../../shared/clutch-rating/clutch-rating';
import { CtaBand } from '../../shared/cta-band/cta-band';

interface Service {
  title: string;
  text: string;
  url: string;
  /** A line icon in /images/home/, drawn in the accent colour. */
  icon: string;
  /** The case study or article about a project built on it, if there is one. */
  caseStudy?: string;
}

interface Module {
  title: string;
  text: string;
  /** A coloured icon, as on the e-Governance page. */
  icon: string;
}

/** The Solutions page: every service, grouped by the kind of work, then the modules inside the suites. */
@Component({
  selector: 'app-solutions',
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal, CountUp, ClutchRating, CtaBand],
})
export class Solutions extends ElementorPage {
  protected readonly themeId = 'solutions';

  /** The same figures as on Why us and in the Solutions menu. */
  protected readonly stats = [
    { value: '75+', label: 'Clients who trust us' },
    { value: '200+', label: 'Projects completed' },
    { value: '50+', label: 'Cities empowered' },
    { value: '1.5 lakh+', label: 'Citizens reached with alerts and services' },
  ];

  protected readonly sectors: { title: string; text: string; services: Service[] }[] = [
    {
      title: 'Cities & governance',
      text: 'Run a city’s records, revenue and services online, and keep its residents in the loop.',
      services: [
        {
          title: 'Smart City Management',
          text:
            'Integrated platforms that optimize urban infrastructure, enhance public services and promote ' +
            'sustainable development.',
          url: '/solutions/smart_city/',
          icon: 'smart-city',
          caseStudy: '/dhi/',
        },
        {
          title: 'e-Governance Solutions',
          text:
            'Digital platforms that streamline government services, enhance transparency and improve citizen ' +
            'satisfaction.',
          url: '/solutions/e_governance/',
          icon: 'e-governance',
        },
        {
          title: 'Citizen Connect',
          text:
            'A web portal and a mobile app that put complaints, updates, alerts and local services in every ' +
            'resident’s hands.',
          url: '/industries__trashed/citizen_connect_portal/',
          icon: 'citizen-connect',
          caseStudy: '/citizen_connect/',
        },
      ],
    },
    {
      title: 'Disaster & emergency response',
      text: 'See a risk coming, warn the people in its way and coordinate the response.',
      services: [
        {
          title: 'Disaster Management Systems',
          text:
            'Comprehensive solutions for disaster preparedness, response and recovery, ensuring community safety ' +
            'and resilience.',
          url: '/solutions/disaster_management/',
          icon: 'disaster-management',
          caseStudy: '/disaster_management/',
        },
        {
          title: 'IoT-Based Disaster Management Devices',
          text:
            'An ecosystem of IoT-enabled devices that deliver real-time, ground-level data to help authorities act ' +
            'faster and smarter.',
          url: '/solutions/iotased_disaster_management/',
          icon: 'iot-devices',
          caseStudy: '/how-chat-gpt-is-revolutionizing-the-way-we-find-information/',
        },
        {
          title: 'Disaster Command Center',
          text:
            'A live command dashboard for industrial emergencies: incident alerts, QR reporting on site, L0–L4 ' +
            'escalation and GPS-tracked vehicle dispatch.',
          url: '/solutions/dcc/',
          icon: 'dcc',
          caseStudy: '/case-studies/disaster-command-center/',
        },
      ],
    },
    {
      title: 'Industry & sport',
      text: 'The same engineering, built for waste-to-energy plants, sports federations, clubs and academies.',
      services: [
        {
          title: 'Industrial Waste Management',
          text:
            'iWaste follows industrial waste from the factory to the waste-to-energy plant: pickups, GPS-tracked ' +
            'trips, the weighbridge and lab, fuel, steam and power, and the invoice.',
          url: '/solutions/iwaste/',
          icon: 'iwaste',
          caseStudy: '/case-studies/iwaste-waste-to-energy/',
        },
        {
          title: 'Kudo Tournament Management',
          text:
            'STRADIA runs Kudo championships end to end: registration, draws, ring schedules, live scoring, ' +
            'results and certificates in one system.',
          url: '/solutions/kudo/',
          icon: 'kudo',
          caseStudy: '/case-studies/kudo-championships/',
        },
        {
          title: 'Gym & Fitness Club Management',
          text:
            'Member apps, websites and management systems for gyms and sports clubs: classes, memberships, ' +
            'attendance and enquiries in one place.',
          url: '/solutions/fitness/',
          icon: 'fitness',
          caseStudy: '/case-studies/athletica-fitness/',
        },
        {
          title: 'Martial Arts Academy Management',
          text:
            'Spartan runs a martial arts academy with many centres: enquiries, classes, face-scan attendance, ' +
            'belts and progress reports, fees and coaches’ commission.',
          url: '/solutions/martial-arts/',
          caseStudy: '/case-studies/spartan-martial-arts/',
          icon: 'martial-arts',
        },
      ],
    },
  ];

  protected readonly suites: { id: string; title: string; modules: Module[] }[] = [
    {
      id: 'smart-city',
      title: 'Smart City Management',
      modules: [
        {
          title: 'Digital House Identification (DHI)',
          text: 'Assigns unique QR/NFC codes to every property for accurate service delivery and digital record keeping.',
          icon: '/images/solutions/dhi.svg',
        },
        {
          title: 'Waste Management',
          text: 'Monitors sanitation routes, bin pickup and cleaning schedules to ensure a cleaner, more efficient city.',
          icon: '/images/solutions/waste-management.svg',
        },
        {
          title: 'Tax & Revenue',
          text: 'Automates property tax calculations, billing cycles and revenue reporting for better fiscal transparency.',
          icon: '/images/solutions/tax-revenue.svg',
        },
        {
          title: 'Citizen Connect',
          text: 'Empowers residents with mobile and web-based access to complaints, updates and local services.',
          icon: '/images/solutions/citizen-connect.svg',
        },
        {
          title: 'Complaint Management',
          text: 'Streamlines raising, tracking and resolving complaints through a centralized dashboard.',
          icon: '/images/solutions/complaint-management.svg',
        },
        {
          title: 'Smart Addressing System',
          text: 'Generates geo-tagged digital addresses to simplify navigation, service delivery and verification.',
          icon: '/images/solutions/smart-addressing.svg',
        },
      ],
    },
    {
      id: 'disaster',
      title: 'Disaster Management',
      modules: [
        {
          title: 'Early Warning System (EWS)',
          text: 'Uses IoT sensors to monitor water levels and trigger alerts and sirens in real time.',
          icon: '/images/solutions/early-warning.svg',
        },
        {
          title: 'Emergency Alert System',
          text: 'Sends critical SMS alerts and audio notifications to residents and authorities during emergencies.',
          icon: '/images/solutions/emergency-alert.svg',
        },
        {
          title: 'Barrier Control Module',
          text: 'Automates boom barriers to restrict access to high-risk flood zones.',
          icon: '/images/solutions/barrier-control.svg',
        },
        {
          title: 'Incident Command Center',
          text: 'A real-time dashboard for monitoring, coordination and decision-making during disasters.',
          icon: '/images/solutions/incident-command.svg',
        },
        {
          title: 'Sensor Management',
          text: 'Manages field-deployed IoT devices for predictive analytics and maintenance alerts.',
          icon: '/images/solutions/sensor-management.svg',
        },
      ],
    },
    {
      id: 'e-governance',
      title: 'e-Governance',
      modules: [
        {
          title: 'E-Auction Module',
          text: 'Lets government bodies list, bid on and close auctions online with complete transparency.',
          icon: '/images/e-governance/e-auction.svg',
        },
        {
          title: 'Pension Management',
          text: 'Digitizes pension distribution, verification and compliance for retired government staff.',
          icon: '/images/solutions/pension-management.svg',
        },
        {
          title: 'Accounts & Finance',
          text: 'Tracks income, expenditure and service-based billing with real-time reporting.',
          icon: '/images/e-governance/accounts-finance.svg',
        },
        {
          title: 'Public Grievance Redressal',
          text: 'Lets citizens lodge and follow grievances, improving response times and satisfaction.',
          icon: '/images/e-governance/grievance-management.svg',
        },
        {
          title: 'Broadcast Communication (DHI Connect)',
          text: 'Distributes verified messages and service updates to citizens by SMS, app or email.',
          icon: '/images/solutions/broadcast-communication.svg',
        },
        {
          title: 'Utility Billing',
          text: 'Automates the generation and dispatch of bills for water, sanitation or power utilities.',
          icon: '/images/solutions/utility-billing.svg',
        },
      ],
    },
  ];

  /** The suite whose modules are showing. */
  protected readonly activeSuite = signal(0);

  /** Why us, in three words (from the Why us page). */
  protected readonly reasons = [
    {
      title: 'People',
      text: 'Civic-tech experts, engineers and problem-solvers who understand both technology and governance.',
    },
    {
      title: 'Purpose',
      text: 'Helping governments and businesses serve people faster, smarter and more transparently.',
    },
    {
      title: 'Process',
      text: 'Collaborative and agile from discovery to deployment, so every solution is tailored, tested and measurable.',
    },
  ];

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Arrow keys, Home and End move between the suite tabs, as in a standard tab list. */
  protected onTabKey(event: KeyboardEvent): void {
    const count = this.suites.length;
    const current = this.activeSuite();
    const next =
      event.key === 'ArrowRight'
        ? (current + 1) % count
        : event.key === 'ArrowLeft'
          ? (current - 1 + count) % count
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? count - 1
              : -1;
    if (next < 0) {
      return;
    }
    event.preventDefault();
    this.activeSuite.set(next);
    const tabs = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs?.[next]?.focus();
  }
}
